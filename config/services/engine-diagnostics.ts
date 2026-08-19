import type { Service } from "./types";

/** Transcribed verbatim from SERVICE_PAGE_CONTENT.md, section 4. Provisional, pending owner review. */
export const engineDiagnostics: Service = {
  slug: "engine-diagnostics",
  title: "Engine Diagnostics",
  brands: ["MerCruiser", "Volvo Penta", "Yanmar"],
  cardSummary:
    "Hard starting, rough running, overheating, or an alarm with no obvious cause.",
  metaTitle:
    "Marine Engine Diagnostics Chicago | MerCruiser, Volvo Penta, Yanmar",
  metaDescription:
    "Mobile marine engine diagnostics across Chicago and Chicagoland. Hard starting, rough running, overheating, and alarm faults on MerCruiser, Volvo Penta, and Yanmar.",
  intro: [
    {
      text: "Hard starting, rough running, overheating, or an alarm with no obvious cause. Marine engines rarely fail without warning, but the warning is often a symptom that points in several directions at once.",
    },
    {
      text: "Precision Marine diagnoses MerCruiser, Volvo Penta, and Yanmar systems across Chicago and the greater Chicagoland area, working through symptoms to an actual cause rather than replacing parts until something changes.",
    },
  ],
  sections: [
    {
      heading: "Common engine problems",
      body: [
        {
          lead: "Overheating.",
          text: "On a raw-water-cooled marine engine, overheating usually starts at the water intake and works inward. A failed impeller, a blocked strainer, a fouled heat exchanger, or a failed thermostat.",
        },
        {
          lead: "Hard starting.",
          text: "Fuel delivery, a weak starting circuit, low compression, or air in the fuel system on a diesel.",
        },
        {
          lead: "Rough running or misfire.",
          text: "Fuel quality and filtration, ignition components on a gas engine, injector problems on a diesel, or an air leak in the intake.",
        },
        {
          lead: "Alarms with no obvious cause.",
          text: "Marine engines monitor temperature, oil pressure, and other conditions, and an alarm is the engine protecting itself. The fault behind it may be a genuine problem or a failed sender.",
        },
        {
          lead: "Loss of power under load.",
          text: "Fuel starvation, a fouled exhaust elbow on a gas engine, transmission problems, or something as simple as a fouled running gear.",
        },
        {
          lead: "Water in places it should not be.",
          text: "A failed exhaust riser, a leaking heat exchanger, or a failed seal, all of which get worse quickly if ignored.",
        },
      ],
    },
    {
      heading: "What service covers",
      body: [
        {
          text: "Diagnostic work on MerCruiser, Volvo Penta, and Yanmar systems. Cooling system diagnosis including impellers, strainers, heat exchangers, and thermostats. Fuel system diagnosis including filtration, delivery, and air intrusion. Starting and charging circuits. Alarm and sender fault tracing. Exhaust and riser inspection. Many repairs are handled directly, and when a job calls for someone else, you will hear that plainly rather than after the fact.",
        },
      ],
    },
    {
      heading: "Why marine engines are different",
      body: [
        {
          text: "A marine engine works harder than a car engine and lives in a worse environment. It runs under sustained load rather than cruising at a fraction of its output, and most are cooled by the water they float in, which means the cooling system is exposed to whatever is in the lake.",
        },
        {
          text: "Raw water cooling is the single biggest difference. Impellers are wear items. Strainers block. Heat exchangers foul. Exhaust risers corrode from the inside where nobody can see them. Most overheating problems trace back to that circuit, and most of them are preventable.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Why is my marine engine overheating?",
      answer:
        "Most often the raw water circuit. A failed impeller, a blocked intake or strainer, a fouled heat exchanger, or a failed thermostat. It is worth diagnosing quickly because sustained overheating causes real damage.",
    },
    {
      question: "How often should a raw water impeller be replaced?",
      answer:
        "It is a wear item and should be inspected regularly. An impeller that fails sends its own debris downstream into the cooling system, which turns a small job into a larger one.",
    },
    {
      question:
        "My engine alarm went off but everything seems fine. Should I worry?",
      answer:
        "Yes, at least enough to have it looked at. An alarm is either a real condition or a failed sender, and only one of those is safe to ignore.",
    },
    {
      question: "Do you work on both gas and diesel marine engines?",
      answer:
        "Precision Marine works on MerCruiser, Volvo Penta, and Yanmar systems. Call and describe the engine and the symptom.",
    },
    {
      question: "Can you diagnose at the slip?",
      answer:
        "Yes. Precision Marine is a mobile service across Chicago and Chicagoland.",
    },
  ],
};
