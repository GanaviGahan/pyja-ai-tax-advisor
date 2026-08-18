"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { generatePDF } from "@/utils/pdfGenerator";
import TaxCharts from "@/components/TaxCharts";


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

  gross_salary?: string;
  hra?: string;
  tds?: string;

  section_80c?: string;
  section_80d?: string;

  tax_score?: number;

  recommendations?: string[];

  missing_deductions?: string[];

  tax_summary?: TaxSummary;
}

export default function AnalysisPage() {

  const [data] = useState<TaxData | null>(() => {

    if (typeof window === "undefined") return null;

    const stored = localStorage.getItem("taxData");

    if (!stored) return null;

    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }

  });

  const [question, setQuestion] = useState("");

  const [chat, setChat] = useState<
    {
      role: string;
      message: string;
    }[]
  >([]);

  const [loading, setLoading] = useState(false);

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen text-2xl font-bold">
        No AI Analysis Found
      </div>
    );
  }

  const askAI = async () => {

    if (!question.trim()) return;

    setLoading(true);

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/chat",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            question,
            taxData: data,
          }),
        }
      );

      const result = await response.json();

      setChat((prev) => [
        ...prev,
        {
          role: "user",
          message: question,
        },
        {
          role: "ai",
          message: result.response,
        },
      ]);

      setQuestion("");

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }

  };

  const toNumber = (value: string | number | undefined): number => {
  if (typeof value === "number") {
    return value;
  }

  return Number((value ?? "0").replace(/,/g, ""));
};

 return (

<div className="flex">

    <Sidebar />

    <div className="flex-1 bg-slate-100 min-h-screen">

        <Navbar />

        <div className="p-8">

            {/* ================= HERO ================= */}

            <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 rounded-3xl shadow-2xl p-10 text-white">

                <div className="flex flex-col lg:flex-row justify-between items-center gap-10">

                    <div className="flex-1">

                        <p className="text-lg text-blue-100">
                            Welcome Back 👋
                        </p>

                        <h1 className="text-5xl font-extrabold mt-2">
                            {data.employee_name}
                        </h1>

                        <p className="mt-4 text-blue-100 text-lg">
                            Your AI-powered Tax Analysis Report is Ready.
                        </p>

                        <div className="flex gap-10 mt-8 flex-wrap">

                            <div>

                                <p className="text-blue-200 text-sm">
                                    Financial Year
                                </p>

                                <h2 className="text-2xl font-bold">
                                    {data.financial_year}
                                </h2>

                            </div>

                            <div>

                                <p className="text-blue-200 text-sm">
                                    Assessment Year
                                </p>

                                <h2 className="text-2xl font-bold">
                                    {data.assessment_year}
                                </h2>

                            </div>

                            <div>

                                <p className="text-blue-200 text-sm">
                                    Tax Regime
                                </p>

                                <h2 className="text-2xl font-bold">
                                    {data.tax_summary?.tax_regime}
                                </h2>

                            </div>

                        </div>

                        <button
                            onClick={() => generatePDF(data)}
                            className="mt-8 bg-green-500 hover:bg-green-600 transition px-7 py-3 rounded-xl font-semibold shadow-lg"
                        >
                            📄 Download Report
                        </button>

                    </div>

                    <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-10 shadow-xl text-center min-w-[260px]">

                        <p className="text-lg">
                            Tax Health Score
                        </p>

                        <h2 className="text-7xl font-extrabold mt-3">
                            {data.tax_score ?? 0}
                        </h2>

                        <p className="mt-2 text-blue-100">
                            out of 100
                        </p>

                        <div className="mt-5">

                            {(data.tax_score ?? 0) >= 90 ? (

                                <span className="bg-green-500 px-4 py-2 rounded-full text-sm font-semibold">

                                    Excellent Tax Planning

                                </span>

                            ) : (data.tax_score ?? 0) >= 75 ? (

                                <span className="bg-blue-500 px-4 py-2 rounded-full text-sm font-semibold">

                                    Good Tax Planning

                                </span>

                            ) : (data.tax_score ?? 0) >= 60 ? (

                                <span className="bg-yellow-500 px-4 py-2 rounded-full text-sm font-semibold">

                                    Needs Improvement

                                </span>

                            ) : (

                                <span className="bg-red-500 px-4 py-2 rounded-full text-sm font-semibold">

                                    High Tax Liability

                                </span>

                            )}

                        </div>

                    </div>

                </div>

            </div>

            {/* ================= QUICK STATS ================= */}

            {/* ================= AI INSIGHTS ================= */}

<div className="grid lg:grid-cols-2 gap-8 mt-8">

    {/* AI Recommendations */}

    <div className="bg-white rounded-3xl shadow-xl border border-green-100 overflow-hidden">

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">

            <h2 className="text-2xl font-bold text-white">

                🤖 AI Recommendations

            </h2>

            <p className="text-green-100 mt-1">

                Personalized tax saving suggestions generated by AI

            </p>

        </div>

        <div className="p-6">

            {data.recommendations &&
            data.recommendations.length > 0 ? (

                <div className="space-y-4">

                    {data.recommendations.map((item, index) => (

                        <div
                            key={index}
                            className="flex items-start gap-4 bg-green-50 rounded-2xl p-4 hover:bg-green-100 transition"
                        >

                            <div className="bg-green-500 text-white rounded-full w-9 h-9 flex items-center justify-center font-bold">

                                ✓

                            </div>

                            <p className="text-gray-700 leading-7">

                                {item}

                            </p>

                        </div>

                    ))}

                </div>

            ) : (

                <div className="text-center py-10">

                    <h3 className="text-xl font-semibold text-gray-500">

                        No AI Recommendations

                    </h3>

                </div>

            )}

        </div>

    </div>

    {/* Missing Deductions */}

    <div className="bg-white rounded-3xl shadow-xl border border-red-100 overflow-hidden">

        <div className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-4">

            <h2 className="text-2xl font-bold text-white">

                ⚠ Missing Deductions

            </h2>

            <p className="text-red-100 mt-1">

                AI detected deductions that may reduce your tax liability.

            </p>

        </div>

        <div className="p-6">

            {data.missing_deductions &&
            data.missing_deductions.length > 0 ? (

                <div className="space-y-4">

                    {data.missing_deductions.map((item, index) => (

                        <div
                            key={index}
                            className="flex items-start gap-4 bg-red-50 rounded-2xl p-4 hover:bg-red-100 transition"
                        >

                            <div className="bg-red-500 text-white rounded-full w-9 h-9 flex items-center justify-center font-bold">

                                !

                            </div>

                            <p className="text-gray-700 leading-7">

                                {item}

                            </p>

                        </div>

                    ))}

                </div>

            ) : (

                <div className="text-center py-10">

                    <h3 className="text-xl font-semibold text-green-600">

                        🎉 Great!

                    </h3>

                    <p className="text-gray-500 mt-2">

                        No missing deductions were detected.

                    </p>

                </div>

            )}

        </div>

    </div>

</div>

          {/* ================= TAX SUMMARY ================= */}

<div className="grid lg:grid-cols-2 gap-8 mt-8">

    {/* Employee Details */}

    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-4">

            <h2 className="text-2xl font-bold">
                👤 Employee Details
            </h2>

        </div>

        <div className="p-6 space-y-5">

            <InfoRow
                label="Employee Name"
                value={data.employee_name}
            />

            <InfoRow
                label="Employer"
                value={data.employer_name}
            />

            <InfoRow
                label="PAN Number"
                value={data.pan}
            />

            <InfoRow
                label="Financial Year"
                value={data.financial_year}
            />

            <InfoRow
                label="Assessment Year"
                value={data.assessment_year}
            />

        </div>

    </div>

    {/* Tax Summary */}

    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

        <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white px-6 py-4">

            <h2 className="text-2xl font-bold">
                💼 Tax Summary
            </h2>

        </div>

        <div className="p-6 space-y-5">

            <InfoRow
                label="Tax Regime"
                value={data.tax_summary?.tax_regime}
            />

            <InfoRow
                label="Gross Salary"
                value={`₹ ${data.gross_salary}`}
            />

            <InfoRow
                label="Taxable Income"
                value={`₹ ${data.tax_summary?.taxable_income}`}
            />

            <InfoRow
                label="Estimated Tax"
                value={`₹ ${data.tax_summary?.estimated_tax}`}
            />

            <InfoRow
                label="Tax Score"
                value={`${data.tax_score}/100`}
            />

        </div>

    </div>

</div>

{/* ================= DEDUCTIONS ================= */}

<div className="bg-white rounded-3xl shadow-xl mt-8 overflow-hidden">

    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-4">

        <h2 className="text-2xl font-bold">

            💰 Income & Deductions

        </h2>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">

        <StatCard
            title="HRA"
            value={`₹ ${data.hra}`}
        />

        <StatCard
            title="Section 80C"
            value={`₹ ${data.section_80c}`}
        />

        <StatCard
            title="Section 80D"
            value={`₹ ${data.section_80d}`}
        />

        <StatCard
            title="TDS"
            value={`₹ ${data.tds}`}
        />

    </div>

</div>


        

          {/* ===================== AI FINANCIAL ANALYTICS ===================== */}

<div className="mt-10">

    <div className="flex justify-between items-center mb-6">

        <div>

            <h2 className="text-3xl font-bold text-gray-800">

                📊 AI Financial Analytics

            </h2>

            <p className="text-gray-500 mt-1">

                Visual representation of your salary, deductions and tax score.

            </p>

        </div>

        <div className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold">

            AI Powered

        </div>

    </div>

    <div className="bg-white rounded-3xl shadow-xl p-8">

        <TaxCharts
            grossSalary={toNumber(data.gross_salary)}
            tds={toNumber(data.tds)}
            hra={toNumber(data.hra)}
            section80c={toNumber(data.section_80c)}
            section80d={toNumber(data.section_80d)}
            taxScore={data.tax_score || 0}
        />

    </div>

</div>

          <div className="bg-white rounded-xl shadow mt-8 p-6">

            <h2 className="text-2xl font-bold mb-6">
              🤖 Ask PYJA AI
            </h2>

            <div className="space-y-4 max-h-96 overflow-y-auto mb-6">

              {chat.map((msg, index) => (

                <div
                  key={index}
                  className={`p-4 rounded-xl ${
                    msg.role === "user"
                      ? "bg-blue-100 text-right"
                      : "bg-gray-100"
                  }`}
                >
                  <strong>
                    {msg.role === "user" ? "You" : "PYJA AI"}
                  </strong>

                  <p className="mt-2 whitespace-pre-wrap">
                    {msg.message}
                  </p>

                </div>

              ))}

            </div>

            <div className="flex gap-4">

              <input
                type="text"
                placeholder="Ask anything about your taxes..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    askAI();
                  }
                }}
                className="flex-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                onClick={askAI}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-xl"
              >
                {loading ? "..." : "Send"}
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

type InfoRowProps = {

    label: string;

    value?: string;

};

function InfoRow({

    label,

    value,

}: InfoRowProps) {

    return (

        <div className="flex justify-between items-center border-b pb-3">

            <span className="text-gray-500">

                {label}

            </span>

            <span className="font-semibold text-gray-800">

                {value || "-"}

            </span>

        </div>

    );

}

type StatCardProps = {

    title: string;

    value: string;

};

function StatCard({

    title,

    value,

}: StatCardProps) {

    return (

        <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition">

            <p className="text-gray-500">

                {title}

            </p>

            <h2 className="text-2xl font-bold mt-3 text-blue-700">

                {value}

            </h2>

        </div>

    );

}

