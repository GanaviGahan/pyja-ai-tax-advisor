"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, FileText, X } from "lucide-react";
import toast from "react-hot-toast";

export default function UploadPage() {
  const router = useRouter();

  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFiles = (selectedFiles: FileList | File[]) => {
    const fileArray = Array.from(selectedFiles);

    if (fileArray.length > 3) {
      toast.error("Maximum 3 Form 16 PDFs are allowed.");
      return;
    }

    setFiles(fileArray);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error("Please select at least one Form 16 PDF.");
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

      toast.success("AI Analysis Completed Successfully!");

      router.push("/analysis");
    } catch (error) {
      console.error(error);
      toast.error("Upload Failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100 flex items-center justify-center p-8">

      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-3xl p-10">

        <div className="flex justify-center">
          <div className="bg-blue-100 p-5 rounded-full">
            <UploadCloud className="w-12 h-12 text-blue-600" />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-center mt-6 text-gray-800">
          Upload Form 16
        </h1>

        <p className="text-center text-gray-500 mt-3">
          Upload up to 3 Form 16 PDFs and let AI analyze your taxes.
        </p>

        <div
          className={`mt-10 border-2 border-dashed rounded-2xl p-10 transition-all duration-300 ${
            dragActive
              ? "border-blue-600 bg-blue-50"
              : "border-blue-300 bg-white"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            handleFiles(e.dataTransfer.files);
          }}
        >
          <div className="flex flex-col items-center">

            <UploadCloud className="w-12 h-12 text-blue-500 mb-4" />

            <label
              htmlFor="pdf"
              className="cursor-pointer text-blue-700 font-semibold text-lg hover:text-blue-900"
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
                handleFiles(e.target.files);
              }}
            />

            <p className="text-gray-500 mt-3">
              or drag & drop your PDFs here
            </p>

            <p className="text-sm text-gray-400 mt-2">
              Maximum 3 PDF files
            </p>

          </div>
        </div>

        {files.length > 0 && (
          <div className="mt-8">

            <h2 className="font-bold text-lg mb-4">
              Selected Files ({files.length})
            </h2>

            <div className="space-y-3">

              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-green-50 border border-green-300 rounded-xl p-4"
                >
                  <div className="flex items-center gap-4">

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

                  <button
                    onClick={() => removeFile(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={20} />
                  </button>

                </div>
              ))}

            </div>

          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={loading}
          className={`mt-10 w-full py-4 rounded-xl text-white text-lg font-semibold transition-all ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading
            ? "🤖 AI is analyzing your Form 16..."
            : "Analyze with AI"}
        </button>

      </div>

    </main>
  );
}