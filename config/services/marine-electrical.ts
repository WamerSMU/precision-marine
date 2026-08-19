import type { Service } from "./types";

/** Transcribed verbatim from SERVICE_PAGE_CONTENT.md, section 3. Provisional, pending owner review. */
export const marineElectrical: Service = {
  slug: "marine-electrical",
  title: "Marine Electrical",
  brands: [],
  cardSummary:
    "Batteries and charging, lighting, switches and breakers, and bilge pumps.",
  metaTitle: "Marine Electrical Repair Chicago | Precision Marine",
  metaDescription:
    "Mobile marine electrical service across Chicago and Chicagoland. Batteries and charging, lighting, switches and breakers, corroded connections, and bilge pumps.",
  intro: [
    {
      text: "Most boat electrical problems are connection problems. Corroded terminals, chafed wiring, failed grounds, and tired batteries account for the majority of what stops working on a boat, and they rarely announce themselves before something quits.",
    },
    {
      text: "Precision Marine handles marine electrical troubleshooting and repair across Chicago and the greater Chicagoland area, mobile and dockside.",
    },
  ],
  sections: [
    {
      heading: "Common marine electrical problems",
      body: [
        {
          lead: "Something works intermittently.",
          text: "Almost always a connection. A corroded terminal, a loose ground, or chafed insulation making and breaking contact with movement.",
        },
        {
          lead: "Batteries will not hold a charge.",
          text: "Age, a failed charger or converter, a bad isolator, or a parasitic draw pulling the bank down while the boat sits.",
        },
        {
          lead: "Lights and accessories are dead.",
          text: "A blown fuse, a tripped breaker, a failed switch, or a break upstream in the circuit.",
        },
        {
          lead: "The bilge pump will not run, or runs constantly.",
          text: "A failed float switch, a seized or burned pump, a corroded connection, or a blocked or leaking discharge line letting water return to the bilge.",
        },
        {
          lead: "Corrosion at the panel or connections.",
          text: "Salt and damp attack every termination on a boat, and the resulting resistance shows up as dim lights, slow motors, and equipment that quits under load.",
        },
      ],
    },
    {
      heading: "What service covers",
      body: [
        {
          text: "Battery and charging system diagnosis, service, and replacement, including chargers, isolators, and battery switches. Navigation, anchor, and cabin lighting. Switches, fuses, breakers, and panel work. Accessory and instrument circuits. Corroded connection repair and re-termination. Wiring faults, chafe, and grounding problems. Bilge pump testing, replacement, and float switch faults, along with discharge line blockage and leaks.",
        },
      ],
    },
    {
      heading: "Why marine electrical systems fail",
      body: [
        {
          text: "A boat is a hostile place for wiring. It vibrates, it moves, it is damp, and in salt air every dissimilar-metal junction is a corrosion site. A connection that would last decades in a house is a wear item on a boat.",
        },
        {
          text: "That is why chasing a symptom by replacing the component that stopped working is so often the wrong move. The light that failed is rarely the problem. The connection feeding it usually is.",
        },
        {
          text: "Bilge pumps deserve particular attention because they fail silently. A pump that has quit gives no indication until water is where it should not be, and float switches are among the most common failures on any boat.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Why does my bilge pump run constantly?",
      answer:
        "Either water is genuinely coming in, or the float switch has failed closed, or the discharge line is blocked or leaking back into the bilge so the pump keeps re-pumping the same water.",
    },
    {
      question: "How often should bilge pumps be tested?",
      answer:
        "Regularly, and before any trip. A bilge pump gives no warning that it has failed until it is needed.",
    },
    {
      question:
        "My electronics work sometimes and not other times. What causes that?",
      answer:
        "Intermittent faults are almost always connection faults. Corroded terminals, loose grounds, or chafed wiring making and breaking contact.",
    },
    {
      question: "Why do my batteries keep going flat while the boat is docked?",
      answer:
        "Usually a parasitic draw, a failed charger or isolator, or batteries at the end of their service life.",
    },
    {
      question: "Do you do full rewires or shore power installation?",
      answer:
        "Scope varies by job. Call and describe what you need and you will get a straight answer about whether it is something Precision Marine handles directly.",
    },
  ],
};
