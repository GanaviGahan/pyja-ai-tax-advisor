"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, FileText } from "lucide-react";

export default function UploadPage() {
  const router = useRouter();

  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (files.length === 0) {
      alert("Please select at least one Form 16 PDF.");
      return;
    }

    if (files.length > 3) {
      alert("Maximum 3 PDFs are allowed.");
      return;
    }

    setLoading(true);

    const formData = new FormData();

    files.forEach((file) => {
      formData.append("files", file);
    });

    try {
      const response = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Upload failed");
      }

      localStorage.setItem("taxData", JSON.stringify(data.data));

      alert("AI Analysis Completed Successfully!");

      router.push("/analysis");
    } catch (error) {
      console.error(error);
      alert("Upload Failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-8">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl p-10">

        <div className="flex justify-center">
          <UploadCloud className="w-16 h-16 text-blue-600" />
        </div>

        <h1 className="text-4xl font-bold text-center mt-5">
          Upload Form 16
        </h1>

        <p className="text-center text-gray-500 mt-3">
          Upload up to 3 Form 16 PDFs for AI Tax Analysis
        </p>

        <div className="mt-10 border-2 border-dashed border-blue-300 rounded-2xl p-10 text-center">

          <label
            htmlFor="pdf"
            className="cursor-pointer text-blue-700 font-semibold text-lg"
          >
            Click here to choose PDF files
          </label>

          <input
            id="pdf"
            type="file"
            accept=".pdf"
            multiple
            className="hidden"
            onChange={(e) => {
              if (!e.target.files) return;

              const selected = Array.from(e.target.files);

              if (selected.length > 3) {
                alert("You can upload maximum 3 PDFs.");
                return;
              }

              setFiles(selected);
            }}
          />

          <p className="text-gray-400 mt-3">
            Maximum 3 PDF files
          </p>

        </div>

        {files.length > 0 && (

          <div className="mt-8">

            <h2 className="font-bold mb-4">
              Selected Files ({files.length})
            </h2>

            <div className="space-y-3">

              {files.map((file, index) => (

                <div
                  key={index}
                  className="flex items-center gap-3 bg-green-50 border border-green-300 rounded-lg p-4"
                >
                  <FileText className="text-green-600" />

                  <div>

                    <p className="font-semibold">
                      {file.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Ready for AI Analysis
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        )}

        <button
          onClick={handleUpload}
          disabled={loading}
          className={`mt-10 w-full py-4 rounded-xl text-white text-lg font-semibold transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Analyzing..." : "Analyze with AI"}
        </button>

      </div>

    </main>
  );
}