export const ampacityTiers = [
  {
    tier: '60A – 100A Legacy Service',
    status: 'Upgrade Recommended',
    loads: 'Basic lighting, gas furnace blower, standard fridge & small wall outlets',
    warning: 'Struggles with central AC, electric dryers, EV chargers, or induction ranges; often flagged by insurers.'
  },
  {
    tier: '200A Modern Panel Upgrade',
    status: 'Residential Standard',
    loads: 'Central AC or heat pump, electric dryer/range, home office, 40A–60A EV charger & kitchen circuits',
    warning: 'Best fit for most US single-family homes, renovations, solar tie-ins, and 40–42 circuit capacity.'
  },
  {
    tier: '400A (Dual 200A) Heavy-Up',
    status: 'High-Demand Estates',
    loads: 'Large homes (3,500+ sq ft), dual HVAC zones, pool/spa equipment, ADUs, shop tools & dual EV chargers',
    warning: 'Provides Class 320 meter base and twin 200A disconnects for maximum headroom.'
  }
];

export const obsoletePanels = [
  {
    brand: 'Federal Pacific (FPE) Stab-Lok',
    risk: 'High failure-to-trip rates documented during short circuits and overloads; frequently uninsurable.',
    solution: 'Full replacement with a UL-listed 200A copper-bus panel and NEC grounding upgrade.'
  },
  {
    brand: 'Zinsco / GTE Sylvania',
    risk: 'Aluminum bus bars oxidize and breakers can melt onto the bus, preventing trip action.',
    solution: 'Complete panel swap, meter inspection, and proper torque termination.'
  },
  {
    brand: 'Challenger & Pushmatic',
    risk: 'Discontinued mechanisms, scarce replacement breakers, and internal overheating risks.',
    solution: 'Upgrade to a modern 40-space panel with accessible AFCI/GFCI breaker protection.'
  },
  {
    brand: '60A Glass Fuse Boxes',
    risk: 'Severely undersized for modern appliances; risk of oversized fuses bypassing wire limits.',
    solution: 'Fuse-to-breaker conversion with dedicated 240V appliance circuits and grounding.'
  }
];

export const upgradeIndicators = [
  {
    symptom: 'Lights Dim When AC or Dryer Starts',
    cause: 'Service amperage bottleneck or failing main breaker/neutral connection',
    action: 'Perform NEC load calculation and evaluate 200A service upgrade',
  },
  {
    symptom: 'Full Panel With Double-Tapped Breakers',
    cause: 'No open slots left, forcing two conductors onto single-rated terminals',
    action: 'Expand capacity via a 200A panel upgrade or dedicated subpanel',
  },
  {
    symptom: 'Insurance Rejection Over Legacy Panel',
    cause: 'FPE Stab-Lok, Zinsco, Challenger, or 60A fuse box flagged in underwriting',
    action: 'Schedule permitted panel replacement with inspection sign-off',
  },
  {
    symptom: 'Adding EV Charger, Heat Pump, or ADU',
    cause: 'New 40A–100A continuous loads exceed existing 100A service rating',
    action: 'Upgrade main load center or install 225A solar/EV-ready service',
  },
  {
    symptom: 'Rust, Moisture, or Corroded Meter Mast',
    cause: 'Aged exterior weatherhead seal letting water track into main lugs',
    action: 'Replace meter base, service riser conduit, and exterior disconnect',
  },
  {
    symptom: 'Warm Panel Cover or Crackling Sound',
    cause: 'Heat-damaged bus bar stabs or deteriorating main disconnect lugs',
    action: 'Request immediate load-center inspection and replacement',
  }
];

export const panelBrands = [
  { name: 'Square D QO & Homeline', note: 'Copper-bus QO & Homeline plug-on neutral 200A panels' },
  { name: 'Eaton BR & CH', note: 'Heavy-duty CH copper bus & BR 200A–400A load centers' },
  { name: 'Siemens & Murray', note: 'Solar-ready 200A/225A panels & copper bus upgrades' },
  { name: 'GE PowerMark Gold', note: '200A residential main breaker load centers' },
  { name: 'Leviton Load Centers', note: 'Modern smart breaker panels with circuit-level monitoring' },
  { name: 'Span & Smart Panels', note: 'Load-managed EV/solar/battery smart panels' }
];

