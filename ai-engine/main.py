# FastAPI AI Engine microservice for Stratify strategy parsing and validation
# Run server: uvicorn main:app --reload --port 8001
# Run tests: pytest -q

from fastapi import FastAPI, HTTPException, status
from fastapi.responses import JSONResponse
import uuid
import logging
from typing import Optional

from strategy_parser.service import StrategyParserService
from validation.service import StrategyValidatorService
from utils.logger import get_logger
from utils.config import get_config

config = get_config()
logger = get_logger(__name__)

app = FastAPI(
    title="Stratify AI Engine",
    description="Parsing and validation microservice for trading strategies",
    version="0.1.0",
)

parser_service = StrategyParserService()
validator_service = StrategyValidatorService()

# Simple in-memory counter for demo metrics
parse_call_count = 0
validate_call_count = 0


@app.on_event("startup")
async def startup_event():
    """Initialize services on startup."""
    logger.info(f"Starting Stratify AI Engine in {config.ENV} mode")


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "ok", "service": "ai-engine"}


@app.post("/parse-strategy")
async def parse_strategy(request: dict):
    """
    Parse a natural language strategy description and generate trading rules.
    
    Request body:
    {
        "user_id": "user_123",
        "language_input": "Buy BTC when RSI < 30",
        "symbol": "BTC",
        "timeframe": "1h",
        "initial_capital": 10000
    }
    
    Response:
    {
        "strategy_id": "strategy_abc123",
        "generated_rules": [...],
        "code_blob": "def strategy(data): ...",
        "meta": {
            "symbols": ["BTC"],
            "timeframe": "1h",
            "initial_capital": 10000
        },
        "warnings": []
    }
    """
    global parse_call_count
    parse_call_count += 1
    
    request_id = str(uuid.uuid4())
    logger.info(f"[{request_id}] Parse request from user {request.get('user_id')}")
    
    try:
        # Build context from request
        context = {
            "symbol": request.get("symbol"),
            "timeframe": request.get("timeframe"),
            "initial_capital": request.get("initial_capital"),
        }
        
        # Call parser service
        result = parser_service.parse(request.get("language_input"), context, request_id)

        # Ensure owner_id and a sensible name are present when AI omits them
        if not result.get("owner_id"):
            result["owner_id"] = request.get("user_id")

        if not result.get("name"):
            try:
                indicator = None
                gen = result.get("generated_rules") or {}
                if isinstance(gen, dict):
                    indicator = gen.get("indicator")
                elif isinstance(gen, list) and len(gen) > 0 and isinstance(gen[0], dict):
                    indicator = gen[0].get("indicator")
                result["name"] = f"{indicator} Strategy" if indicator else "Strategy"
            except Exception:
                result["name"] = "Strategy"

        # `generated_rules` can be a dict (compact spec) or a list (legacy);
        # result is a plain dict
        try:
            rule_count = len(result.get("generated_rules") or [])
        except Exception:
            rule_count = 1
        logger.info(f"[{request_id}] Parse completed with {rule_count} rules/items")
        return JSONResponse(content=result)
        
    except ValueError as e:
        logger.error(f"[{request_id}] Validation error: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"[{request_id}] Unexpected error: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")


@app.post("/validate-strategy")
async def validate_strategy(request: dict):
    """
    Validate parsed trading rules for syntax, logic, and risk.
    
    Request body:
    {
        "strategy_id": "strategy_abc123",
        "generated_rules": [...],
        "symbol": "BTC",
        "timeframe": "1h",
        "initial_capital": 10000
    }
    
    Response:
    {
        "valid": false,
        "errors": ["error1", "error2"],
        "warnings": ["warning1"],
        "risk_score": 45,
        "suggested_changes": [
            {"path": "generated_rules[0]", "suggestion": "..."}
        ]
    }
    """
    global validate_call_count
    validate_call_count += 1
    
    request_id = str(uuid.uuid4())
    logger.info(f"[{request_id}] Validate request for strategy {request.get('strategy_id')}")
    
    try:
        # Build context
        context = {
            "symbol": request.get("symbol"),
            "timeframe": request.get("timeframe"),
            "initial_capital": request.get("initial_capital"),
        }

        # Normalize generated_rules: accept either compact dict or list-of-rules
        raw_rules = request.get("generated_rules")
        if isinstance(raw_rules, dict):
            compact = raw_rules
            rules_for_validation = [{
                "pair": compact.get("pair"),
                "indicator": compact.get("indicator"),
                "buy": compact.get("buy"),
                "sell": compact.get("sell"),
                "stop_loss": compact.get("stop_loss"),
                "take_profit": compact.get("take_profit"),
            }]
        else:
            rules_for_validation = raw_rules

        # Call validator service — pass normalized rules list
        result = validator_service.validate(rules_for_validation, context, request_id)

        logger.info(f"[{request_id}] Validation completed. Valid={result.get('valid')}, Risk={result.get('risk_score')}")
        return JSONResponse(content=result)
        
    except ValueError as e:
        logger.error(f"[{request_id}] Validation error: {str(e)}")
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        logger.error(f"[{request_id}] Unexpected error: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")


@app.post("/generate-code")
async def generate_code(request: dict):
    """
    Optional endpoint to generate safe Python code from validated rules.
    
    Request body:
    {
        "generated_rules": [...],
        "include_comments": true
    }
    
    Response:
    {
        "code": "def strategy(data): ...",
        "executable": true
    }
    """
    request_id = str(uuid.uuid4())
    logger.info(f"[{request_id}] Code generation request")
    
    try:
        rules = request.get("generated_rules", [])
        include_comments = request.get("include_comments", True)
        
        if not isinstance(rules, list):
            raise ValueError("generated_rules must be a list")
        
        code = parser_service.generate_code(rules, include_comments)
        
        return {
            "code": code,
            "executable": True,
            "request_id": request_id
        }
        
    except Exception as e:
        logger.error(f"[{request_id}] Code generation error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/metrics")
async def get_metrics():
    """Return basic service metrics."""
    return {
        "parse_calls": parse_call_count,
        "validate_calls": validate_call_count,
    }


@app.post("/debug/parse-ai-raw")
async def debug_parse_ai_raw(request: dict):
    """
    DEBUG ENDPOINT: See raw AI output from parser (before any processing).
    
    Returns exactly what Ollama returns for parsing.
    """
    request_id = str(uuid.uuid4())
    logger.info(f"[{request_id}] DEBUG: Raw parser AI request")
    
    try:
        language_input = request.get("language_input", "")
        context = {
            "symbol": request.get("symbol"),
            "timeframe": request.get("timeframe"),
            "initial_capital": request.get("initial_capital"),
        }
        
        # Call Ollama directly via parser
        from utils.config import get_config
        from utils.ollama_client_impl import call_ollama
        import json
        
        config_obj = get_config()
        model = getattr(config_obj, "OLLAMA_PARSE_MODEL", "qwen2.5:0.5b")
        
        # Use the same prompt as the parser
        prompt = (
            "You are a professional trading strategy parser. If input is something out of the trading world than respond with null values for all fields.\n"
            "Input: a single-line natural language strategy description and optional context (symbol, timeframe).\n"
            "Output: a single JSON object (no surrounding text) that matches the exact schema below.\n\n"
            "SCHEMA:\n"
            "{\n"
            "  \"owner_id\": string or null,\n"
            "  \"name\": string or null,\n"
            "  \"description\": string or null,\n"
            "  \"language_input\": string,\n"
            "  \"generated_rules\": {\n"
            "      \"pair\": string,\n"
            "      \"indicator\": string,\n"
            "      \"buy\": string,\n"
            "      \"sell\": string,\n"
            "      \"stop_loss\": number or null,\n"
            "      \"take_profit\": number or null\n"
            "  },\n"
            "  \"initial_capital\": number or null,\n"
            "  \"engine_type\": string or null,\n"
            "  \"visibility\": string or null\n"
            "}\n\n"
            "EXAMPLE INPUT: in BTCUSDT Buy when MACD crosses above signal line; sell when below.\n"
            "EXAMPLE OUTPUT:\n"
            "{\n"
            "  \"owner_id\": \"675f1c97d3b4a9e192bf12cd\",\n"
            "  \"name\": \"MACD Trend Strategy\",\n"
            "  \"description\": \"A technical strategy based on MACD crossovers.\",\n"
            "  \"language_input\": \"in BTCUSDT Buy when MACD crosses above signal line; sell when below.\",\n"
            "  \"generated_rules\": {\"pair\": \"BTCUSDT\", \"indicator\": \"MACD\", \"buy\": \"macd > signal\", \"sell\": \"macd < signal\", \"stop_loss\": 0.02, \"take_profit\": 0.05},\n"
            "  \"initial_capital\": 10000,\n"
            "  \"engine_type\": \"BACKTEST\",\n"
            "  \"visibility\": \"PUBLIC\"\n"
            "}\n\n"
            "CRITICAL: Return only the JSON object above and nothing else. If a value is not present, use null for that field.\n"
        )
        
        messages = [{"role": "user", "content": prompt + "\n\nContext:\n" + json.dumps(context) + "\n\nText:\n" + language_input}]
        
        # Call Ollama
        ollama_response = call_ollama(model, messages)
        
        return {
            "request_id": request_id,
            "user_input": language_input,
            "context": context,
            "ollama_raw_text": ollama_response.get("text", ""),
            "ollama_parsed_json": ollama_response.get("json"),
            "ollama_error": ollama_response.get("error"),
        }
        
    except Exception as e:
        logger.error(f"[{request_id}] DEBUG parse error: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/debug/validate-ai-raw")
async def debug_validate_ai_raw(request: dict):
    """
    DEBUG ENDPOINT: See raw AI output from validator (before any processing).
    
    Returns exactly what Ollama returns for validation.
    """
    request_id = str(uuid.uuid4())
    logger.info(f"[{request_id}] DEBUG: Raw validator AI request")
    
    try:
        rules = request.get("generated_rules", [])
        context = {
            "symbol": request.get("symbol"),
            "timeframe": request.get("timeframe"),
            "initial_capital": request.get("initial_capital"),
        }
        
        # Call Ollama directly via validator
        from utils.config import get_config
        from utils.ollama_client_impl import call_ollama
        import json
        
        config_obj = get_config()
        model = getattr(config_obj, "OLLAMA_VALIDATE_MODEL", "qwen2.5:0.5b")
        
        # Use the validator prompt
        prompt = (
            "You are a professional trading strategy validator. Validate trading rules and return ONLY valid JSON with NO explanations or text outside JSON.\n\n"
            "VALIDATION RULES:\n"
            "1. indicator MUST be from known indicators list (provided below)\n"
            "2. operator MUST be: <, >, <=, >=, ==, !=\n"
            "3. action MUST be: BUY, SELL, or HOLD (uppercase)\n"
            "4. value MUST be numeric, not string\n"
            "5. confidence MUST be 0 to 1 (decimal)\n"
            "6. Check for logical contradictions\n\n"
            "SCORING:\n"
            "- Base: risk_score = 10\n"
            "- Add 20 per error\n"
            "- Add 10 per warning\n"
            "- Cap at 100 max\n\n"
            "JSON SCHEMA:\n"
            '{\"valid\": true/false, \"errors\": [...], \"warnings\": [...], \"risk_score\": 0-100, \"suggested_changes\": [{\"path\": \"...\", \"suggestion\": \"...\"}]}\n\n'
            "EXAMPLE 1 (VALID):\n"
            "INPUT: {\"generated_rules\": [{\"indicator\": \"RSI\", \"operator\": \"<\", \"value\": 30, \"action\": \"BUY\", \"confidence\": 0.9}]}\n"
            "OUTPUT: {\"valid\": true, \"errors\": [], \"warnings\": [], \"risk_score\": 10.0, \"suggested_changes\": []}\n\n"
            "EXAMPLE 2 (INVALID - unknown indicator):\n"
            "INPUT: {\"generated_rules\": [{\"indicator\": \"UNKNOWN\", \"operator\": \"<\", \"value\": 30, \"action\": \"BUY\", \"confidence\": 0.3}]}\n"
            "OUTPUT: {\"valid\": false, \"errors\": [\"Indicator UNKNOWN is not in the list of known indicators\"], \"warnings\": [\"Confidence 0.3 is low\"], \"risk_score\": 50.0, \"suggested_changes\": [{\"path\": \"/generated_rules[0]/indicator\", \"suggestion\": \"Use a known indicator\"}]}\n\n"
            "Known indicators: RSI, MACD, SMA, EMA, Volume, Price, Support, Resistance, Stochastic, ATR, BollingerBand\n\n"
            "CRITICAL:\n"
            "1. Return ONLY JSON\n"
            "2. valid is boolean (true or false)\n"
            "3. Errors make valid=false\n"
            "4. Warnings do NOT make valid=false but increase risk_score\n"
        )
        
        messages = [{"role": "user", "content": prompt + "\n\nParsed JSON:\n" + json.dumps({"generated_rules": rules, "meta": context}, default=str)}]
        
        # Call Ollama
        ollama_response = call_ollama(model, messages)
        
        return {
            "request_id": request_id,
            "rules_input": rules,
            "context": context,
            "ollama_raw_text": ollama_response.get("text", ""),
            "ollama_parsed_json": ollama_response.get("json"),
            "ollama_error": ollama_response.get("error"),
        }
        
    except Exception as e:
        logger.error(f"[{request_id}] DEBUG validate error: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
