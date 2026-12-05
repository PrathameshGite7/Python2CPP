# Python2CPP
AI-powered Python to C++ transpiler web app built with React, FastAPI, and OpenAI-compatible LLMs (Ollama / Groq), featuring hardware-aware code generation.

# Py2CPP — AI Python to C++ Transpiler

A full-stack web application that converts Python scripts into high-performance C++ code using local (Ollama) or cloud (Groq / OpenAI-compatible) LLMs. The backend automatically inspects host OS, CPU cores, SIMD capabilities, and compiler toolchains to generate hardware-aware C++ output.

## Features

- **Landing Page & Converter Workspace:** Clean home page with quick-launch algorithm templates (Fibonacci, Prime Sieve, Quicksort) and a side-by-side editor.
- **Hardware-Aware Prompts:** Detects OS, architecture, CPU cores, SIMD instruction sets, and local compilers (`gcc`, `g++`, `clang`, `MSVC`) via `system_info.py`.
- **Flexible LLM Backend:** Works locally with **Ollama** or deploys at zero cost using any OpenAI-compatible API such as **Groq**.
- **Developer Utilities:** Live API status indicator, tab indentation support, one-click copy, and direct `.cpp` file download.

## Tech Stack

- **Frontend:** React, Vite, CSS3
- **Backend:** FastAPI, Uvicorn, Pydantic, OpenAI Python SDK, HTTPX
- **AI / Inference:** Ollama (local) or Groq API (cloud)

## Project Structure

```text
.
├── backend/
│   ├── .env
│   ├── requirements.txt
│   ├── server.py
│   └── system_info.py
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.css
        ├── App.jsx
        ├── HomePage.jsx
        ├── index.css
        └── main.jsx