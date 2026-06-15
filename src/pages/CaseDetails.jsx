import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { databases } from "../services/appwrite";

export default function CaseDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    loadCase();
  }, []);

  const loadCase = async () => {
    const doc = await databases.getDocument(
      import.meta.env.VITE_DATABASE_ID,
      import.meta.env.VITE_COLLECTION_ID,
      id
    );

    setData(doc);
  };




const updateStatus = async (status) => {
  try {
    await databases.updateDocument(
      import.meta.env.VITE_DATABASE_ID,
      import.meta.env.VITE_COLLECTION_ID,
      data.$id,
      {
        status
      }
    );

    await loadCase();

    alert("Status updated");
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
};
  if (!data) return <h2>Loading...</h2>;

  return (
    <div>
        {data.photoUrl && (
  <img
    src={data.photoUrl}
    alt={data.childName}
    width="300"
  />
)}
      <h1>{data.childName}</h1>

      <p>Age: {data.age}</p>

      <p>Status: {data.status}</p>

      <p>Description: {data.description}</p>

      <p>Location: {data.lastSeenLocation}</p>

      <p>Time: {data.lastSeenTime}</p>

      <p>Caller: {data.callerNumber}</p>

      <p>Language: {data.language}</p>

      <pre>{data.callTranscript}</pre>

      {data.uploadLink && (
  <p>
    Upload Link: <a href={data.uploadLink}>{data.uploadLink}</a>
  </p>
)}

      <div>
  <button onClick={() => updateStatus("VERIFYING")}>
    Verify
  </button>

  <button onClick={() => updateStatus("ACTIVE_SEARCH")}>
    Active Search
  </button>

  <button onClick={() => updateStatus("FOUND")}>
    Found
  </button>

  <button onClick={() => updateStatus("CLOSED")}>
    Close
  </button>
</div>

    </div>
  );
}