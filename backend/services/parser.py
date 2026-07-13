import fitz
import re


def extract_text(pdf_path):
    """
    Extract complete text from PDF
    """
    document = fitz.open(pdf_path)

    text = ""

    for page in document:
        text += page.get_text()

    document.close()

    return text


def extract_form16_data(text):
    """
    Extract important information from Form 16
    """

    data = {}

    # PAN Number
    pan = re.search(r"\b[A-Z]{5}[0-9]{4}[A-Z]\b", text)
    data["pan"] = pan.group() if pan else "Not Found"

    # Assessment Year
    ay = re.search(r"Assessment Year\s*:?\s*(\d{4}-\d{2})", text, re.IGNORECASE)
    data["assessment_year"] = ay.group(1) if ay else "Not Found"

    # Financial Year
    fy = re.search(r"Financial Year\s*:?\s*(\d{4}-\d{2})", text, re.IGNORECASE)
    data["financial_year"] = fy.group(1) if fy else "Not Found"

    # Employee Name
    employee = re.search(
        r"Employee(?: Name)?\s*:?\s*([A-Za-z ]+)",
        text,
        re.IGNORECASE,
    )
    data["employee_name"] = (
        employee.group(1).strip() if employee else "Not Found"
    )

    # Employer Name
    employer = re.search(
        r"Employer(?: Name)?\s*:?\s*([A-Za-z0-9 &.,()-]+)",
        text,
        re.IGNORECASE,
    )
    data["employer_name"] = (
        employer.group(1).strip() if employer else "Not Found"
    )

    return data