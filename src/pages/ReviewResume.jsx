import React, { useContext, useState } from "react";
import { FileText, Loader2, RefreshCw, Wand2 } from "lucide-react";
import { AiContext } from "../context/AiContext";
import Markdown from "react-markdown";

const ReviewResume = () => {
  const { resumeReview, setResumeReview, reviewResume } = useContext(AiContext);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setError("");
    const uploaded = e.target.files[0];
    if (uploaded) {
      setFile(uploaded);
      setResumeReview(null);
    }
  };

  const handleReview = async () => {
    if (!file) {
      setError("⚠ Please upload your resume first.");
      return;
    }

    setLoading(true);
    setError("");
    setResumeReview(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      await reviewResume(formData); // assume returns string
    } catch (err) {
      setError("❌ Failed to review resume. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setResumeReview(null);
    setError("");
  };

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 text-slate-700">
      {/* Left Panel */}
      <div className="flex flex-col bg-white rounded-2xl border border-gray-200 p-6 shadow-xl h-[50vh]">
        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <Wand2 className="w-8 h-8 text-purple-600" />
          <h1 className="text-2xl font-bold text-gray-800">
            AI Resume Reviewer
          </h1>
        </div>

        {/* File Input */}
        {!file && (
          <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-purple-400 hover:bg-purple-50/30 transition mb-4">
            <div className="flex flex-col items-center justify-center">
              <FileText className="w-10 h-10 text-gray-400 mb-2" />
              <p className="text-sm text-gray-500 font-medium">
                Click to upload or drag & drop your resume
              </p>
              <p className="text-xs text-gray-400">PDF, DOC, DOCX</p>
            </div>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        )}

        {/* File Preview */}
        {file && (
          <div className="flex items-center gap-2 p-3 mb-4 bg-purple-50 rounded-lg border border-purple-200">
            <FileText className="w-5 h-5 text-purple-600" />
            <p className="text-sm text-gray-700 truncate">{file.name}</p>
          </div>
        )}

        {error && <p className="text-xs text-red-500 mb-2">{error}</p>}

        {/* Buttons */}
        <div className="mt-auto flex gap-3">
          <button
            onClick={handleReview}
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-4 py-2 text-sm rounded-lg shadow-md hover:opacity-90 transition disabled:opacity-70"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Wand2 className="w-5 h-5" />
            )}
            {loading ? "Analyzing..." : "Review Resume"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition"
          >
            <RefreshCw className="w-4 h-4" /> Reset
          </button>
        </div>
      </div>

      {/* Right Panel */}
      <div
        className={`flex flex-col bg-white rounded-2xl border border-gray-200 shadow-xl transition-all duration-500 ${
          resumeReview ? "h-[80vh]" : "h-[50vh]"
        }`}
      >
        {/* Title Fixed */}
        <div className="flex items-center gap-3 p-6 border-b border-gray-200">
          <FileText className="w-6 h-6 text-green-600" />
          <h2 className="text-xl font-semibold text-gray-800">Review Report</h2>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {loading ? (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : resumeReview ? (
            <div className="space-y-4 text-sm">
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <h3 className="font-semibold text-gray-700 mb-2">
                  AI Feedback
                </h3>
                <p className="text-gray-700 whitespace-pre-line">
                <Markdown>{resumeReview || ""}</Markdown>
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-sm text-gray-400">
              <FileText className="w-12 h-12 text-gray-300 mb-3" />
              <p>
                Upload a resume and click <b>Review Resume</b>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewResume;
