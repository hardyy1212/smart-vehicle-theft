import React from "react";

const Step = ({num, title, desc}) => (
  <div className="p-5 rounded-2xl bg-white shadow-sm border">
    <div className="w-10 h-10 rounded-full bg-blue-600 text-white grid place-items-center font-bold">
      {num}
    </div>
    <h3 className="mt-4 font-semibold text-lg">{title}</h3>
    <p className="mt-1 text-gray-600 text-sm">{desc}</p>
  </div>
);

export default function HowItWorks() {
  return (
    <section id="how" className="py-14">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold">How it works</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <Step num="1" title="Sense" desc="RFID/keypad & sensors detect unauthorized attempts." />
          <Step num="2" title="Decide" desc="Microcontroller verifies key against allowed list." />
          <Step num="3" title="Act" desc="Buzzer sounds and ignition relay is cut if invalid." />
        </div>
      </div>
    </section>
  );
}