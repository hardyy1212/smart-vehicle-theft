import React from "react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
          Smart Vehicle Theft Detection System
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Simple, reliable protection for your vehicle. Detects unauthorized access,
          sounds an alert, and prevents ignition automatically.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <a href="#demo" className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700">
            View Demo
          </a>
          <a href="#features" className="px-5 py-3 rounded-xl border hover:bg-white/50">
            See Features
          </a>
        </div>
      </div>
    </section>
  );
}