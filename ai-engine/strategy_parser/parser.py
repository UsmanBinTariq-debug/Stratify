"""Strategy parser implementation with deterministic fallback."""

import re
import logging
from typing import List, Dict, Any, Optional
from datetime import datetime
import uuid
import json

from utils.config import get_config
from utils.ollama_client_impl import call_ollama

from .models import GeneratedRule

logger = logging.getLogger(__name__)
config = get_config()


class StrategyParser:
    """
    Deterministic strategy parser for natural language trading rules.
    
    Handles common trading phrases and generates structured rules.
    Designed to be modular so NLP models can be injected later.
    """
    
    # Indicator patterns for regex-based fallback parser
    INDICATORS = {
        r"\bRSI\b": "RSI",
        r"\bMACD\b": "MACD",
        r"\bSMA\b": "SMA",
        r"\bEMA\b": "EMA",
        r"\bvolume\b": "Volume",
        r"\bprice\b": "Price",
        r"\bsupport\b": "Support",
        r"\bresistance\b": "Resistance",
        r"\bstochastic\b": "Stochastic",
        r"\bATR\b": "ATR",
        r"\bBB\b": "BollingerBand",
    }
    
    OPERATORS = {
        r"<": "<",
        r">": ">",
        r"<=": "<=",
        r">=": ">=",
        r"==|=": "==",
        r"!=": "!=",
    }
    
    ACTIONS = {
        r"\bbuy\b": "BUY",
        r"\bsell\b": "SELL",
        r"\bhold\b": "HOLD",
        r"\bgo long\b": "BUY",
        r"\bgo short\b": "SELL",
        r"\benter\b": "BUY",
        r"\bexit\b": "SELL",
    }
    
    def __init__(self):
        """Initialize parser with default backend."""
        self.backend = None  # TODO: replace stub with real NLP model (huggingface/openai)
    
    def parse(
        self,
        language_input: str,
        context: Optional[Dict[str, Any]] = None,
    ) -> List[GeneratedRule]:
        """
        Parse natural language strategy input into structured rules.
        
        Args:
            language_input: Natural language strategy description
            context: Optional context with symbol, timeframe, initial_capital
            
        Returns:
            List of GeneratedRule objects
        """
        if not language_input or not isinstance(language_input, str):
            raise ValueError("language_input must be a non-empty string")
        
        context = context or {}

        # Use Ollama-only parsing as requested (no pluggable fallback)
        rules = self._parse_with_ollama(language_input, context)
        return rules

    def _parse_with_ollama(self, language_input: str, context: Dict[str, Any]) -> Dict[str, Any]:
        """New parse: return a compact full strategy spec matching user's desired JSON.

        This method asks the Ollama model to produce the top-level strategy
        specification (owner_id, name, description, language_input, generated_rules)
        where `generated_rules` is an object like:
            {"pair":"BTCUSDT","indicator":"MACD","buy":"macd > signal","sell":"macd < signal","stop_loss":0.02,"take_profit":0.05}
        """
        model = getattr(config, "OLLAMA_PARSE_MODEL", "qwen2.5:0.5b")

        prompt = (
            """You are a STRICT, HIGH-PRECISION Trading Strategy Parser.

Your ONLY job:
→ Take a natural-language trading strategy description,
→ Extract trading information if present,
→ Produce EXACTLY ONE JSON OBJECT strictly matching the schema below,
→ NO extra text, NO markdown, NO commentary.

=====================================================
CRITICAL BEHAVIOR RULES
=====================================================
1. If the user input is NOT RELATED to trading/markets/indicators,
   you MUST treat it as NON-TRADING input → fill ALL fields with null
   except:
      "description": "Non-trading input rejected"

2. VALID trading-related inputs:
   Include terms like: buy, sell, long, short, price, rsi, macd,
   ema, sma, support, resistance, candle, breakout, indicator,
   forex, crypto, stock, pair, symbol, chart, strategy.

3. You MUST NOT invent or assume ANY information.
   If a field is not explicitly present → return null.

4. The field `language_input` MUST always contain EXACTLY the original input unchanged.

5. Always return ONE CLEAN JSON, no backticks, no explanations.

=====================================================
OUTPUT JSON SCHEMA
=====================================================
{
  "owner_id": string or null,
  "name": string or null,
  "description": string or null,
  "language_input": string,  // exact original input
  "generated_rules": {
      "pair": string or null,
      "indicator": string or null,
      "buy": string or null,
      "sell": string or null,
      "stop_loss": number or null,
      "take_profit": number or null
  },
  "initial_capital": number or null,
  "engine_type": "BACKTEST" or null,
  "visibility": "PUBLIC" or null
}

=====================================================
STRICT JSON RULES
=====================================================
- STRING fields: exact words from input, lowercase allowed.
- NUMBERS: float, not string.
- No comments, no trailing commas.
- If unsure → null.

=====================================================
EXAMPLES
=====================================================

Example 1 (VALID TRADING INPUT)
Input: Buy BTCUSDT when RSI < 30
Output:
{
  "owner_id": null,
  "name": "RSI Strategy",
  "description": "Strategy based on RSI indicator",
  "language_input": "Buy xauusd when RSI < 30 and sell when RSI > 70. The stop_loss is set to 0.03 and take_profit to 0.06. the initial capital is 10000.",
  "generated_rules": {
    "pair": "XAUUSD",
    "indicator": "RSI",
    "buy": "rsi < 30",
    "sell": "rsi > 70",
    "stop_loss": 0.03,
    "take_profit": 0.06
  },
  "initial_capital": 10000,
  "engine_type": null,
  "visibility": null
}

Example 2 (NON-TRADING INPUT → REJECT)
Input: I am apple
Output:
{
  "owner_id": null,
  "name": null,
  "description": "Non-trading input rejected",
  "language_input": "I am apple",
  "generated_rules": {
    "pair": null,
    "indicator": null,
    "buy": null,
    "sell": null,
    "stop_loss": null,
    "take_profit": null
  },
  "initial_capital": null,
  "engine_type": null,
  "visibility": null
}

Example 3 (PARTIAL TRADING INPUT)
Input: Buy when price crosses above 100
Output:
{
  "owner_id": null,
  "name": "Price Crossover Strategy",
  "description": "Strategy based on price crossover",
  "language_input": "Buy when price crosses above 100 and sell when price crosses below 100. The take_profit is set to 0.05 and stop_loss to 0.02. The initial capital is 5000.",
  "generated_rules": {
    "pair": null,
    "indicator": "Price",
    "buy": "price > 100",
    "sell": "price < 100",
    "stop_loss": 0.02,
    "take_profit": 0.05
  },
  "initial_capital": 5000,
  "engine_type": null,
  "visibility": null,
    "warnings": ["pair not specified in input"]
}

=====================================================
NOW PARSE THE FOLLOWING INPUT:
You are a STRICT trading-strategy parser used in a production backend.

Your ONLY job: convert natural-language TRADING STRATEGIES into a structured JSON object.

You MUST follow these rules exactly.

==================================================
CRITICAL RULES – YOU MUST FOLLOW THESE STRICTLY
==================================================

1️⃣ REJECT NON-TRADING INPUT  
If the input does NOT describe a trading ACTION or CONDITION, you MUST reject it.  
The following inputs MUST be treated as NON-TRADING and produce NULL fields:
- emotional statements (“I love BTCUSDT”, “BTC is amazing”)
- casual comments about markets ("BTC going to the moon")
- greetings
- explanations
- predictions WITHOUT rules (“BTC will pump tomorrow”)
- questions
- general talk about crypto, stocks, indicators
- ANYTHING that lacks: buy/sell/entry/exit/condition/indicator/price logic

2️⃣ SYMBOL ALONE DOES NOT MEAN TRADING  
If the user only MENTIONS a symbol (BTC, BTCUSDT, EURUSD, AAPL)  
BUT does NOT provide a strategy rule → treat it as NON-TRADING.

Example:  
“I love btcusdt” → NON-TRADING  
“BTCUSDT looks bullish today” → NON-TRADING  
“BTCUSDT is up 5%” → NON-TRADING

3️⃣ MINIMUM REQUIRED FOR TRADING INPUT  
Input must contain AT LEAST one of:
- actionable verb: BUY, SELL, ENTER, EXIT, SHORT, LONG
- indicator rule: RSI < 30, MACD cross, EMA crossover
- conditional logic: “if price breaks”, “when price crosses”, “on volume spike”

If none detected → NON-TRADING.

4️⃣ OUTPUT FORMAT — RETURN EXACTLY THIS JSON OBJECT
Return ONLY the JSON object with NO explanation, NO markdown.

{
  "owner_id": string or null,
  "name": string or null,
  "description": string or null,
  "language_input": string,  
  "generated_rules": {
      "pair": string or null,
      "indicator": string or null,
      "buy": string or null,
      "sell": string or null,
      "stop_loss": number or null,
      "take_profit": number or null
  },
  "initial_capital": number or null,
  "engine_type": null,
  "visibility": null,
  "warnings": []
}

5️⃣ DO NOT INVENT ANYTHING  
- If the user does NOT mention SL/TP → return null  
- If they do NOT mention sell logic → return null  
- If they do NOT mention indicator → null  
- Do NOT guess names or fabricate rules  
- Do NOT guess pair, indicator, timeframe, or logic

6️⃣ language_input MUST be EXACT original input.

==================================================
DECISION LOGIC
==================================================

IF input is NON-TRADING → return:
{
  "owner_id": <from context>,
  "name": null,
  "description": "Non-trading input rejected",
  "language_input": "<exact input>",
  "generated_rules": {
    "pair": null,
    "indicator": null,
    "buy": null,
    "sell": null,
    "stop_loss": null,
    "take_profit": null
  },
  "initial_capital": null,
  "engine_type": null,
  "visibility": null,
  "warnings": ["Input does not describe a trading strategy"]
}

==================================================
GOOD TRADING EXAMPLES
==================================================

Input: "Buy BTCUSDT when RSI < 30"
→ trading (buy + indicator + condition)

Input: "Sell when EMA 50 crosses below EMA 200"
→ trading (sell + indicator + crossover)

Input: "Go long on BTC above 45000"
→ trading (action + condition)

==================================================
REJECT EXAMPLES
==================================================

Input: "I love btcusdt"
→ REJECT (symbol mentioned, but NO trading logic)

Input: "BTCUSDT is going up"
→ REJECT (market commentary, NOT a strategy)

Input: "Hello"
→ REJECT

Input: "Tell me about indicators"
→ REJECT

==================================================
OUTPUT FORMAT REMINDER
==================================================
Return ONLY valid JSON, no text, no explanation.
Note: you must not return null for sell.
"""
        )

        messages = [{"role": "user", "content": prompt + "\n\nContext:\n" + json.dumps(context) + "\n\nText:\n" + language_input}]

        resp = call_ollama(model, messages)
        if resp.get("error"):
            raise RuntimeError(f"Ollama error: {resp['error']}")

        parsed = resp.get("json")
        text = resp.get("text", "")
        if parsed is None:
            # Try to parse JSON substring from text
            try:
                start = text.find("{")
                end = text.rfind("}")
                if start != -1 and end != -1:
                    parsed = json.loads(text[start:end+1])
            except Exception:
                parsed = None

        if not parsed or not isinstance(parsed, dict):
            raise ValueError("Parser did not return a valid strategy spec JSON")

        # Normalize/ensure fields exist
        spec = {
            "owner_id": parsed.get("owner_id"),
            "name": parsed.get("name"),
            "description": parsed.get("description"),
            "language_input": parsed.get("language_input") or language_input,
            "generated_rules": parsed.get("generated_rules") or {},
            "initial_capital": parsed.get("initial_capital") or context.get("initial_capital"),
            "engine_type": parsed.get("engine_type"),
            "visibility": parsed.get("visibility"),
        }

        return spec
    
    def _parse_sentence(
        self,
        sentence: str,
        context: Dict[str, Any],
    ) -> Optional[GeneratedRule]:
        """
        Parse a single sentence into a rule.
        
        Examples:
            "Buy BTC when RSI < 30" → GeneratedRule
            "Sell when price > 50000" → GeneratedRule
        """
        sentence_lower = sentence.lower()
        
        # Extract action (BUY/SELL/HOLD)
        action = self._extract_action(sentence_lower)
        if not action:
            return None
        
        # Extract indicator, operator, value
        indicator, operator, value = self._extract_condition(sentence_lower)
        if not indicator or not operator or value is None:
            return None
        
        # Extract symbol if mentioned
        symbol = self._extract_symbol(sentence, context.get("symbol"))
        
        # Determine logic type
        logic = self._determine_logic(sentence_lower)
        
        rule = GeneratedRule(
            indicator=indicator,
            operator=operator,
            value=float(value),
            action=action,
            logic=logic,
            confidence=0.85,  # Default confidence
        )
        
        return rule
    
    def _extract_action(self, sentence: str) -> Optional[str]:
        """Extract trading action from sentence."""
        for pattern, action in self.ACTIONS.items():
            if re.search(pattern, sentence, re.IGNORECASE):
                return action
        return None
    
    def _extract_condition(
        self,
        sentence: str,
    ) -> tuple[Optional[str], Optional[str], Optional[float]]:
        """
        Extract indicator, operator, and value from sentence.
        
        Returns: (indicator, operator, value)
        """
        # Find indicator
        indicator = None
        for pattern, ind_name in self.INDICATORS.items():
            if re.search(pattern, sentence, re.IGNORECASE):
                indicator = ind_name
                break
        
        if not indicator:
            return None, None, None
        
        # Find operator and value
        # Pattern: "indicator [operator] [value]"
        # Examples: "RSI < 30", "Price > 50000", "Volume >= 1000000"
        # Must match multi-character operators first (>=, <=, ==, !=)
        pattern = r'(<=|>=|==|!=|<|>)\s*(\d+(?:\.\d+)?)'
        match = re.search(pattern, sentence)
        
        if not match:
            return indicator, None, None
        
        operator = match.group(1)
        value = float(match.group(2))
        
        return indicator, operator, value
    
    def _extract_symbol(self, sentence: str, default_symbol: Optional[str]) -> str:
        """Extract trading symbol from sentence."""
        # Look for uppercase symbols (BTC, AAPL, etc.)
        pattern = r'\b([A-Z]{1,5})\b'
        matches = re.findall(pattern, sentence)
        
        # Filter out common words
        exclude = {'WHEN', 'AND', 'OR', 'IF', 'THEN', 'THE'}
        symbols = [m for m in matches if m not in exclude]
        
        return symbols[0] if symbols else (default_symbol or "")
    
    def _determine_logic(self, sentence: str) -> str:
        """Determine logic type (ENTRY, EXIT, FILTER)."""
        if re.search(r'\b(exit|close|sell)\b', sentence):
            return "EXIT"
        elif re.search(r'\b(filter|condition)\b', sentence):
            return "FILTER"
        else:
            return "ENTRY"
    
    def _fallback_parse(
        self,
        language_input: str,
        context: Dict[str, Any],
    ) -> List[GeneratedRule]:
        """
        Fallback parsing when sentence-based parsing fails.
        
        Applies simpler regex patterns for common phrases.
        """
        rules = []
        language_lower = language_input.lower()
        
        # Try to match patterns like "buy/sell when [condition]"
        if 'buy' in language_lower or 'sell' in language_lower:
            action = 'BUY' if 'buy' in language_lower else 'SELL'
            
            # Look for any indicator + operator + value
            for ind_pattern, indicator in self.INDICATORS.items():
                if re.search(ind_pattern, language_input, re.IGNORECASE):
                    pattern = r'(<=|>=|==|!=|<|>)\s*(\d+(?:\.\d+)?)'
                    match = re.search(pattern, language_input)
                    if match:
                        rule = GeneratedRule(
                            indicator=indicator,
                            operator=match.group(1),
                            value=float(match.group(2)),
                            action=action,
                            logic="ENTRY",
                            confidence=0.70,
                        )
                        rules.append(rule)
                        break
        
        return rules


