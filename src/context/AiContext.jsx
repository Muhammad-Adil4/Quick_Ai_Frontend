import { createContext, useState } from "react";
import {
  GenerateArticle,
  GenerateBlogTitle,
  GenerateImage,
  RemoveBackground,
  RemoveObject,
  ReviewResume,
} from "../api/resumeAPI";
import toast from "react-hot-toast";

const AiContext = createContext(null);

const AiContextProvider = ({ children }) => {
  // State for API responses
  const [article, setArticle] = useState(null);
  const [blogTitle, setBlogTitle] = useState(null);
  const [image, setImage] = useState(null);
  const [removedBackground, setRemovedBackground] = useState(null);
  const [removedObject, setRemovedObject] = useState(null);
  const [resumeReview, setResumeReview] = useState(null);

  // Helper function to handle API calls
  const handleApiCall = async (apiFunc, data, setResponse) => {
    try {
      const res = await apiFunc(data);
      if (res.data.success) {
        toast.success(res.data.message);
        setResponse(res.data.article || res.data.review || res.data.title || res.data.imageUrl);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  // API functions
  const generateArticle = (data) => handleApiCall(GenerateArticle, data, setArticle);
  const generateBlogTitle = (data) => handleApiCall(GenerateBlogTitle, data, setBlogTitle);
  const generateImages = (data) => handleApiCall(GenerateImage, data, setImage);
  const removeBackgroundImage = (data) => handleApiCall(RemoveBackground, data, setRemovedBackground);
  const removeObject = (data) => handleApiCall(RemoveObject, data, setRemovedObject);
  const reviewResume = (data) => handleApiCall(ReviewResume, data, setResumeReview);

  const value = {
    article,
    blogTitle,
    image,
    setImage,
    removedBackground,
    setRemovedBackground,
    removedObject,
    setRemovedObject,
    resumeReview,
    setResumeReview,
    setArticle,
    setBlogTitle,
    generateArticle,
    generateBlogTitle,
    generateImages,
    removeBackgroundImage,
    removeObject,
    reviewResume,
  };

  return <AiContext.Provider value={value}>{children}</AiContext.Provider>;
};

export { AiContext, AiContextProvider };
