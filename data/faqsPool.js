export function getFaqsPool(city, state, brand, phone) {
  const cityName = city ? city.name : state.name;
  const stateName = state.name;
  const location = city ? `${city.name}, ${state.abbr}` : state.name;

  return [
    {
      q: `Where can I find a licensed 24 hour electrical panel upgrade service near me in ${location}?`,
      a: `You can call ${phone} any time, day or night, to connect with a licensed local electrical contractor serving ${location}. Dispatchers match residential and commercial property owners with pros handling 200A/400A heavy-ups, emergency panel swaps, and urgent code replacements.`,
    },
    {
      q: `Do contractors provide 24/7 emergency electrical panel replacement in ${location}?`,
      a: `Yes. If your main breaker will not reset, sparks occur, or an outdated panel feels hot or smells burnt, 24/7 emergency electricians serving ${location} prioritize immediate panel disconnects, hazardous FPE/Zinsco removals, and safe power restoration.`,
    },
    {
      q: `Are residential & commercial electrical panel services available in ${cityName}, ${state.abbr}?`,
      a: `Yes. Participating contractors across ${cityName} ${state.abbr} handle both residential 100A-to-200A / 400A panel upgrades and commercial 24/7 3-phase panelboard, disconnect, and switchgear upgrades.`,
    },
    {
      q: `How do I contact an electrical panel upgrade company in ${location} for an on-site quote?`,
      a: `Call ${brand} at ${phone} or submit your city and panel details on our Request Quote page. A vetted electrical contractor serving ${location} inspects your service entrance, grounding, and load demand before providing a written project quote.`,
    },
    {
      q: `How do I know if my home in ${cityName} needs a 100A to 200A electrical panel upgrade?`,
      a: `Common signs include breakers tripping when AC and appliances run together, flickering or dimming lights, a panel completely out of breaker slots, double-tapped wires, warm panel covers, or plans to add an EV charger, heat pump, or kitchen remodel in ${location}. Call ${phone} to connect with a licensed electrician for a load evaluation.`,
    },
    {
      q: `How long does a 200-amp electrical panel upgrade take in ${location}?`,
      a: `Most residential 100A-to-200A panel replacements take one full day (roughly 6 to 10 hours) once permits and utility disconnect scheduling are arranged. Power is typically turned back on the same evening after municipal inspection or utility sign-off.`,
    },
    {
      q: `Do contractors replace Federal Pacific (FPE) Stab-Lok and Zinsco panels in ${cityName}?`,
      a: `Yes. Federal Pacific Stab-Lok, Zinsco, GTE Sylvania, and Challenger panels are frequently flagged during home inspections and insurance renewals. Participating licensed electricians across ${location} specialize in complete code-compliant panel replacements.`,
    },
    {
      q: `What is included in a full electrical panel upgrade in ${stateName}?`,
      a: `A typical heavy-up includes removing the old panel, installing a new UL-listed 200A or 400A load center with new breakers (including required AFCI/GFCI protection), upgrading grounding rods and water-pipe bonding, checking or replacing the meter base and service entrance cable if needed, labeling every circuit, and coordinating ${stateName} permits/inspections.`,
    },
    {
      q: `Are electricians connected through ${brand} licensed and insured in ${stateName}?`,
      a: `${brand} connects homeowners and businesses with independent local electrical contractors who maintain required ${stateName} electrical licensing and liability insurance. Customers should always verify contractor credentials and permit scope before authorizing work.`,
    },
    {
      q: `When is a 400-amp heavy-up better than a 200-amp panel upgrade?`,
      a: `A 400-amp (usually configured as dual 200-amp panels with a Class 320 meter base) is ideal for larger residences over 3,500 sq ft, properties with an ADU or detached workshop, dual central heat pumps, pool heaters, or two Level 2 EV chargers running simultaneously in ${location}.`,
    },
    {
      q: `Can an old 60-amp screw-in fuse box be converted to circuit breakers in ${cityName}?`,
      a: `Yes. Replacing an outdated 60A fuse box with a modern 150A or 200A breaker panel eliminates blown fuses, adds ground-fault and arc-fault safety protection, and makes properties in ${location} much easier to insure or sell.`,
    },
    {
      q: `Does a panel upgrade require utility shutoff and city permits in ${location}?`,
      a: `Yes. Because a main service upgrade modifies the service entrance conductors, meter socket, or amperage rating, local building permits and temporary utility disconnection/reconnection are standard requirements. Licensed electricians handle permit filing and utility coordination.`,
    },
    {
      q: `Should I install a subpanel or upgrade my main electrical panel?`,
      a: `If your main service already has 200 amps of capacity and just lacks open breaker spaces, adding a 60A–125A subpanel is often ideal for a garage, basement, or workshop. However, if you only have 100-amp service or an obsolete panel brand, a full main panel upgrade in ${location} is recommended.`,
    },
    {
      q: `What causes a meter base or weatherhead service mast to need replacement during an upgrade?`,
      a: `Upgrading from 100A to 200A requires heavier gauge service conductors (typically 2/0 copper or 4/0 aluminum) and a 200A-rated meter socket. Rusted enclosures, loose meter jaws, or storm-damaged weatherhead flashing are replaced at the same time for safety.`,
    },
    {
      q: `Are EV-ready and solar-ready panels available for ${cityName} homes?`,
      a: `Yes. Electricians in our ${location} network install 200A panels with 225A-rated copper bus bars (allowing larger solar backfeed breakers under the NEC 120% rule), dedicated 50A–60A EV charger circuits, and smart load-management panels when needed.`,
    },
    {
      q: `How do panel upgrades fix double-tapped breakers flagged on home inspections?`,
      a: `Double-tapped breakers—two hot wires jammed under one terminal—are a top home-sale inspection defect. An electrician can correct them cleanly by expanding breaker space via a new 40-space panel or installing a subpanel and properly rated terminals.`,
    },
    {
      q: `Is whole-home surge protection required with new panel upgrades?`,
      a: `Under recent editions of the National Electrical Code (NEC 230.67), Type 1 or Type 2 surge protective devices (SPDs) are required on all new and replaced dwelling unit service panels—protecting HVAC boards, appliances, and electronics across ${location}.`,
    },
    {
      q: `Which electrical panel brands do local contractors install?`,
      a: `Contractors commonly install UL-listed copper-bus and plug-on neutral panels from Square D (QO and Homeline), Eaton (CH and BR), Siemens, GE PowerMark Gold, Leviton, and smart load centers depending on local supply and customer preference.`,
    },
    {
      q: `Can businesses in ${cityName} upgrade commercial 3-phase electrical panels?`,
      a: `Yes. Commercial electrical contractors reached through ${brand} handle 208V and 480V 3-phase panelboard upgrades, main distribution switchgear, commercial kitchen capacity expansions, and tenant build-outs in ${location}.`,
    },
    {
      q: `What factors influence electrical panel upgrade cost in ${cityName}?`,
      a: `Total project cost depends on target amperage (200A vs. 400A), whether the meter base, service mast, or underground lateral needs replacement, indoor vs. outdoor NEC exterior disconnect rules, AFCI/GFCI breaker counts, and local ${location} permit fees. Participating pros inspect your setup on-site before quoting.`,
    }
  ];
}
