import { useEffect } from "react";
import { account } from "../services/appwrite";

export default function TestConnection() {
  useEffect(() => {
    account.get()
      .then((user) => {
        console.log("USER:", user);
      })
      .catch(console.error);
  }, []);

  return <div>Logged In</div>;
}