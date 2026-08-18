print("🔥 LOADED MY BACKEND MAIN.PY 🔥")

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from services.ai_service import analyze_form16
from services.parser import extract_text
from pydantic import BaseModel
from services.ai_service import chat_with_ai
import os
import shutil

app = FastAPI(title="PYJA AI Tax Advisor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.get("/")
def home():
    return {"message": "Welcome to PYJA AI Tax Advisor API 🚀"}


@app.get("/health")
def health():
    return {"status": "Backend is running successfully"}


@app.post("/upload")
async def upload_pdf(files: List[UploadFile] = File(...)):

    if len(files) > 3:
        raise HTTPException(
            status_code=400,
            detail="Maximum 3 Form 16 PDFs are allowed."
        )

    combined_text = ""
    uploaded_files = []

    for file in files:

        if not file.filename.lower().endswith(".pdf"):
            raise HTTPException(
                status_code=400,
                detail=f"{file.filename} is not a PDF."
            )

        file_path = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        uploaded_files.append(file.filename)

        extracted_text = extract_text(file_path)

        combined_text += (
            f"\n\n========== {file.filename} ==========\n\n"
            + extracted_text
        )

    ai_result = analyze_form16(combined_text)

    return {
        "success": True,
        "uploaded_files": uploaded_files,
        "data": ai_result
    }



class ChatRequest(BaseModel):
    question: str
    taxData: dict


@app.post("/chat")
async def chat(request: ChatRequest):

    response = chat_with_ai(
        request.question,
        request.taxData
    )

    return {
        "success": True,
        "response": response
    }