"use client";
import { useState } from "react";
import * as client from "./client";
export default function Connection() {
  const [status, setStatus] = useState<any>(null);
  const readStatus = async () => {
    setStatus(await client.fetchStatus());
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This
        demo checks the server&apos;s database connection status.
      </p>
      <button type="button" id="wd-lab6-status" onClick={readStatus} className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">
        Read connection status
      </button>
      <pre id="wd-lab6-status-output" className="mt-2 overflow-x-auto text-sm">
        {status ? JSON.stringify(status, null, 2) : "Click to read the connection status."}
      </pre>
      <hr />
    </div>
  );
}
