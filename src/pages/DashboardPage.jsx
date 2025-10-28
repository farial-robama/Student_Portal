import { useEffect, useState } from "react";
import { getAuthUser, getAllUsers, getAllPrograms } from "../API/Api";
import Header from "../components/Header";
import StudentInfo from "../components/StudentInfo";
import ProgramsList from "../components/ProgramsList";
import AllUsersTable from "../components/AllUsersTable";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [programs, setPrograms] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (token) setUser(await getAuthUser(token));
        setPrograms(await getAllPrograms());
        setAllUsers(await getAllUsers());
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setUser(null);
        setPrograms([]);
        setAllUsers([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  if (loading)
    return <p className="text-center mt-20 text-xl">Loading dashboard...</p>;
  if (!user)
    return (
      <p className="text-center mt-20 text-red-500">
        Failed to load user. Please login again.
      </p>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <Header onLogout={logout} />
        <StudentInfo user={user} />
        <ProgramsList programs={programs} />
        <AllUsersTable users={allUsers} />
      </div>
    </div>
  );
}
