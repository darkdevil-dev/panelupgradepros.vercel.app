export function getWhyChoosePool(city, state, brand) {
  const location = city ? `${city.name}, ${state.abbr}` : state.name;
  const countyNote = city && city.county ? ` in ${city.county} County` : '';

  return [
    `<p>An electrical panel upgrade in <strong>${location}</strong> modifies the heart of your property's power distribution—requiring strict adherence to the National Electrical Code (NEC) and utility specifications. <strong>${brand}</strong> connects you with state-licensed contractors${countyNote} experienced in 100A-to-200A conversions, 400A heavy-ups, and permitted service replacements.</p>
    <p>Participating electricians install UL-listed copper-bus load centers from trusted brands like Square D, Eaton, Siemens, and GE, verify conductor ampacity, and perform complete post-upgrade voltage and polarity testing.</p>`,

    `<p>Homeowners insurance underwriting and pre-sale home inspections in <strong>${location}</strong> routinely flag obsolete Federal Pacific (FPE), Zinsco, Challenger, Pushmatic, and 60A screw-in fuse boxes. Electricians reached via <strong>${brand}</strong> manage municipal permitting, utility disconnect coordination, and clean circuit labeling so inspections pass cleanly on the first visit.</p>
    <p>Every project begins with an on-site load center and service-entrance evaluation so your quote matches your property's actual amperage and grounding requirements.</p>`,

    `<p>Upgrading your panel in <strong>${location}</strong> is also an investment in future-ready power. Whether you plan to add a Level 2 EV charger, heat pump HVAC system, induction cooktop, ADU subpanel, or solar inverter, contractors connected through <strong>${brand}</strong> calculate NEC Article 220 demand loads accurately so your new panel offers generous headroom.</p>
    <p>Required AFCI/GFCI branch protection and Type 1/Type 2 whole-home surge arrestors are integrated neatly inside the new enclosure.</p>`,

    `<p>Storm-bent weatherheads, rusted meter sockets, and corroded aluminum service lugs pose serious fire and outage risks in <strong>${location}</strong>. <strong>${brand}</strong> provides 24/7 dispatch coordination across ${state.name} to connect property owners with insured electricians ready to restore safe, weather-tight service entrances.</p>
    <p>Contractors maintain clean job sites, protect surrounding walls and floors, and test every branch circuit before turning power back on.</p>`,

    `<p>From double-tapped breaker remediation and 100A garage subpanels to full 400A residential estates and commercial 3-phase switchgear in <strong>${location}</strong>, <strong>${brand}</strong> simplifies finding a qualified panel upgrade specialist${countyNote}.</p>
    <p>Verify licensing, review your scope of work directly with the local electrical contractor, and upgrade your home's electrical foundation with confidence.</p>`
  ];
}
