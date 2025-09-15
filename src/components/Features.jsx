import React from "react";

const Card = ({title, desc}) => (
  <div className="p-6 rounded-2xl bg-white shadow-sm border hover:shadow-md transition">
    <h3 className="font-semibold text-lg">{title}</h3>
    <p className="mt-2 text-gray-600 text-sm">{desc}</p>
  </div>
);

export default function Features() {
  return (
    <section id="features" className="py-14 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold">Features</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card title="Real-time Alerts" desc="Instant buzzer & dashboard notification on intrusion." />
          <Card title="Ignition Lock" desc="Cuts engine relay on unauthorized attempts." />
          <Card title="Tamper Resistant" desc="Debounce & retry logic to avoid false triggers." />
          <Card title="Simple Setup" desc="Works with common MCUs like Arduino/ESP32." />
          <Card title="Low Power" desc="Sleeps when idle; wakes on sensor interrupt." />
          <Card title="Open Dashboard" desc="Integrate with your own cloud or app." />
        </div>
      </div>
    </section>
  );
}