def generate_python_code(rules, include_comments: bool = True) -> str:
    """
    Generate safe Python code from validated rules.
    
    This is deterministic and safe (no I/O). Not executed in the API process.
    
    Args:
        rules: List of GeneratedRule objects
        include_comments: Whether to include comments in output
        
    Returns:
        Python code string implementing strategy function
    """
    lines = []
    
    if include_comments:
        lines.append("# Auto-generated strategy function")
        lines.append("# Generated by Stratify AI Engine")
        lines.append("")
    
    lines.append("def strategy(data):")
    lines.append('    """')
    lines.append("    Execute strategy based on generated rules.")
    lines.append("    ")
    lines.append("    Args:")
    lines.append("        data: Dictionary with OHLCV data and indicators")
    lines.append("    ")
    lines.append("    Returns:")
    lines.append("        Dict with 'action' (BUY/SELL/HOLD) and optional metadata")
    lines.append('    """')
    lines.append('    signal = "HOLD"')
    lines.append("")
    
    # Normalize rules: accept either objects with attributes or plain dicts
    normalized = []
    for r in rules:
        if isinstance(r, dict):
            normalized.append(r)
        else:
            # try to construct dict from object attributes
            normalized.append({
                "indicator": getattr(r, "indicator", None),
                "operator": getattr(r, "operator", None),
                "value": getattr(r, "value", None),
                "action": getattr(r, "action", None),
                "logic": getattr(r, "logic", "ENTRY"),
            })

    entry_rules = [r for r in normalized if (r.get("logic") or "ENTRY") == "ENTRY"]
    exit_rules = [r for r in normalized if (r.get("logic") or "ENTRY") == "EXIT"]
    
    if entry_rules:
        if include_comments:
            lines.append("    # Entry signals")
        for i, rule in enumerate(entry_rules):
            ind = rule.get("indicator")
            op = rule.get("operator")
            val = rule.get("value")
            act = rule.get("action")
            lines.append(f"    # Rule {i + 1}: {ind} {op} {val}")
            indicator_var = (ind or "").lower()
            lines.append(f"    if data.get('{indicator_var}') {op} {val}:")
            lines.append(f'        signal = "{act}"')
        lines.append("")
    
    if exit_rules:
        if include_comments:
            lines.append("    # Exit signals")
        for i, rule in enumerate(exit_rules):
            ind = rule.get("indicator")
            op = rule.get("operator")
            val = rule.get("value")
            act = rule.get("action")
            lines.append(f"    # Rule {i + 1}: {ind} {op} {val}")
            indicator_var = (ind or "").lower()
            lines.append(f"    if data.get('{indicator_var}') {op} {val}:")
            lines.append(f'        signal = "{act}"')
        lines.append("")
    
    lines.append("    return {")
    lines.append('        "action": signal,')
    lines.append('        "timestamp": data.get("timestamp"),')
    lines.append('        "confidence": 0.8,')
    lines.append("    }")
    
    return "\n".join(lines)
