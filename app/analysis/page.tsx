"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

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
}

export default function AnalysisPage() {
  const [data] = useState<TaxData | null>(() => {
  if (typeof window === "undefined") {
    return null;
  }

  const stored = localStorage.getItem("taxData");

  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored) as TaxData;
  } catch {
    return null;
  }
});

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl font-semibold">
        No AI Analysis Found
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-10">
          <h1 className="text-3xl font-bold mb-8">
            AI Tax Analysis
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card title="Employee" value={data.employee_name} />
            <Card title="Employer" value={data.employer_name} />
            <Card title="PAN" value={data.pan} />
            <Card title="Assessment Year" value={data.assessment_year} />
            <Card title="Financial Year" value={data.financial_year} />
            <Card title="Gross Salary" value={data.gross_salary} />
            <Card title="HRA" value={data.hra} />
            <Card title="TDS" value={data.tds} />
            <Card title="Section 80C" value={data.section_80c} />
            <Card title="Section 80D" value={data.section_80d} />
          </div>
        </div>
      </div>
    </div>
  );
}

type CardProps = {
  title: string;
  value?: string;
};

function Card({ title, value }: CardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-gray-500 text-sm">{title}</h2>
      <p className="text-2xl font-bold mt-2">
        {value || "N/A"}
      </p>
    </div>
  );
}