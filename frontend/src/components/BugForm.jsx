import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function BugForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("LOW");

  const submitHandler = async (e) => {
    e.preventDefault();
    await onCreate({ title, description, severity });
    setTitle("");
    setDescription("");
    setSeverity("LOW");
  };

  return (
    <form onSubmit={submitHandler} className="mb-12 space-y-4">
      <h2 className="text-lg font-semibold">Report a Bug</h2>

      <div>
        <Label>Title</Label>
        <Input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>

      <div>
        <Label>Description</Label>
        <Input value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div>
        <Label>Severity</Label>
        <select
          className="w-full rounded border p-2"
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
        >
          <option>LOW</option>
          <option>MEDIUM</option>
          <option>HIGH</option>
          <option>CRITICAL</option>
        </select>
      </div>

      <Button type="submit">Create Bug</Button>
    </form>
  );
}
