"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsynchronously() {
  const [assignment, setAssignment] = useState({ title: "" });
  const fetchAssignment = async () => {
    const assignment = await client.fetchAssignment();
    setAssignment(assignment);
  };
  const updateTitle = async () => {
    const updatedAssignment = await client.updateTitle(assignment.title);
    setAssignment(updatedAssignment);
  };
  useEffect(() => {
    fetchAssignment(); }, []);
  return (
    <div>
      <h4>Working with Objects Asynchronously</h4>
      <input value={assignment.title}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
      <button type="button" onClick={updateTitle}>Update Title</button>
      <pre>{JSON.stringify(assignment, null, 2)}</pre>
    </div>
  );
}