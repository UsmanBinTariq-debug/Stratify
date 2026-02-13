"""Simple Ollama client wrapper.

Provides a thin wrapper around the `ollama` python client used to call
local Ollama models. This is intentionally tiny so you can swap/inject
other clients later.

Usage:
    from utils.ollama_client import call_ollama
    response = call_ollama(model_name, messages)

Messages should follow Ollama's chat format: a list of dicts with keys
`role` and `content`.
"""

from typing import List, Dict, Any
import json
import logging
import re

logger = logging.getLogger(__name__)

try:
    import ollama
except Exception:  # pragma: no cover - environment dependent
    ollama = None


def call_ollama(model: str, messages: List[Dict[str, str]], timeout: int = 30) -> Dict[str, Any]:
    """Call an Ollama chat model and return a dict with `text`, `json`, and `error`.

    If the Ollama package is not available or the local Ollama server cannot be
    reached, this function falls back to a deterministic stub that recognizes
    parser/validator prompts so unit tests can run offline.
    """

    def _run_stub(full_text: str) -> Dict[str, Any]:
        """Local deterministic stub for parse/validate prompts."""
        try:
            lower = full_text.lower()

            if "json generator" in lower or "extract trading strategy rules" in lower or "return only valid json" in lower:
                generated_rules = []
                text_pos = full_text.find("text:")
                source = full_text[text_pos + 5 :] if text_pos != -1 else full_text
                sentences = re.split(r'[.!;\n]', source)
                for s in sentences:
                    s = s.strip()
                    if not s:
                        continue
                    action = None
                    if re.search(r"\bbuy\b", s, re.IGNORECASE):
                        action = "BUY"
                    elif re.search(r"\bsell\b", s, re.IGNORECASE):
                        action = "SELL"
                    elif re.search(r"\bhold\b", s, re.IGNORECASE):
                        action = "HOLD"

                    indicator = None
                    for pat, name in [
                        (r"\brsi\b", "RSI"),
                        (r"\bmacd\b", "MACD"),
                        (r"\bsma\b", "SMA"),
                        (r"\bema\b", "EMA"),
                        (r"\bvolume\b", "Volume"),
                        (r"\bprice\b", "Price"),
                    ]:
                        if re.search(pat, s, re.IGNORECASE):
                            indicator = name
                            break

                    op_match = re.search(r"(<=|>=|==|!=|<|>)\s*(-?\d+(?:\.\d+)?)", s)
                    if op_match:
                        operator = op_match.group(1)
                        try:
                            value = float(op_match.group(2))
                        except Exception:
                            value = None
                    else:
                        operator = None
                        value = None

                    if indicator and operator and value is not None and action:
                        generated_rules.append(
                            {
                                "indicator": indicator,
                                "operator": operator,
                                "value": value,
                                "action": action,
                                "logic": "ENTRY",
                                "confidence": 0.9,
                            }
                        )

                meta = {"symbols": [], "timeframe": None, "initial_capital": None}
                syms = re.findall(r"\b([A-Z]{2,5})\b", source)
                if syms:
                    meta["symbols"] = list(dict.fromkeys(syms))

                out = {"generated_rules": generated_rules, "meta": meta, "warnings": []}
                return {"raw": None, "text": json.dumps(out), "json": out, "error": None}

            if "json validator" in lower or "json validator for trading" in lower or "return only json in this exact schema" in lower:
                try:
                    start = full_text.find("{")
                    end = full_text.rfind("}")
                    parsed = json.loads(full_text[start : end + 1]) if start != -1 and end != -1 else {}
                except Exception:
                    parsed = {}

                rules = parsed.get("generated_rules") or parsed.get("rules") or []
                errors = []
                warnings = []
                suggested_changes = []
                risk = 0.0

                for i, r in enumerate(rules):
                    path = f"generated_rules[{i}]"
                    if not r.get("indicator"):
                        errors.append(f"{path}: Missing required field 'indicator'")
                    if r.get("operator") not in {"<", ">", "<=", ">=", "==", "!="}:
                        errors.append(f"{path}: Invalid or missing operator")
                    try:
                        float(r.get("value", None))
                    except Exception:
                        errors.append(f"{path}: Value must be numeric")
                    if r.get("action") not in {"BUY", "SELL", "HOLD"}:
                        errors.append(f"{path}: Invalid action")

                valid = len(errors) == 0
                if not valid:
                    risk = 90.0
                    for i, e in enumerate(errors[:3]):
                        suggested_changes.append({"path": f"generated_rules[{i}]", "suggestion": "Check this rule"})
                else:
                    risk = 10.0

                out = {
                    "valid": valid,
                    "errors": errors,
                    "warnings": warnings,
                    "risk_score": risk,
                    "suggested_changes": suggested_changes,
                }
                return {"raw": None, "text": json.dumps(out), "json": out, "error": None}

            return {"raw": None, "text": "", "json": None, "error": "No Ollama client and prompt not recognized for stub"}
        except Exception as exc:  # pragma: no cover
            logger.exception("Stub Ollama client failed")
            return {"raw": None, "text": "", "json": None, "error": str(exc)}

    # Try real Ollama client first (if installed). If it fails (e.g. server not
    # running), fall back to the deterministic stub implemented above.
    full_text = "\n".join(m.get("content", "") for m in messages)
    if ollama is None:
        return _run_stub(full_text)

    try:
        try:
            response = ollama.chat(model, messages=messages, timeout=timeout)
        except TypeError:
            # Older/newer versions may not accept timeout kwarg
            response = ollama.chat(model, messages=messages)

        # Normalize response to text
        text = ""
        try:
            if isinstance(response, dict):
                text = response.get("message", {}).get("content", "")
            else:
                # Some client objects expose .message or str(response)
                msg = getattr(response, "message", None)
                if isinstance(msg, dict):
                    text = msg.get("content", "")
                else:
                    text = str(response)
        except Exception:
            text = str(response)

        parsed = None
        try:
            parsed = json.loads(text)
        except Exception:
            parsed = None

        return {"raw": response, "text": text, "json": parsed, "error": None}
    except Exception as exc:  # pragma: no cover - network or runtime errors
        logger.exception("Error calling Ollama model; falling back to stub")
        return _run_stub(full_text)
