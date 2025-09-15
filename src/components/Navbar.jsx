import React from "react";

export default function Navbar() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-600"></div>
          <span className="font-semibold text-lg">Smart Vehicle Theft</span>
        </a>
        <nav className="hidden sm:flex items-center gap-6 text-sm">
          <a href="#how" className="hover:text-blue-600">How it works</a>
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#demo" className="hover:text-blue-600">Demo</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </nav>
        <a href="/SmartVehicleTheft_Report.pdf" className="text-sm bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700">
          Download Report
        </a>
      </div>
    </header>
  );
}