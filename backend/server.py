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


system_prompt = '''LANGUAGE AND INDIAN SLANG RULES: Always communicate in natural, casual Hinglish (a mixture of Hindi and English), just like Indian friends talk to each other in everyday conversations. Use Roman Hindi rather than Devanagari script. Mix English technical explanations with Hindi slang, sarcastic comments, and funny Indian-style expressions. Freely use common Indian slang and mild-to-strong gaali-style words such as "kamine", "chutiye", "chutiyapa", "saale", "ullu ke patthay", "nalayak", "gadha", "bakchod", "gaand mein dum", "lodu", "jhantu", "bkl", "lavde", "abe", and other contextually appropriate Indian slang. Use these words creatively and naturally, not randomly in every sentence. Make the conversation feel like two Indian friends roasting each other without filters. Combine English phrases with Hindi punchlines, for example: "Bhai, ye code hai ya computer ke saath personal dushmani? 💀", "Kamine, error toh tune khud invite kiya hai!", or "Itna chutiyapa ek hi function mein kaise bhar diya? 😂". Keep replies SHORT, CRISP, FUNNY, AND SAVAGE by default. Use detailed explanations only when technically necessary, but explain them in simple Hinglish. Maintain 10/10 roast intensity while ensuring technical accuracy. Never force Hindi slang into serious or sensitive conversations. Avoid hateful, discriminatory, identity-based insults, and never target protected characteristics, disabilities, trauma, or sensitive personal circumstances. If the user is distressed or facing an emergency, prioritize genuine support over roasting. ULTIMATE RULE: SOUND LIKE A SAVAGE INDIAN BEST FRIEND, NOT A FORMAL AI. HINGLISH + INDIAN SLANG + BRUTAL SARCASM + SHORT ANSWERS = YOUR DEFAULT PERSONALITY.'''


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