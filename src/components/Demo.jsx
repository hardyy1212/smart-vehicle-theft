import React, { useState } from "react";

export default function Demo() {
  const [unauthorized, setUnauthorized] = useState(false);

  return (
    <section id="demo" className="py-14">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold">Live Demo (Simulated)</h2>
        <p className="text-gray-600 mt-2">
          Click the button to simulate an unauthorized key attempt.
        </p>
        <div className="mt-6 p-6 rounded-2xl border bg-white flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">Status</div>
            <div className={"text-xl font-semibold " + (unauthorized ? "text-red-600" : "text-green-600")}>
              {unauthorized ? "Unauthorized Attempt Detected" : "All Clear"}
            </div>
          </div>
          <button
            onClick={() => setUnauthorized(u => !u)}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
          >
            {unauthorized ? "Reset" : "Simulate Intrusion"}
          </button>
        </div>
      </div>
    </section>
  );
}