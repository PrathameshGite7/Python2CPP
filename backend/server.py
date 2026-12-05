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

app = FastAPI(title="Python to C++ Compiler")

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
Your task is to convert Python code into high-performance C++ code.

Respond only with C++ code.
Do not provide explanations.
Produce output equivalent to the Python program.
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