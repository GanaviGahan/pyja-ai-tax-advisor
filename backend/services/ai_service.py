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
You are an expert Indian Chartered Accountant and AI Tax Advisor.

The user may upload one or more Form 16 documents.

Read ALL the uploaded Form 16 documents carefully.

If there are multiple employers:

- Combine Gross Salary
- Combine TDS
- Combine HRA
- Combine deductions
- Identify all employers

Return ONLY valid JSON.

JSON Format:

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

  "tax_score": ""
}}

Rules:
1. Return ONLY JSON.
2. Do NOT return Markdown.
3. Do NOT use ```json.
4. If any value is missing, return an empty string.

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