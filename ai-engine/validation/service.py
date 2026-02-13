"""Strategy validation service wrapper for FastAPI."""

import logging
from typing import Dict, Any, Optional

from .validator import StrategyValidator
# Return plain dicts for validation results (no Pydantic enforcement)

logger = logging.getLogger(__name__)


class StrategyValidatorService:
    """Wrapper service for strategy validation functionality."""
    
    def __init__(self):
        """Initialize validator service."""
        self.validator = StrategyValidator()
    
    def validate(
        self,
        rules,
        context: Optional[Dict[str, Any]] = None,
        request_id: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Validate strategy rules.
        
        Args:
            rules: List of rule dicts
            context: Optional context with symbol, timeframe, initial_capital
            request_id: Optional request ID for logging
            
        Returns:
            ValidateStrategyResponse with validation results
        """
        request_id = request_id or "unknown"
        context = context or {}
        
        # Support both legacy list-of-rules and the new compact object
        if isinstance(rules, dict):
            # Perform compact-spec validation locally and return ValidateStrategyResponse
            spec = rules
            errors = []
            warnings = []
            suggested_changes = []
            risk = 10.0

            # Check required compact fields
            gr = spec.get("generated_rules") or {}
            if not gr:
                errors.append("generated_rules object missing or empty")

            # Validate indicator
            ind = gr.get("indicator")
            if ind and ind not in self.validator.KNOWN_INDICATORS:
                errors.append(f"Indicator '{ind}' is not in the list of known indicators.")

            # Validate stop_loss/take_profit ranges
            try:
                sl = gr.get("stop_loss")
                if sl is not None and not (0 < float(sl) < 1):
                    warnings.append("stop_loss should be a decimal between 0 and 1")
            except Exception:
                warnings.append("stop_loss must be numeric")

            try:
                tp = gr.get("take_profit")
                if tp is not None and not (0 < float(tp) < 1):
                    warnings.append("take_profit should be a decimal between 0 and 1")
            except Exception:
                warnings.append("take_profit must be numeric")

            # Validate buy/sell expressions minimally (must be non-empty strings)
            if not gr.get("buy") or not isinstance(gr.get("buy"), str):
                warnings.append("buy expression missing or not a string")
            if not gr.get("sell") or not isinstance(gr.get("sell"), str):
                warnings.append("sell expression missing or not a string")

            # Compute simple risk score
            risk += len(errors) * 20 + len(warnings) * 10
            risk = min(100.0, risk)

            valid = len(errors) == 0

            return {
                "valid": valid,
                "errors": errors,
                "warnings": warnings,
                "risk_score": risk,
                "suggested_changes": suggested_changes,
            }

        # Fallback: legacy list-of-rules path
        logger.info(f"[{request_id}] Validating {len(rules)} rules")

        # Convert rules to dicts if needed
        rule_dicts = []
        for rule in rules:
            if isinstance(rule, dict):
                rule_dicts.append(rule)
            else:
                # If it's a Pydantic model, convert to dict
                rule_dicts.append(rule.dict() if hasattr(rule, 'dict') else dict(rule))

        # Validate
        result = self.validator.validate(rule_dicts, context)

        # If validator returned a Pydantic model, convert to plain dict
        try:
            # Pydantic BaseModel has dict() method
            if hasattr(result, "dict"):
                out = result.dict()
            else:
                # Assume it's already a dict-like
                out = dict(result)
        except Exception:
            out = {"valid": False, "errors": ["Validation failure"], "warnings": [], "risk_score": 100.0, "suggested_changes": []}

        logger.info(f"[{request_id}] Validation completed: valid={out.get('valid')}, risk_score={out.get('risk_score')}")

        return out
