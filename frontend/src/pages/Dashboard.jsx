import { useEffect, useState } from "react";
import { fetchBugs, createBug, deleteBug } from "@/api/bugs";
import BugGrid from "@/components/BugGrid";
import BugForm from "@/components/BugForm";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [bugs, setBugs] = useState([]);

  const loadBugs = async () => {
    const res = await fetchBugs();
    setBugs(res.data);
  };

  useEffect(() => {
    loadBugs();
  }, []);

  const handleCreate = async (data) => {
    await createBug(data);
    loadBugs();
  };

  const handleDelete = async (id) => {
    await deleteBug(id);
    loadBugs();
  };

  return (
    <main>
      <div className="mx-auto max-w-5xl px-6 py-6 flex justify-between items-center">
        <h1 className="text-xl font-semibold">BugDrop Dashboard</h1>
        <Button variant="outline" onClick={logout}>Logout</Button>
      </div>

      <div className="mx-auto max-w-5xl px-6">
        <BugForm onCreate={handleCreate} />
      </div>

      <BugGrid
        bugs={bugs}
        currentUserId={user.id}
        onDelete={handleDelete}
      />
    </main>
  );
}
