import { useState } from "react";
import { useParams } from "react-router-dom";
import { ID } from "appwrite";
import { databases, storage } from "../services/appwrite";

export default function PhotoUpload() {
  const { caseId } = useParams();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setError("Please choose a photo first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const uploadedFile = await storage.createFile(
        "child-photos",
        ID.unique(),
        file
      );

      const photoUrl = storage.getFileView(
        "child-photos",
        uploadedFile.$id
      );

      await databases.updateDocument(
        import.meta.env.VITE_APPWRITE_DATABASE_ID,
        import.meta.env.VITE_APPWRITE_CASES_COLLECTION_ID,
        caseId,
        {
          photoId: uploadedFile.$id,
          photoUrl: photoUrl.toString(),
          photoUploaded: true
        }
      );

      setDone(true);
    } catch (err) {
      console.error(err);
      setError(err.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Photo uploaded successfully</h1>
        <p>Thank you. The photo has been attached to the case.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24, maxWidth: 500, margin: "0 auto" }}>
      <h1>Upload Child Photo</h1>
      <p>Case ID: {caseId}</p>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <div style={{ marginTop: 16 }}>
        <button onClick={handleUpload} disabled={loading}>
          {loading ? "Uploading..." : "Upload Photo"}
        </button>
      </div>

      {error && (
        <p style={{ color: "red", marginTop: 12 }}>
          {error}
        </p>
      )}
    </div>
  );
}