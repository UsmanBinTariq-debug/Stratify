"""Strategy parser service wrapper for FastAPI."""

import logging
import uuid
from typing import Dict, Any, Optional

from .parser import StrategyParser, generate_python_code
from .models import GeneratedRule, ParseStrategyResponse

logger = logging.getLogger(__name__)


class StrategyParserService:
    """Wrapper service for strategy parsing functionality."""
    
    def __init__(self):
        """Initialize parser service."""
        self.parser = StrategyParser()
    
    def parse(
        self,
        language_input: str,
        context: Optional[Dict[str, Any]] = None,
        request_id: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Parse natural language strategy and return structured response.
        
        Args:
            language_input: Natural language strategy description
            context: Optional context with symbol, timeframe, initial_capital
            request_id: Optional request ID for logging
            
        Returns:
            ParseStrategyResponse with generated rules and metadata
        """
        request_id = request_id or str(uuid.uuid4())
        context = context or {}
        
        logger.info(f"[{request_id}] Parsing strategy: {language_input[:100]}")
        
        # Parse the input into the new compact strategy spec
        spec = self.parser._parse_with_ollama(language_input, context)

        # Ensure minimal meta
        meta = spec.get("meta", {})
        if not meta:
            meta = {
                "symbols": [spec.get("generated_rules", {}).get("pair")] if spec.get("generated_rules", {}).get("pair") else [],
                "timeframe": context.get("timeframe", ""),
                "initial_capital": spec.get("initial_capital") or context.get("initial_capital", 0),
                "rule_count": 1 if spec.get("generated_rules") else 0,
            }

        # Collect warnings
        warnings = []
        if not spec.get("generated_rules"):
            warnings.append("No rules were parsed. Strategy may be ambiguous.")

        logger.info(f"[{request_id}] Parsed strategy spec for input (len warnings={len(warnings)})")

        # Return plain dict (no Pydantic validation)
        return {
            "owner_id": spec.get("owner_id"),
            "name": spec.get("name"),
            "description": spec.get("description"),
            "language_input": spec.get("language_input"),
            "generated_rules": spec.get("generated_rules", {}),
            "initial_capital": spec.get("initial_capital"),
            "engine_type": spec.get("engine_type"),
            "visibility": spec.get("visibility"),
            "meta": meta,
            "warnings": warnings,
        }
    
    def generate_code(
        self,
        rules: list,
        include_comments: bool = True,
    ) -> str:
        """
        Generate Python code from rules.
        
        Args:
            rules: List of rule dicts or GeneratedRule objects
            include_comments: Whether to include comments
            
        Returns:
            Python code string
        """
        # Accept list of dict-like rule objects and pass to code generator
        return generate_python_code(rules, include_comments)
    
    @staticmethod
    def _extract_symbols(rule: GeneratedRule) -> list:
        """Extract symbols from a rule (placeholder for future expansion)."""
        # Currently rules don't contain symbol info; could be added to parser
        return []
