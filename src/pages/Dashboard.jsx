import { useEffect, useState } from "react";
import { databases} from "../services/appwrite";
import { Link } from "react-router-dom";
import client from "../services/appwrite";

export default function Dashboard() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCases = async () => {
    try {
      const response = await databases.listDocuments(
        import.meta.env.VITE_DATABASE_ID,
        import.meta.env.VITE_COLLECTION_ID
      );

      setCases(response.documents);
    } catch (err) {
      console.error("Failed to fetch cases:", err);
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  fetchCases();

  const unsubscribe = client.subscribe(
    `databases.${import.meta.env.VITE_DATABASE_ID}.collections.${import.meta.env.VITE_CASES_COLLECTION_ID}.documents`,
    (response) => {
      console.log("Realtime:", response);
      fetchCases();
    }
  );

  return () => {
    if (typeof unsubscribe === "function") {
      unsubscribe();
    }
  };

  
}, []);

  if (loading) {
    return <h2>Loading cases...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>WELA Dashboard</h1>

      <p>Total Cases: {cases.length}</p>

      {cases.map((item) => (
        
       <Link
        to={`/case/${item.$id}`}
  style={{
    textDecoration: "none",
    color: "inherit"
  }}
       >
        <div
          key={item.$id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}
        >
          <h3>{item.childName}</h3>

          <p>Age: {item.age}</p>

          <p>Status: {item.status}</p>

          <p>Location: {item.lastSeenLocation}</p>

          <p>Time: {item.lastSeenTime}</p>
        </div>
       </Link>

      ))}
    </div>
  );
}