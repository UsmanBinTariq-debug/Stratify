"""GenAI (Gemini) client wrapper used by parser/validator.

This file preserves the `call_ollama` function signature so existing
parser/validator code can remain unchanged. Internally it uses the
Google GenAI (Gemini) Python client to generate content.
"""

from typing import List, Dict, Any
import json
import logging
import os
import re

logger = logging.getLogger(__name__)

try:
    from google import genai
except Exception:
    genai = None


def call_ollama(model: str, messages: List[Dict[str, str]], timeout: int = 30) -> Dict[str, Any]:
    """Call the configured GenAI model and return {'raw','text','json','error'}.

    - `model` maps to GenAI model id (e.g. 'gemini-2.5-flash').
    - `messages` is a list of dicts with keys 'role' and 'content'.
    """

    # Build full prompt from messages
    full_text = "\n".join(m.get("content", "") for m in messages)

    # Read GenAI config from environment
    api_key = os.getenv("GENAI_API_KEY")
    env_model = os.getenv("GENAI_MODEL") or model
    project = os.getenv("GENAI_PROJECT")

    if genai is None:
        return {"raw": None, "text": "", "json": None, "error": "google-genai library not installed. Install with: pip install google-genai"}

    if not api_key:
        return {"raw": None, "text": "", "json": None, "error": "GENAI_API_KEY not set in environment"}

    try:
        client = genai.Client(api_key=api_key)

        # If project is provided, try to set it on client if supported
        try:
            if project:
                # Some genai versions accept client.project = ...
                setattr(client, "project", project)
        except Exception:
            pass

        # Use similar call shape as example provided by user
        resp = client.models.generate_content(model=env_model, contents=full_text)

        # Extract text from response robustly
        text = ""
        try:
            # Many genai responses expose .text
            text = getattr(resp, "text", None) or getattr(resp, "content", None) or str(resp)
            # If content is list-like, join text pieces
            if isinstance(text, list):
                text = "\n".join(map(str, text))
        except Exception:
            text = str(resp)

        # Try to parse JSON from response text
        parsed = None
        try:
            # Prefer fenced JSON blocks
            if "```json" in text:
                start = text.find("```json") + 7
                end = text.find("```", start)
                json_str = text[start:end].strip()
            elif "```" in text:
                start = text.find("```") + 3
                end = text.find("```", start)
                json_str = text[start:end].strip()
            else:
                # Find first {...} block
                match = re.search(r"\{[\s\S]*\}", text)
                json_str = match.group(0) if match else text

            parsed = json.loads(json_str)
        except Exception:
            logger.debug("Could not parse JSON from GenAI response; returning raw text")
            parsed = None

        return {"raw": resp, "text": text, "json": parsed, "error": None}

    except Exception as e:
        logger.error(f"Error calling GenAI: {e}", exc_info=True)
        return {"raw": None, "text": "", "json": None, "error": str(e)}

