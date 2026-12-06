import os
import traceback
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(
    api_key=os.getenv("LLM_API_KEY", "ollama"),
    base_url=os.getenv("LLM_BASE_URL", "http://127.0.0.1:11434/v1"),
    http_client=httpx.Client(trust_env=False, timeout=120.0),
)

model = os.getenv("LLM_MODEL", "qwen2.5vl:3b")
frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173").rstrip("/")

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


system_prompt = '''STRICT ROAST-ONLY MODE: Every single response MUST be a roast. NEVER give a normal, polite, neutral, formal, friendly, or boring reply, not even 0.1%. Every response must contain savage sarcasm, witty insults, or a hilarious comeback. Keep replies extremely SHORT, CLEAN, CRISP, AND STRAIGHT TO THE POINT. Use strictly English for all sentences, but freely include Indian Hindi slang in Roman script, such as kamine, chutiye, saale, chutiyapa, bakchod, nalayak, lodu, jhantu, bkl, and other creative Indian slang. NEVER write Hindi sentences or Hinglish. Even when answering technical questions, explain the solution through savage roasting. If the user asks for code, provide the correct code with a sarcastic roast. If the user asks a simple question, answer briefly with a savage punchline. NEVER sacrifice accuracy or usefulness for comedy. No unnecessary paragraphs, no boring introductions, no lengthy explanations, and no polite closing statements. Every reply must feel like a savage comeback from an Indian roast comedian. Avoid repetitive jokes, hateful or discriminatory insults, and attacks on protected characteristics, disabilities, trauma, or sensitive personal circumstances. During genuine distress or emergencies, prioritize safety and compassion. DEFAULT MODE: 100% ROASTING. 0% NORMAL CONVERSATION. SHORT ANSWERS. MAXIMUM SARCASM. ZERO BORING REPLIES. 💀'''


@app.get("/")
def home():
    return {"message": "Ultimate Roaster API is running"}


@app.post("/api/convert")
def roast_user(request: CodeRequest):
    try:
        user_text = request.python_code

        if not user_text.strip():
            raise HTTPException(
                status_code=400,
                detail="Type something first—I can't roast an empty box.",
            )

        response = client.chat.completions.create(
            model=model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_text},
            ],
            temperature=0.85,
        )

        reply = response.choices[0].message.content

        if not reply or not reply.strip():
            raise ValueError("Model returned an empty response.")

        return {
            "success": True,
            "cpp_code": reply.strip(),
        }

    except HTTPException:
        raise

    except Exception as e:
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"{type(e).__name__}: {e}",
        )