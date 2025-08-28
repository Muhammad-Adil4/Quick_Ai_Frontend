import React, { useContext, useState } from "react";
import { Image as ImageIcon, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { AiContext } from "../context/AiContext";

// 🎨 Styles with colors
const Styles = [
  { name: "Realistic", color: "bg-green-100 text-green-700 border-green-300" },
  { name: "Ghilabi", color: "bg-pink-100 text-pink-700 border-pink-300" },
  { name: "Cartoon", color: "bg-yellow-100 text-yellow-700 border-yellow-300" },
  { name: "Fantasy", color: "bg-purple-100 text-purple-700 border-purple-300" },
  { name: "3D Render", color: "bg-blue-100 text-blue-700 border-blue-300" },
  {
    name: "Digital Art",
    color: "bg-indigo-100 text-indigo-700 border-indigo-300",
  },
  { name: "Watercolor", color: "bg-sky-100 text-sky-700 border-sky-300" },
  {
    name: "Oil Painting",
    color: "bg-orange-100 text-orange-700 border-orange-300",
  },
  { name: "Sketch", color: "bg-gray-100 text-gray-700 border-gray-300" },
  { name: "Anime", color: "bg-red-100 text-red-700 border-red-300" },
  { name: "Pixel Art", color: "bg-teal-100 text-teal-700 border-teal-300" },
  {
    name: "Cyberpunk",
    color: "bg-fuchsia-100 text-fuchsia-700 border-fuchsia-300",
  },
  { name: "Minimalist", color: "bg-stone-100 text-stone-700 border-stone-300" },
  { name: "Abstract", color: "bg-amber-100 text-amber-700 border-amber-300" },
  {
    name: "Nature",
    color: "bg-emerald-100 text-emerald-700 border-emerald-300",
  },
  { name: "Animal Style", color: "bg-lime-100 text-lime-700 border-lime-300" },
  { name: "Futuristic", color: "bg-cyan-100 text-cyan-700 border-cyan-300" },
  { name: "Vintage", color: "bg-rose-100 text-rose-700 border-rose-300" },
  {
    name: "Portrait",
    color: "bg-violet-100 text-violet-700 border-violet-300",
  },
  {
    name: "Landscape",
    color: "bg-indigo-100 text-indigo-700 border-indigo-300",
  },
];

const GenerateImage = () => {
  const { image, setImage, generateImages } = useContext(AiContext);
  const [selectedStyle, setSelectedStyle] = useState("Realistic");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleForm = async (e) => {
    e.preventDefault();
    setError("");

    if (!input.trim()) {
      setError("⚠ Please enter a description.");
      return;
    }
    setLoading(true);
    try {
      const obj = { prompt: input, Style: selectedStyle };
      await generateImages(obj);
    } catch {
      setError("❌ Failed to generate image. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setInput("");
    setSelectedStyle("Realistic");
    setImage("");
    setError("");
  };

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 text-slate-700 h-full">
      {/* Left Panel */}
      <form
        onSubmit={handleForm}
        className="flex flex-col bg-white rounded-2xl border border-gray-200 p-6 shadow-md h-[50vh]"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-primary" />
          <h1 className="text-lg font-semibold">✨ AI Image Generator</h1>
        </div>

        <label className="mt-6 font-semibold text-sm" htmlFor="desc">
          Image Description
        </label>
        <input
          id="desc"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="e.g. A futuristic city skyline at sunset"
          className="w-full mt-2 p-2 px-3 text-sm border border-gray-300 rounded-md outline-none focus:border-primary"
        />

        <p className="mt-6 font-semibold text-sm">Select Style</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {Styles.map((style) => {
            const isSelected = selectedStyle === style.name;
            return (
              <span
                key={style.name}
                onClick={() => setSelectedStyle(style.name)}
                className={`text-xs px-4 py-1 rounded-full border cursor-pointer transition 
                  ${
                    isSelected
                      ? style.color
                      : "text-gray-500 border-gray-300 hover:bg-gray-100"
                  }`}
              >
                {style.name}
              </span>
            );
          })}
        </div>

        {error && (
          <p className="mt-4 text-red-500 text-xs font-medium">{error}</p>
        )}

        {/* Buttons */}
        <div className="mt-auto flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 
              bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
              hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600
              text-white px-4 py-2 text-sm rounded-lg shadow-md disabled:opacity-70"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <ImageIcon className="w-5 h-5" />
            )}
            {loading ? "Generating..." : "Generate Image"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-200 text-gray-700"
          >
            <RefreshCw className="w-4 h-4" /> Reset
          </button>
        </div>
      </form>

      {/* Right Panel */}
      <div
        className={`flex flex-col bg-white rounded-2xl border border-gray-200 p-6 shadow-md transition-all duration-500 ${
          image ? "h-[80vh]" : "h-[50vh]"
        } `}
      >
        <div className="flex items-center gap-3 mb-4">
          <ImageIcon className="w-5 h-5 text-[#4A7AFF]" />
          <h2 className="text-xl font-semibold">Generated Image</h2>
        </div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : image ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <img
              src={image}
              alt="Generated"
              className="max-h-[400px] w-auto rounded-lg shadow-md mb-4"
            />
            <a
              href={image}
              download="generated-image.png"
              className="px-4 py-2 text-sm bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
            >
              Download Image
            </a>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-sm text-gray-400">
            <div className="flex flex-col items-center gap-4 text-center">
              <ImageIcon className="w-12 h-12 mb-3 opacity-60" />
              <p>
                Enter a description and select a style, then click{" "}
                <span className="font-medium">"Generate Image"</span>.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GenerateImage;
