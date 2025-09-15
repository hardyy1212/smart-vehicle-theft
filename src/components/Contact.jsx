import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-14">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold">Contact</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white shadow-sm border">
            <h3 className="font-semibold">Project</h3>
            <p className="text-gray-600 text-sm mt-2">
              Smart Vehicle Theft Detection System — simple frontend to showcase the idea.
            </p>
            <a href="/SmartVehicleTheft_Report.pdf" className="inline-block mt-4 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700">
              Download Report
            </a>
          </div>
          
        </div>
      </div>
    </section>
  );
}