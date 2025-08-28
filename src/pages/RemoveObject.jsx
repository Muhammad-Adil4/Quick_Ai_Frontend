import React, { useContext, useState } from "react";
import {
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  Scissors,
  Eraser,
} from "lucide-react";
import { AiContext } from "../context/AiContext";

const RemoveObject = () => {
  const { removedObject, setRemovedObject, removeObject } =
    useContext(AiContext);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [objectDescription, setObjectDescription] = useState("");

  const handleImageChange = (e) => {
    setError("");
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setImageFile(file);
      setRemovedObject(null);
    }
  };

  const handleRemoveObject = async () => {
    if (!image) {
      setError("⚠ Please upload an image first.");
      return;
    }
    if (!objectDescription.trim()) {
      setError("⚠ Please describe the object to remove.");
      return;
    }

    setLoading(true);
    setError("");
    setRemovedObject(null);

    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("prompt", objectDescription);
      await removeObject(formData);
    } catch (err) {
      setError("❌ Failed to remove object. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setRemovedObject(null);
    setError("");
    setObjectDescription("");
  };

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 text-slate-700">
      {/* Left Panel */}
      <div className="flex flex-col bg-white rounded-2xl border border-gray-200 p-6 shadow-lg h-full">
        {/* Title */}
        <div className="flex items-center gap-3 mb-4">
          <Eraser className="w-7 h-7 text-red-500" />
          <h1 className="text-xl font-bold">Remove Object</h1>
        </div>

        {/* File Upload */}
        {!image && (
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition mb-4">
            <div className="flex flex-col items-center justify-center">
              <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />
              <p className="text-sm text-gray-500">
                Click to upload or drag & drop
              </p>
              <p className="text-xs text-gray-400">PNG, JPG, JPEG</p>
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        )}

        {/* Image Preview */}
        {image && (
          <div className="mb-4">
            <img
              src={image}
              alt="Uploaded"
              className="max-h-60 rounded-lg border shadow-sm"
            />
          </div>
        )}

        {/* Object Description */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Describe object to remove
          </label>
          <textarea
            rows="2"
            value={objectDescription}
            onChange={(e) => setObjectDescription(e.target.value)}
            placeholder="e.g., Remove the person in the background"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:border-red-400"
          ></textarea>
        </div>

        {error && <p className="text-xs text-red-500">{error}</p>}

        {/* Buttons */}
        <div className="mt-4 flex gap-3">
          <button
            onClick={handleRemoveObject}
            disabled={loading}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 text-sm rounded-lg shadow-md hover:opacity-90 transition disabled:opacity-70"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Scissors className="w-5 h-5" />
            )}
            {loading ? "Processing..." : "Remove Object"}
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
      <div className="flex flex-col bg-white rounded-2xl border border-gray-200 p-6 shadow-lg h-full">
        <div className="flex items-center gap-3 mb-4">
          <ImageIcon className="w-6 h-6 text-green-500" />
          <h2 className="text-lg font-semibold">Processed Result</h2>
        </div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : removedObject ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <img
              src={removedObject}
              alt="Result"
              className="max-h-[400px] w-auto rounded-lg shadow-md mb-4"
            />
            <a
              href={removedObject}
              download="object-removed.png"
              className="px-4 py-2 text-sm bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
            >
              Download Image
            </a>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <Eraser className="w-12 h-12 mb-3 opacity-60" />
            <p className="text-sm text-center">
              Upload an image, describe the object, then click{" "}
              <b>Remove Object</b> to see the result here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RemoveObject;
