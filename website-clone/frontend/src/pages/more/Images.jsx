import { useState, useEffect, useRef } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import api, { API_BASE_URL } from "../../api";

function Images() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const getImages = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/images");
      setImages(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load images");
      setImages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getImages();
  }, []);

  const uploadImage = async () => {
    if (!file || !fileName.trim()) {
      alert("Select file and enter file name");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("fileName", fileName.trim());

      await api.post("/upload", formData);
      setFile(null);
      setFileName("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      await getImages();
      alert("Image uploaded successfully!");
    } catch (err) {
      const message = err.response?.data?.message || "Upload failed";
      setError(message);
      alert(message);
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async (id) => {
    if (!window.confirm("Delete this image?")) {
      return;
    }

    setDeletingId(id);
    setError("");

    try {
      await api.delete(`/images/${id}`);
      setImages((prev) => prev.filter((img) => img._id !== id));
    } catch (err) {
      const message = err.response?.data?.message || "Delete failed";
      setError(message);
      alert(message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <DashboardLayout>
      <div style={{ padding: "20px" }}>
        <h2>Uploading/Downloading Image</h2>

        <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", alignItems: "flex-end" }}>
          <div>
            <label>Select File :</label>
            <br />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </div>

          <div>
            <label>File Name :</label>
            <br />
            <input
              type="text"
              placeholder="File Name"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
            />
          </div>

          <button onClick={uploadImage} disabled={uploading}>
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>

        {error && (
          <p style={{ marginTop: "16px", color: "red" }}>{error}</p>
        )}

        <h3 style={{ marginTop: "24px" }}>List Of Images :</h3>

        {loading && <p>Loading images...</p>}

        {!loading && images.length === 0 && (
          <p>No images uploaded yet.</p>
        )}

        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {images.map((img) => (
            <div
              key={img._id}
              style={{
                width: "250px",
                padding: "10px",
                background: "white",
                border: "1px solid #ddd"
              }}
            >
              <button
                onClick={() => deleteImage(img._id)}
                disabled={deletingId === img._id}
              >
                {deletingId === img._id ? "..." : "❌"}
              </button>
              <p>{img.fileName}</p>
              <a href={`${API_BASE_URL}/${img.imagePath}`} download={img.fileName}>
                <img
                  src={`${API_BASE_URL}/${img.imagePath}`}
                  alt={img.fileName}
                  width="200"
                  height="150"
                  style={{ objectFit: "cover" }}
                />
                <br />
                {img.fileName}
              </a>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Images;
