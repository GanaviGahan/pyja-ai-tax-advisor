import Link from "next/link";
import { FaHome, FaUpload, FaFilePdf, FaChartPie } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="w-64 bg-blue-800 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold">PYJA AI</h2>

      <div className="mt-10 space-y-6">
        <Link href="/dashboard" className="flex items-center gap-3 hover:text-gray-300">
          <FaHome />
          <span>Dashboard</span>
        </Link>

        <Link href="/upload" className="flex items-center gap-3 hover:text-gray-300">
          <FaUpload />
          <span>Upload Form16</span>
        </Link>

        <Link href="/report" className="flex items-center gap-3 hover:text-gray-300">
          <FaFilePdf />
          <span>Reports</span>
        </Link>

        <Link href="/analysis" className="flex items-center gap-3 hover:text-gray-300">
          <FaChartPie />
          <span>AI Analysis</span>
        </Link>
      </div>
    </div>
  );
}