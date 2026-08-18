"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  ArcElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  ArcElement,
  BarElement,
  Tooltip,
  Legend
);

interface Props {
  grossSalary: number;
  tds: number;
  hra: number;
  section80c: number;
  section80d: number;
  taxScore: number;
}

export default function TaxCharts({
  grossSalary,
  tds,
  hra,
  section80c,
  section80d,
  taxScore,
}: Props) {
  const salaryChart = {
    labels: ["Gross Salary", "Tax Paid (TDS)"],
    datasets: [
      {
        label: "Amount (₹)",
        data: [grossSalary, tds],
        backgroundColor: [
          "#2563eb",
          "#ef4444",
        ],
      },
    ],
  };

  const deductionChart = {
    labels: ["HRA", "80C", "80D"],
    datasets: [
      {
        data: [hra, section80c, section80d],
        backgroundColor: [
          "#3b82f6",
          "#22c55e",
          "#f59e0b",
        ],
      },
    ],
  };

  const scoreChart = {
    labels: ["Score", "Remaining"],
    datasets: [
      {
        data: [taxScore, 100 - taxScore],
        backgroundColor: [
          "#22c55e",
          "#e5e7eb",
        ],
      },
    ],
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6 mt-8">

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">
          Salary vs Tax
        </h2>

        <Bar data={salaryChart} />
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">
          Deductions
        </h2>

        <Pie data={deductionChart} />
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">
          Tax Score
        </h2>

        <Doughnut data={scoreChart} />

        <p className="text-center text-3xl font-bold mt-4">
          {taxScore}/100
        </p>
      </div>

    </div>
  );
}