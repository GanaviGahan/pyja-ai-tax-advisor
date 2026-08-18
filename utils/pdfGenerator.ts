import jsPDF from "jspdf";

interface TaxSummary {
  tax_regime?: string;
  taxable_income?: string;
  estimated_tax?: string;
}

interface TaxData {
  employee_name?: string;
  employer_name?: string;
  pan?: string;
  assessment_year?: string;
  financial_year?: string;
  gross_salary?: string | number;
  hra?: string | number;
  tds?: string | number;
  section_80c?: string | number;
  section_80d?: string | number;
  tax_score?: number;
  recommendations?: string[];
  missing_deductions?: string[];
  tax_summary?: TaxSummary;
}

function formatCurrency(value?: string | number) {
  if (value === undefined || value === null || value === "") return "-";

  const number =
    typeof value === "number"
      ? value
      : Number(value.toString().replace(/,/g, ""));

  return number.toLocaleString("en-IN");
}

export function generatePDF(data: TaxData) {
  const doc = new jsPDF();

  let y = 20;

  // ===========================
  // HEADER
  // ===========================

  doc.setFillColor(25, 118, 210);
  doc.rect(0, 0, 210, 30, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(255, 255, 255);
  doc.text("PYJA AI TAX ADVISOR", 20, 16);

  doc.setFontSize(12);
  doc.text("AI Powered Tax Analysis Report", 20, 24);

  y = 40;

  doc.setFontSize(10);
  doc.setTextColor(100);

  doc.text(
    `Generated On : ${new Date().toLocaleString("en-IN")}`,
    20,
    y
  );

  y += 12;

  // ===========================
  // EMPLOYEE DETAILS
  // ===========================

  doc.setFontSize(16);
  doc.setTextColor(0, 102, 204);
  doc.text("Employee Details", 20, y);

  y += 3;
  doc.line(20, y, 190, y);

  y += 8;

  doc.setFontSize(12);
  doc.setTextColor(0);

  doc.text(`Employee Name : ${data.employee_name ?? "-"}`, 20, y);
  y += 8;

  doc.text(`Employer : ${data.employer_name ?? "-"}`, 20, y);
  y += 8;

  doc.text(`PAN : ${data.pan ?? "-"}`, 20, y);
  y += 8;

  doc.text(`Financial Year : ${data.financial_year ?? "-"}`, 20, y);
  y += 8;

  doc.text(`Assessment Year : ${data.assessment_year ?? "-"}`, 20, y);

  y += 15;

  // ===========================
  // INCOME
  // ===========================

  doc.setFontSize(16);
  doc.setTextColor(0, 153, 0);
  doc.text("Income Details", 20, y);

  y += 3;
  doc.line(20, y, 190, y);

  y += 8;

  doc.setFontSize(12);
  doc.setTextColor(0);

  doc.text(
    `Gross Salary : Rs. ${formatCurrency(data.gross_salary)}`,
    20,
    y
  );
  y += 8;

  doc.text(
    `HRA : Rs. ${formatCurrency(data.hra)}`,
    20,
    y
  );
  y += 8;

  doc.text(
    `TDS : Rs. ${formatCurrency(data.tds)}`,
    20,
    y
  );
  y += 8;

  doc.text(
    `Section 80C : Rs. ${formatCurrency(data.section_80c)}`,
    20,
    y
  );
  y += 8;

  doc.text(
    `Section 80D : Rs. ${formatCurrency(data.section_80d)}`,
    20,
    y
  );

  y += 15;

  // ===========================
  // TAX SUMMARY
  // ===========================

  doc.setFontSize(16);
  doc.setTextColor(255, 140, 0);
  doc.text("Tax Summary", 20, y);

  y += 3;
  doc.line(20, y, 190, y);

  y += 8;

  doc.setFontSize(12);
  doc.setTextColor(0);

  doc.text(
    `Tax Regime : ${data.tax_summary?.tax_regime ?? "-"}`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Taxable Income : Rs. ${formatCurrency(
      data.tax_summary?.taxable_income
    )}`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Estimated Tax : Rs. ${formatCurrency(
      data.tax_summary?.estimated_tax
    )}`,
    20,
    y
  );

  y += 8;

  doc.text(`Tax Score : ${data.tax_score ?? "-"} / 100`, 20, y);

  y += 15;

  // ===========================
  // RECOMMENDATIONS
  // ===========================

  doc.setFontSize(16);
  doc.setTextColor(0, 102, 204);
  doc.text("AI Recommendations", 20, y);

  y += 3;
  doc.line(20, y, 190, y);

  y += 8;

  doc.setFontSize(12);
  doc.setTextColor(0);

  if (data.recommendations?.length) {
    data.recommendations.forEach((item) => {

      const lines = doc.splitTextToSize(
        "• " + item,
        165
      );

      if (y > 260) {
        doc.addPage();
        y = 20;
      }

      doc.text(lines, 25, y);

      y += lines.length * 7;
    });
  } else {
    doc.text("No recommendations available.", 25, y);
    y += 8;
  }

  y += 12;

  // ===========================
  // MISSING DEDUCTIONS
  // ===========================

  if (y > 235) {
    doc.addPage();
    y = 20;
  }

  doc.setFontSize(16);
  doc.setTextColor(220, 53, 69);
  doc.text("Missing Deductions", 20, y);

  y += 3;
  doc.line(20, y, 190, y);

  y += 8;

  doc.setFontSize(12);
  doc.setTextColor(0);

  if (data.missing_deductions?.length) {
    data.missing_deductions.forEach((item) => {

      const lines = doc.splitTextToSize(
        "• " + item,
        165
      );

      if (y > 260) {
        doc.addPage();
        y = 20;
      }

      doc.text(lines, 25, y);

      y += lines.length * 7;
    });
  } else {
    doc.text("No missing deductions.", 25, y);
  }

  // ===========================
  // FOOTER
  // ===========================

  const totalPages = doc.getNumberOfPages();

  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);

    doc.setFontSize(10);
    doc.setTextColor(120);

    doc.text(
      "Generated by PYJA AI Tax Advisor",
      20,
      285
    );

    doc.text(
      `Page ${i} of ${totalPages}`,
      170,
      285
    );
  }

  doc.save("PYJA_AI_Tax_Report.pdf");
}