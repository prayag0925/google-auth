import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="page-center">
      <div className="dashboard-card">
        <h2>Dashboard</h2>
        <p><strong>Name:</strong> {user?.displayName || "Not set"}</p>
        <p><strong>Email:</strong> {user?.email || "No email"}</p>
      </div>
    </div>
  );
}

export default Dashboard;