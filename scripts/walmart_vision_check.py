#!/usr/bin/env python3
"""Brand-consistency vision QA for the Walmart page images via OpenRouter.
Reads the OpenRouter key from the profile config so the secret never hits tool output.
Usage: walmart_vision_check.py <image_path> [extra_question]"""
import re
import base64
import json
import urllib.request
import urllib.error
import sys

CFG = "/root/.hermes/profiles/tu-shilang/config.yaml"
IMG = sys.argv[1]
EXTRA = sys.argv[2] if len(sys.argv) > 2 else ""

txt = open(CFG).read()
key = None
for m in re.finditer(r"base_url:\s*https://openrouter\.ai/api/v1", txt):
    km = list(re.finditer(r"api_key:\s*(\S+)", txt[:m.start()]))
    if km:
        k = km[-1].group(1).strip().strip('"').strip("'")
        if k and not k.startswith("${"):
            key = k
            break
if not key:
    print("NO_OPENROUTER_KEY")
    sys.exit(1)

data_url = "data:image/png;base64," + base64.b64encode(open(IMG, "rb").read()).decode()
prompt = (
    "You are a brand-consistency QA reviewer for a logo-analysis website article about the "
    "Walmart logo. Review this image and report concisely and concretely:\n"
    "1. Describe exactly what you see, including any logo/wordmark/glyph present.\n"
    "2. Is this a real photograph / photorealistic render, or is it a flat vector/SVG/cartoon/"
    "flat CSS mockup?\n"
    "3. Transcribe EVERY visible text string verbatim and flag typos/garbled glyphs.\n"
    "4. Brand accuracy: does the Walmart mark look like the real canonical Walmart logo — "
    "lowercase 'Walmart' in a rounded heavy blue sans-serif, with a yellow six-point spark "
    "(rounded sunburst) set apart, in Walmart blue (#0071ce) and spark yellow (#ffc220)? Note any "
    "wrong/off-brand variant, wrong colors, wrong letterforms, or generic 'Walmart-style' "
    "imitation.\n"
    "5. List visual defects (warped text, nonsense objects, malformed glyphs).\n"
    + (("EXTRA: " + EXTRA) if EXTRA else "")
)

for model in ["google/gemini-2.5-flash", "qwen/qwen2.5-vl-72b-instruct", "openai/gpt-4o-mini"]:
    body = json.dumps({"model": model, "messages": [{"role": "user", "content": [
        {"type": "text", "text": prompt},
        {"type": "image_url", "image_url": {"url": data_url}}]}], "max_tokens": 1100}).encode()
    req = urllib.request.Request("https://openrouter.ai/api/v1/chat/completions", data=body,
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            resp = json.loads(r.read())
        print(f"=== IMG: {IMG}\n=== MODEL: {model} ===\n" + resp["choices"][0]["message"]["content"])
        sys.exit(0)
    except urllib.error.HTTPError as e:
        print(f"[{model}] HTTP {e.code}: {e.read().decode()[:200]}")
    except Exception as e:
        print(f"[{model}] ERROR: {e}")
print("ALL_VISION_MODELS_FAILED")
