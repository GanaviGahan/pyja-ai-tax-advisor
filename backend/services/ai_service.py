import os
import json
from dotenv import load_dotenv
from google import genai

# Load environment variables
load_dotenv()

# Configure Gemini client
client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def analyze_form16(text: str):

    prompt = f"""
You are PYJA AI, an expert Indian Chartered Accountant and AI Tax Advisor.

The user may upload one or more Form 16 documents.

Analyze ALL the Form 16 documents together.

If there are multiple employers:
- Combine salary
- Combine TDS
- Combine deductions
- Identify all employers

Return ONLY valid JSON.

JSON Structure:

{{
    "employee_name": "",
    "employer_name": "",
    "pan": "",
    "financial_year": "",
    "assessment_year": "",

    "gross_salary": "",
    "tds": "",
    "hra": "",
    "section_80c": "",
    "section_80d": "",

    "tax_summary": {{
        "tax_regime": "",
        "taxable_income": "",
        "estimated_tax": ""
    }},

    "missing_deductions": [],

    "recommendations": [],

    "tax_score": 0
}}

Rules:

1. Return ONLY JSON.
2. No markdown.
3. No explanation.
4. No extra text.
5. tax_score must be between 0 and 100.
6. Give at least 5 personalized tax-saving recommendations.

Form16 Data:

{text}
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
    )

    cleaned = response.text.strip()

    print("========== GEMINI RESPONSE ==========")
    print(cleaned)
    print("=====================================")

    # Remove markdown if Gemini accidentally returns it
    cleaned = (
        cleaned.replace("```json", "")
        .replace("```", "")
        .strip()
    )

    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        return {
            "employee_name": "",
            "employer_name": "",
            "pan": "",
            "financial_year": "",
            "assessment_year": "",
            "gross_salary": "",
            "tds": "",
            "hra": "",
            "section_80c": "",
            "section_80d": "",
            "tax_summary": {
                "tax_regime": "",
                "taxable_income": "",
                "estimated_tax": ""
            },
            "missing_deductions": [],
            "recommendations": [
                "AI could not generate recommendations."
            ],
            "tax_score": ""
        }
def chat_with_ai(question: str, tax_data: dict):

    prompt = f"""
You are an expert Indian Chartered Accountant and AI Tax Advisor.

The following is the user's analyzed Form 16 data.

Tax Data:

{json.dumps(tax_data, indent=2)}

User Question:

{question}

Rules:

1. Give accurate Indian tax advice.
2. Be friendly.
3. Explain in simple English.
4. Answer only based on the uploaded Form 16 information.
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    return response.text    