export const regionalUpgradeProfiles = {
  northeast: {
    states: ['ME', 'NH', 'VT', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA'],
    title: 'Historic 60A/100A Panels, Fuse Boxes & Winter Heavy-Ups',
    summary: (loc) => `Older housing stock across ${loc} frequently relies on 60A fuse boxes, 100A split-bus panels, or recalled FPE/Zinsco gear. Upgrading to a 200A copper-bus service with exterior disconnect and storm-sealed weatherheads supports cold-climate heat pumps, sump pumps, and insurance underwriting.`
  },
  midwest: {
    states: ['OH', 'MI', 'IN', 'IL', 'WI', 'MN', 'IA', 'MO', 'ND', 'SD', 'NE', 'KS'],
    title: 'Basement Load Centers, Sump Circuits & 200A Conversions',
    summary: (loc) => `Homes throughout ${loc} often combine older 100A basement panels with high-draw furnace blowers, backup sump systems, and garage workshops. A modern 200A panel upgrade with Type 2 surge protection and isolated grounding keeps winter and storm-season loads dependable.`
  },
  gulf: {
    states: ['FL', 'LA', 'MS', 'AL', 'GA', 'SC'],
    title: 'Coastal Corrosion, Lightning Surges & Insurance Panel Rules',
    summary: (loc) => `In ${loc}, strict homeowners insurance inspections (4-point inspections) regularly require replacing FPE, Zinsco, or Challenger panels, while coastal humidity and lightning surges degrade exterior meter bases. Weather-tight 200A upgrades with dual ground rods and surge arrestors keep coverage intact.`
  },
  southwest: {
    states: ['TX', 'AZ', 'NV', 'NM', 'OK'],
    title: 'High-Tonnage AC Loads, Pool Equipment & 200A–400A Heavy-Ups',
    summary: (loc) => `Extreme summer heat in ${loc} forces central AC condensers, pool pumps, and garage-mounted panels to handle sustained peak amperage. Upgrading to a 200A or 400A service with heavy-duty copper bus bars prevents heat-soaked bus pitting and supports EV charging.`
  },
  west: {
    states: ['CA', 'OR', 'WA', 'HI', 'AK'],
    title: 'EV/Solar-Ready 200A/225A Panels & Electrification Upgrades',
    summary: (loc) => `Across ${loc}, homeowners transitioning to EV Level 2 chargers, solar + battery storage, induction ranges, and heat pumps often max out legacy 100A panels. Solar-ready 200A/225A load centers and NEC load-management upgrades pass strict local permit reviews cleanly.`
  },
  midatlantic: {
    states: ['DE', 'MD', 'DC', 'VA', 'WV', 'NC', 'KY', 'TN', 'AR'],
    title: 'Heavy-Up Service Upgrades & Heat Pump Panel Capacity',
    summary: (loc) => `Suburban and historic properties across ${loc} frequently need 100A-to-200A heavy-ups to accommodate dual-fuel or all-electric heat pumps, basement finishes, and Level 2 EV circuits alongside legacy Challenger or FPE replacements.`
  },
  mountain: {
    states: ['CO', 'UT', 'ID', 'MT', 'WY'],
    title: 'All-Electric Heat, Detached Garages & 200A–400A Services',
    summary: (loc) => `Growing properties across ${loc} commonly pair main 200A/400A panel upgrades with detached shop subpanels, snow-melt systems, and electric heating loads, requiring NEC grounding electrodes and cold-weather meter mast sealing.`
  }
};

export function getRegionalUpgradeProfile(stateAbbr, locationName) {
  for (const key of Object.keys(regionalUpgradeProfiles)) {
    if (regionalUpgradeProfiles[key].states.includes(stateAbbr)) {
      return {
        title: regionalUpgradeProfiles[key].title,
        text: regionalUpgradeProfiles[key].summary(locationName)
      };
    }
  }
  return {
    title: 'Code-Compliant 200A & 400A Service Upgrades',
    text: `Properties across ${locationName} benefit from properly sized 200A or 400A copper-bus electrical panels, dual grounding electrodes, and clean NEC circuit protection.`
  };
}
