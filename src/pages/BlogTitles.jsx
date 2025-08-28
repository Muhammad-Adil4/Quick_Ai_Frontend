import React, { useContext, useState } from "react";
import { Edit, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { AiContext } from "../context/AiContext";
import Markdown from "react-markdown";

const BlogTitles = () => {
  const BlogCategories = [
    "General",
    "Technology",
    "Health",
    "Lifestyle",
    "Finance",
    "Travel",
    "Food",
    "Science",
    "Business",
  ];

  const { generateBlogTitle, setBlogTitle, blogTitle } = useContext(AiContext);
  const [selectedCategory, setSelectedCategory] = useState("General");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleForm = async (e) => {
    e.preventDefault();
    setError("");

    if (!input.trim()) {
      setError("⚠ Please enter a topic.");
      return;
    }
    if (!selectedCategory) {
      setError("⚠ Please select a blog category.");
      return;
    }

    setLoading(true);
    try {
      await generateBlogTitle({ prompt: input, category: selectedCategory });
    } catch (err) {
      setError("❌ Failed to generate BlogTitle. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setInput("");
    setSelectedCategory("General");
    setBlogTitle("");
    setError("");
  };

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Panel - Form */}
      <form
        onSubmit={handleForm}
        className="flex flex-col bg-white rounded-2xl border border-gray-200 p-6 shadow-md h-[50vh]"
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-indigo-600" />
          <h1 className="text-lg font-semibold">✨ AI Blog Generator</h1>
        </div>

        {/* Topic Input */}
        <label className="mt-2 font-semibold text-sm" htmlFor="topic">
          Blog Topic
        </label>
        <input
          id="topic"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="e.g. The Future of Artificial Intelligence"
          className="w-full mt-2 p-3 text-sm border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-indigo-400"
        />

        {/* Blog Category */}
        <p className="mt-6 font-semibold text-sm">Select Category</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {BlogCategories.map((item) => {
            const isSelected = selectedCategory === item;
            return (
              <button
                type="button"
                key={item}
                onClick={() => setSelectedCategory(item)}
                className={`text-sm px-4 py-2 rounded-full border transition shadow-sm ${
                  isSelected
                    ? "bg-gradient-to-r from-blue-500 via-sky-500 to-cyan-500 text-white border-transparent shadow-md"
                    : "text-gray-600 border-gray-300 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* Error Message */}
        {error && (
          <p className="mt-4 text-red-500 text-xs font-medium">{error}</p>
        )}

        {/* Submit + Reset Buttons */}
        <div className="mt-auto flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 
            bg-gradient-to-r from-[#226BFF] to-[#65ADFF] 
            hover:from-[#1B5FE3] hover:to-[#4F97FF]
            text-white px-4 py-2 text-sm rounded-lg shadow-md 
            transition-all duration-300 disabled:opacity-70"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Edit className="w-5 h-5" />
            )}
            {loading ? "Generating..." : "Generate Blog"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-sm 
            border border-gray-300 rounded-lg 
            bg-gray-50 hover:bg-gray-200 
            text-gray-700 transition-all duration-200"
          >
            <RefreshCw className="w-4 h-4" /> Reset
          </button>
        </div>
      </form>

      {/* Right Panel - Output */}
      <div className={`flex flex-col bg-white rounded-2xl border border-gray-200 shadow-md transition-all duration-500 ${blogTitle ? 'h-[80vh]' : 'h-[50vh]'}`}>
        {/* Header */}
        <div className="flex items-center gap-3 p-6 border-b border-gray-200 flex-shrink-0">
          <Edit className="w-5 h-5 text-[#226BFF]" />
          <h2 className="text-xl font-semibold">Generated Blog</h2>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {loading ? (
            <div className="flex items-center justify-center text-gray-400 h-full">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : blogTitle ? (
            <div className="prose max-w-none text-sm text-gray-700 whitespace-pre-line">
            <Markdown>{blogTitle || ""}</Markdown>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-sm text-gray-400 h-full text-center gap-4">
              <Edit className="w-9 h-9 opacity-70" />
              <p>
                Enter a topic and select a category, then click{" "}
                <span className="font-medium">"Generate Blog"</span> to create
                new ideas.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogTitles;
