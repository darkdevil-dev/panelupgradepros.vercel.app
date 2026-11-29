export function getWhoWeArePool(city, state, brand) {
  const location = city ? city.name : state.name;
  const countyText = city && city.county ? `${city.county} County` : `${state.name}`;
  const zipLabel = city && city.zip ? `ZIP ${city.zip}` : state.abbr;

  if (city) {
    return [
      `<p>Homeowners and property investors across <strong>${location}, ${state.abbr}</strong> rely on <strong>${brand}</strong> to connect with state-licensed electrical contractors for high-capacity electrical panel upgrades. From 100-amp to 200-amp service heavy-ups to 400-amp dual-panel installations in ${countyText}, participating electricians handle NEC load calculations, grounding upgrades, and full municipal permit inspections.</p>`,

      `<p>Whether an insurer flagged an obsolete Federal Pacific (FPE) Stab-Lok or Zinsco panel in <strong>${location}, ${state.abbr}</strong>, or your family is adding an EV charger and heat pump, <strong>${brand}</strong> routes requests to insured electricians serving ${zipLabel} who install UL-listed Square D, Eaton, Siemens, and GE load centers.</p>`,

      `<p><strong>${brand}</strong> connects residents in <strong>${location}, ${state.abbr}</strong> with specialists experienced in complete service-entrance modernization—including 200A copper-bus panels, exterior meter sockets, rigid weatherhead masts, and NEC-mandated whole-home surge protection across ${countyText}.</p>`,

      `<p>Older properties around <strong>${location}, ${state.abbr}</strong> often operate on crowded 60A fuse boxes or 100A Challenger/Pushmatic panels with zero open slots. Through <strong>${brand}</strong>, property owners in ${zipLabel} reach licensed pros equipped to expand circuit capacity cleanly without double-tapped inspection defects.</p>`,

      `<p>Planning a kitchen remodel, ADU, or detached garage workshop in <strong>${location}, ${state.abbr}</strong>? <strong>${brand}</strong> pairs ${countyText} homeowners with electrical contractors skilled in 200A main panel upgrades, 60A–125A subpanels, and dedicated 240V feeder installations.</p>`,

      `<p>Flickering lights when central air starts, warm breaker boxes, and rusted meter cans signal that an aging electrical service in <strong>${location}, ${state.abbr}</strong> needs upgrading. Local contractors reached via <strong>${brand}</strong> inspect service entrance cables, neutral bars, and grounding electrodes before recommending the right amperage tier.</p>`,

      `<p>Both single-family residences and commercial buildings in <strong>${location}, ${state.abbr}</strong> count on dependable distribution capacity. Electricians in the <strong>${brand}</strong> network around ${zipLabel} handle residential 200A/400A heavy-ups as well as commercial 3-phase panelboards and disconnects.</p>`,

      `<p>Solar and electric-vehicle upgrades in <strong>${location}, ${state.abbr}</strong> often require upgrading a 100A panel to a 200A or 225A solar-ready bus bar. <strong>${brand}</strong> helps ${countyText} homeowners connect with contractors familiar with NEC 120% backfeed rules and smart load-management panels.</p>`,

      `<p>Home buyers and sellers across <strong>${location}, ${state.abbr}</strong> regularly face urgent inspection deadlines over double-tapped breakers, split-bus panels, or recalled FPE equipment. Local pros accessed through <strong>${brand}</strong> manage fast permit coordination and same-day cutovers around ${zipLabel}.</p>`,

      `<p>Upgrading an electrical panel in <strong>${location}, ${state.abbr}</strong> requires coordinating permits, utility disconnects, grounding bonds, and code compliance. <strong>${brand}</strong> offers 24/7 dispatch support across ${state.name} so homeowners can quickly connect with qualified local panel specialists.</p>`
    ];
  }

  return [
    `<p>Welcome to <strong>${brand}</strong>, a nationwide US referral platform connecting homeowners, real estate buyers, and commercial property managers across <strong>${location}</strong> with state-licensed electricians specializing in electrical panel upgrades and heavy-up service replacements.</p>
    <p>Older 60A fuse boxes and 100A service panels were built decades before central heat pumps, induction ranges, home offices, and Level 2 EV chargers became standard. Participating electricians in ${location} perform accurate NEC Article 220 load calculations to size 200-amp or 400-amp upgrades cleanly.</p>
    <h3>Complete Service Entrance &amp; Code Modernization</h3>
    <p>A proper panel upgrade goes beyond swapping a metal box. Licensed contractors coordinate utility disconnect scheduling, upgrade meter bases and service masts when required, install dual copper grounding electrodes with water-pipe bonding, add Type 1/Type 2 whole-home surge protection, and satisfy local ${location} municipal inspections.</p>`,

    `<p>Across <strong>${location}</strong>, homeowners insurance carriers increasingly require replacing recalled or legacy panels—especially Federal Pacific (FPE) Stab-Lok, Zinsco / GTE Sylvania, Challenger, and Pushmatic load centers—before issuing or renewing policies.</p>
    <p><strong>${brand}</strong> connects ${location} property owners with licensed electrical contractors experienced in seamless single-day panel conversions using UL-listed copper-bus panels from Square D (QO &amp; Homeline), Eaton (CH &amp; BR), Siemens, GE, and Leviton.</p>
    <h3>EV, Solar &amp; Subpanel Expansion</h3>
    <p>Whether you need a 225A bus solar-ready main panel, a 400A Class 320 dual-200A heavy-up, or a detached garage/ADU subpanel with isolated grounds and neutrals, local pros deliver clean workmanship built for decades of reliable power.</p>`,

    `<p>From clearing double-tapped inspection defects before closing to replacing storm-damaged meter bases and weatherheads, <strong>${brand}</strong> provides 24/7 dispatch access to qualified panel upgrade contractors throughout <strong>${location}</strong>.</p>
    <p>Before beginning work in ${location}, your independent electrician inspects the existing service lateral, overhead mast, grounding system, and branch conductors, then outlines clear upgrade options and permit requirements.</p>`,

    `<p>Commercial facilities, restaurants, and retail spaces across <strong>${location}</strong> also rely on scalable electrical capacity. Contractors in our network execute 208V/480V 3-phase panelboard upgrades, commercial disconnect replacements, and balanced load distribution with minimal operational downtime.</p>`
  ];
}
