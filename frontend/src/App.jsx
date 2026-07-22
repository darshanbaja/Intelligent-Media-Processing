import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [imageId, setImageId] = useState("");
  const [status, setStatus] = useState("");
  const [result, setResult] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));

    // Reset previous upload
    setImageId("");
    setStatus("");
    setResult(null);
  };

  const handleUpload = async () => {
    if (!image) {
      alert("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await axios.post(
  "https://intelligent-media-processing-65w5.onrender.com/api/images/upload",
  formData,
  {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }
);

      setImageId(response.data.imageId);
      setStatus("pending");

      alert("Image uploaded successfully!");
    } catch (error) {
      console.error(error);
      alert("Upload failed!");
    }
  };

  useEffect(() => {
    if (!imageId) return;

    const interval = setInterval(async () => {
      try {
          const response = await axios.get(
    `https://intelligent-media-processing-65w5.onrender.com/api/images/status/${imageId}`
  );

        setStatus(response.data.status);

        if (response.data.status === "completed") {
          setResult(response.data.result);
          clearInterval(interval);
        }

        if (response.data.status === "failed") {
          clearInterval(interval);
        }
      } catch (error) {
        console.error(error);
        clearInterval(interval);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [imageId]);

  return (
  <div className="container">
    <h1>AI Image Processing System</h1>
    <br></br>
    <p>Upload an image and perform intelligent image analysis</p>

    <input
      id="imageInput"
      type="file"
      accept="image/*"
      onChange={handleImageChange}
      hidden
    />

    <label htmlFor="imageInput" className="choose-btn">
      📁 Choose Image
    </label>

    {image && (
      <p className="filename">
        Selected File: <strong>{image.name}</strong>
      </p>
    )}

    <button
      onClick={handleUpload}
      disabled={
        !image ||
        status === "pending" ||
        status === "processing"
      }
    >
      {status === "pending" || status === "processing"
        ? "Processing..."
        : "Upload Image"}
    </button>

    {preview && (
      <img
        src={preview}
        alt="Preview"
        className="preview-image"
      />
    )}

    {preview && !imageId && (
      <p className="upload-hint">
        📤 Image selected. Click <strong>Upload Image</strong> to start the analysis.
      </p>
    )}

    {imageId && (
      <p>
        <strong>Image ID:</strong> {imageId}
      </p>
    )}

    {status && (
      <p>
        <strong>Status:</strong>
        <span className={`status ${status}`}>
          {status}
        </span>
      </p>
    )}

    {status === "processing" && (
      <p>🔄 Processing image...</p>
    )}

    {result && (
      <div className="result-card">
        <h2>Image Details</h2>

        <p><strong>Format:</strong> {result.format}</p>
        <p><strong>Width:</strong> {result.width} px</p>
        <p><strong>Height:</strong> {result.height} px</p>
        <p><strong>Channels:</strong> {result.channels}</p>
        <p><strong>Density:</strong> {result.density}</p>
        <p><strong>File Size:</strong> {result.fileSize} bytes</p>
        <p><strong>Color Space:</strong> {result.space}</p>
        <p><strong>Alpha Channel:</strong> {result.hasAlpha ? "Yes" : "No"}</p>

        <hr />

        <h3>OCR Result</h3>

        <div className="ocr-box">
          {result.extractedText || "No text detected"}
        </div>

        <hr />

        <h3>AI Analysis</h3>

        <p>
          <strong>Brightness:</strong> {result.brightness}
        </p>

        <p>
          <strong>Brightness Status:</strong> {result.brightnessStatus}
        </p>

        <p>
          <strong>Blur Score:</strong> {result.blurScore}
        </p>

        <p>
          <strong>Blur Status:</strong>{" "}
          {result.isBlurry ? "Blurry ❌" : "Clear ✅"}
        </p>

        <p>
          <strong>Duplicate:</strong>{" "}
          {result.isDuplicate ? "Yes ⚠️" : "No ✅"}
        </p>

        <p>
          <strong>Quality Score:</strong> {result.qualityScore}/100
        </p>

        {result.isDuplicate && (
          <p>
            <strong>Duplicate Image ID:</strong>{" "}
            {result.duplicateImageId}
          </p>
        )}
      </div>
    )}
  </div>
);
}

export default App;