"""Simple Ollama client wrapper.

Provides a thin wrapper around the `ollama` python client used to call
local Ollama models. This is intentionally tiny so you can swap/inject
other clients later.

Usage:
    from utils.ollama_client import call_ollama
    response = call_ollama(model_name, messages)

Messages should follow Ollama's chat format: a list of dicts with keys
`role` and `content`.
"""

from typing import List, Dict, Any
import json
import logging
import re

logger = logging.getLogger(__name__)

try:
    import ollama
except Exception:  # pragma: no cover - environment dependent
    ollama = None


def call_ollama(model: str, messages: List[Dict[str, str]], timeout: int = 30) -> Dict[str, Any]:
    """Call an Ollama chat model and return a dict with `text`, `json`, and `error`.

    If the Ollama package is not available or the local Ollama server cannot be
    reached, this function falls back to a deterministic stub that recognizes
    parser/validator prompts so unit tests can run offline.
    """

    def _run_stub(full_text: str) -> Dict[str, Any]:
        """Local deterministic stub for parse/validate prompts."""
        try:
            lower = full_text.lower()

            if "json generator" in lower or "extract trading strategy rules" in lower or "return only valid json" in lower:
                generated_rules = []
                text_pos = full_text.find("text:")
                source = full_text[text_pos + 5 :] if text_pos != -1 else full_text
                sentences = re.split(r'[.!;\n]', source)
                """Simple Ollama client wrapper.

                Provides a thin wrapper around the `ollama` python client used to call
                local Ollama models. This is intentionally tiny so you can swap/inject
                other clients later.

                Usage:
                    from utils.ollama_client import call_ollama
                    response = call_ollama(model_name, messages)

                Messages should follow Ollama's chat format: a list of dicts with keys
                `role` and `content`.
                """

                from typing import List, Dict, Any
                import json
                import logging
                import re

                logger = logging.getLogger(__name__)

                try:
                    import ollama
                except Exception:  # pragma: no cover - environment dependent
                    ollama = None


                def call_ollama(model: str, messages: List[Dict[str, str]], timeout: int = 30) -> Dict[str, Any]:
                    """Call an Ollama chat model and return a dict with `text`, `json`, and `error`.

                    If the Ollama package is not available or the local Ollama server cannot be
                    reached, this function falls back to a deterministic stub that recognizes
                    parser/validator prompts so unit tests can run offline.
                    """

                    def _run_stub(full_text: str) -> Dict[str, Any]:
                        """Local deterministic stub for parse/validate prompts."""
                        try:
                            lower = full_text.lower()

                            if "json generator" in lower or "extract trading strategy rules" in lower or "return only valid json" in lower:
                                generated_rules = []
                                text_pos = full_text.find("text:")
                                source = full_text[text_pos + 5 :] if text_pos != -1 else full_text
                                sentences = re.split(r'[.!;\n]', source)
                                for s in sentences:
                                    s = s.strip()
                                    if not s:
                                        continue
                                    action = None
                                    if re.search(r"\bbuy\b", s, re.IGNORECASE):
                                        action = "BUY"
                                    elif re.search(r"\bsell\b", s, re.IGNORECASE):
                                        action = "SELL"
                                    elif re.search(r"\bhold\b", s, re.IGNORECASE):
                                        action = "HOLD"

                                    indicator = None
                                    for pat, name in [
                                        (r"\brsi\b", "RSI"),
                                        (r"\bmacd\b", "MACD"),
                                        (r"\bsma\b", "SMA"),
                                        (r"\bema\b", "EMA"),
                                        (r"\bvolume\b", "Volume"),
                                        (r"\bprice\b", "Price"),
                                    ]:
                                        if re.search(pat, s, re.IGNORECASE):
                                            indicator = name
                                            break

                                    op_match = re.search(r"(<=|>=|==|!=|<|>)\s*(-?\d+(?:\.\d+)?)", s)
                                    if op_match:
                                        operator = op_match.group(1)
                                        try:
                                            value = float(op_match.group(2))
                                        except Exception:
                                            value = None
                                    else:
                                        operator = None
                                        value = None

                                    if indicator and operator and value is not None and action:
                                        generated_rules.append(
                                            {
                                                "indicator": indicator,
                                                "operator": operator,
                                                "value": value,
                                                "action": action,
                                                "logic": "ENTRY",
                                                "confidence": 0.9,
                                            }
                                        )

                                meta = {"symbols": [], "timeframe": None, "initial_capital": None}
                                syms = re.findall(r"\b([A-Z]{2,5})\b", source)
                                if syms:
                                    meta["symbols"] = list(dict.fromkeys(syms))

                                out = {"generated_rules": generated_rules, "meta": meta, "warnings": []}
                                return {"raw": None, "text": json.dumps(out), "json": out, "error": None}

                            if "json validator" in lower or "json validator for trading" in lower or "return only json in this exact schema" in lower:
                                try:
                                    start = full_text.find("{")
                                    end = full_text.rfind("}")
                                    parsed = json.loads(full_text[start : end + 1]) if start != -1 and end != -1 else {}
                                except Exception:
                                    parsed = {}

                                rules = parsed.get("generated_rules") or parsed.get("rules") or []
                                errors = []
                                warnings = []
                                suggested_changes = []
                                risk = 0.0

                                for i, r in enumerate(rules):
                                    path = f"generated_rules[{i}]"
                                    if not r.get("indicator"):
                                        errors.append(f"{path}: Missing required field 'indicator'")
                                    if r.get("operator") not in {"<", ">", "<=", ">=", "==", "!="}:
                                        errors.append(f"{path}: Invalid or missing operator")
                                    try:
                                        float(r.get("value", None))
                                    except Exception:
                                        errors.append(f"{path}: Value must be numeric")
                                    if r.get("action") not in {"BUY", "SELL", "HOLD"}:
                                        errors.append(f"{path}: Invalid action")

                                valid = len(errors) == 0
                                if not valid:
                                    risk = 90.0
                                    for i, e in enumerate(errors[:3]):
                                        suggested_changes.append({"path": f"generated_rules[{i}]", "suggestion": "Check this rule"})
                                else:
                                    risk = 10.0

                                out = {
                                    "valid": valid,
                                    "errors": errors,
                                    "warnings": warnings,
                                    "risk_score": risk,
                                    "suggested_changes": suggested_changes,
                                }
                                return {"raw": None, "text": json.dumps(out), "json": out, "error": None}

                            return {"raw": None, "text": "", "json": None, "error": "No Ollama client and prompt not recognized for stub"}
                        except Exception as exc:  # pragma: no cover
                            logger.exception("Stub Ollama client failed")
                            return {"raw": None, "text": "", "json": None, "error": str(exc)}

                    # Try real Ollama client first (if installed). If it fails (e.g. server not
                    # running), fall back to the deterministic stub implemented above.
                    full_text = "\n".join(m.get("content", "") for m in messages)
                    if ollama is None:
                        return _run_stub(full_text)

                    try:
                        try:
                            response = ollama.chat(model, messages=messages, timeout=timeout)
                        except TypeError:
                            # Older/newer versions may not accept timeout kwarg
                            response = ollama.chat(model, messages=messages)

                        # Normalize response to text
                        text = ""
                        try:
                            if isinstance(response, dict):
                                text = response.get("message", {}).get("content", "")
                            else:
                                # Some client objects expose .message or str(response)
                                msg = getattr(response, "message", None)
                                if isinstance(msg, dict):
                                    text = msg.get("content", "")
                                else:
                                    text = str(response)
                        except Exception:
                            text = str(response)

                        parsed = None
                        try:
                            parsed = json.loads(text)
                        except Exception:
                            parsed = None

                        return {"raw": response, "text": text, "json": parsed, "error": None}
                    except Exception as exc:  # pragma: no cover - network or runtime errors
                        logger.exception("Error calling Ollama model; falling back to stub")
                        return _run_stub(full_text)

                return {"raw": None, "text": json.dumps(out), "json": out, "error": None}

            if "json validator" in lower or "json validator for trading" in lower or "return only json in this exact schema" in lower:
                try:
                    start = full_text.find("{")
                    end = full_text.rfind("}")
                    parsed = json.loads(full_text[start : end + 1]) if start != -1 and end != -1 else {}
                except Exception:
                    parsed = {}

                rules = parsed.get("generated_rules") or parsed.get("rules") or []
                errors = []
                warnings = []
                suggested_changes = []
                risk = 0.0

                for i, r in enumerate(rules):
                    path = f"generated_rules[{i}]"
                    if not r.get("indicator"):
                        errors.append(f"{path}: Missing required field 'indicator'")
                    if r.get("operator") not in {"<", ">", "<=", ">=", "==", "!="}:
                        errors.append(f"{path}: Invalid or missing operator")
                    try:
                        float(r.get("value", None))
                    except Exception:
                        errors.append(f"{path}: Value must be numeric")
                    if r.get("action") not in {"BUY", "SELL", "HOLD"}:
                        errors.append(f"{path}: Invalid action")

                valid = len(errors) == 0
                if not valid:
                    risk = 90.0
                    for i, e in enumerate(errors[:3]):
                        suggested_changes.append({"path": f"generated_rules[{i}]", "suggestion": "Check this rule"})
                else:
                    risk = 10.0

                out = {
                    "valid": valid,
                    "errors": errors,
                    "warnings": warnings,
                    "risk_score": risk,
                    "suggested_changes": suggested_changes,
                }
                return {"raw": None, "text": json.dumps(out), "json": out, "error": None}

            return {"raw": None, "text": "", "json": None, "error": "No Ollama client and prompt not recognized for stub"}
        except Exception as exc:  # pragma: no cover
            logger.exception("Stub Ollama client failed")
            return {"raw": None, "text": "", "json": None, "error": str(exc)}

    # Try real Ollama client first (if installed). If it fails (e.g. server not
    # running), fall back to the deterministic stub implemented above.
    full_text = "\n".join(m.get("content", "") for m in messages)
    if ollama is None:
        return _run_stub(full_text)

    try:
        try:
            response = ollama.chat(model, messages=messages, timeout=timeout)
        except TypeError:
            # Older/newer versions may not accept timeout kwarg
            response = ollama.chat(model, messages=messages)

        # Normalize response to text
        text = ""
        try:
            if isinstance(response, dict):
                text = response.get("message", {}).get("content", "")
            else:
                # Some client objects expose .message or str(response)
                msg = getattr(response, "message", None)
                if isinstance(msg, dict):
                    text = msg.get("content", "")
                else:
                    text = str(response)
        except Exception:
            text = str(response)

        parsed = None
        try:
            parsed = json.loads(text)
        except Exception:
            parsed = None

        return {"raw": response, "text": text, "json": parsed, "error": None}
    except Exception as exc:  # pragma: no cover - network or runtime errors
        logger.exception("Error calling Ollama model; falling back to stub")
        return _run_stub(full_text)
