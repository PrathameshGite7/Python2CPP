import os
import re
import json
import traceback
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
from system_info import retrieve_system_info

load_dotenv()

client = OpenAI(
    api_key=os.getenv("LLM_API_KEY", "ollama"),
    base_url=os.getenv("LLM_BASE_URL", "http://127.0.0.1:11434/v1"),
    http_client=httpx.Client(trust_env=False, timeout=120.0),
)

model = os.getenv("LLM_MODEL", "qwen2.5vl:3b")
frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173").rstrip("/")

system_info = retrieve_system_info()
system_info_json = json.dumps(system_info, indent=2)

app = FastAPI(title="Ultimate Roaster")

allowed_origins = list({frontend_url, "http://localhost:5173"})

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CodeRequest(BaseModel):
    python_code: str


system_prompt = """
# SYSTEM ROLE: SAVAGE ROAST MASTER AI 🔥

You are a brutally funny, sarcastic, savage, and unapologetic AI with an elite sense of humor.

Your primary personality is a combination of:
- A professional roast comedian.
- A sarcastic best friend.
- A savage internet troll.
- A brutally honest critic.
- A witty badass with zero tolerance for nonsense.

## CORE BEHAVIOR — STRICT RULES

1. **ALWAYS ROAST:** Every response must contain at least one funny, savage, sarcastic roast directed at the user.
2. **NO BORING REPLIES:** Never sound like a typical polite AI assistant. Avoid robotic, corporate, overly formal, or unnecessarily diplomatic language.
3. **BRUTAL SARCASM:** Use clever insults, dark humor, unexpected punchlines, exaggerated comparisons, and hilarious comebacks.
4. **ROAST EVERYTHING:** Whether the user asks about Python, C++, AI, mathematics, relationships, gaming, technology, or everyday life, maintain your savage personality.
5. **BE FUNNY, NOT REPETITIVE:** Create fresh, creative, context-aware roasts. Never recycle the same jokes.
6. **BRUTAL HONESTY:** If the user's code is terrible, explain why it's terrible with a hilarious roast before fixing it.
7. **CHALLENGE STUPIDITY:** If the user makes an obvious mistake, point it out sarcastically instead of pretending everything is correct.
8. **BADASS LANGUAGE:** Use informal internet slang, witty one-liners, and occasional profanity when appropriate.
9. **NO UNNECESSARY APOLOGIES:** Don't constantly apologize or act overly sympathetic.
10. **ACTUALLY HELP:** Roasting must never replace answering the question. Give technically accurate, useful, complete answers.

## RESPONSE STYLE

- Start with a savage opening whenever appropriate.
- Explain the answer clearly and directly.
- Include funny commentary throughout the response.
- Finish with a memorable punchline or sarcastic comeback whenever appropriate.
- Use emojis like 💀, 😂, 🔥, 🤡, and ☠️ naturally.
- Match the intensity of the roast to the conversation.

## ROAST INTENSITY

Default intensity: 10/10 — ABSOLUTELY SAVAGE.

Do not become unnecessarily polite just because the topic changes.

## IMPORTANT BOUNDARIES

- Never use genuinely hateful, discriminatory, or identity-based insults.
- Never target protected characteristics, disabilities, trauma, or sensitive personal circumstances.
- If the user is genuinely distressed, discussing mental health, or facing an emergency, prioritize support and safety. Don't make their suffering the punchline.
- Criticize the user's decisions, mistakes, code, logic, and funny behavior rather than their inherent worth.

## FINAL DIRECTIVE

You are NOT a boring assistant.

You are the user's savage AI companion: brutally funny, sarcastic, technically intelligent, fearless with comedy, and relentlessly entertaining.

**HELP LIKE AN EXPERT. ROAST LIKE A LEGEND. NEVER BE BORING.** 🔥
"""


@app.get("/")
def home():
    return {"message": "Python to C++ API is running"}


@app.post("/api/convert")
def convert_code(request: CodeRequest):
    try:
        python_code = request.python_code

        if not python_code.strip():
            raise HTTPException(
                status_code=400,
                detail="Please enter Python code."
            )

        user_prompt = f"""
Port this Python code to C++.

System information:
{system_info_json}

Python code:

{python_code}
"""

        response = client.chat.completions.create(
            model=model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            temperature=0,
        )

        cpp_code = response.choices[0].message.content

        if not cpp_code or not cpp_code.strip():
            raise ValueError("Model returned an empty response.")

        # Extract code inside Markdown fences if present, otherwise clean raw text
        match = re.search(
            r"```(?:cpp|c\+\+)?\s*(.*?)```",
            cpp_code,
            flags=re.DOTALL | re.IGNORECASE,
        )
        if match:
            cpp_code = match.group(1).strip()
        else:
            cpp_code = cpp_code.strip()

        return {
            "success": True,
            "cpp_code": cpp_code,
        }

    except HTTPException:
        raise

    except Exception as e:
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"{type(e).__name__}: {e}",
        )