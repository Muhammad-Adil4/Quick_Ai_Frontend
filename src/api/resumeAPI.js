import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api/ai/",
  withCredentials: true,
});

// Article Generation
function GenerateArticle(data) {
  return API.post("generate-article", data);
}

// Blog Title Generation
function GenerateBlogTitle(data) {
  return API.post("generate-blog", data);
}

// Image Generation
function GenerateImage(data) {
  return API.post("generate-image", data);
}

// Remove Image Background
function RemoveBackground(data) {
  return API.post("remove-background", data);
}

// Remove Object from Image
function RemoveObject(data) {
  return API.post("remove-object", data);
}

// Resume Review
function ReviewResume(data) {
  return API.post("review-resume", data);
}

export {
  GenerateArticle,
  GenerateBlogTitle,
  GenerateImage,
  RemoveBackground,
  RemoveObject,
  ReviewResume,
};
