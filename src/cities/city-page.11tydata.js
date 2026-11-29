import statesData from '../../data/states.js';
import { getFaqsPool } from '../../data/faqsPool.js';
import { getTestimonialsPool } from '../../data/testimonialsPool.js';
import { getWhyChoosePool } from '../../data/whyChoosePool.js';
import { getWhoWeArePool } from '../../data/whoWeArePool.js';
import {
  ampacityTiers,
  obsoletePanels,
  upgradeIndicators,
  panelBrands,
  getRegionalUpgradeProfile
} from '../../data/panelGuides.js';

function getSeededRandom(seedString) {
  let seed = 0;
  for (let i = 0; i < seedString.length; i++) {
    seed = (seed * 31 + seedString.charCodeAt(i)) % 2147483647;
  }
  if (seed <= 0) seed += 2147483646;
  return function() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function shuffleArray(array, randomFunc) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(randomFunc() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default {
  eleventyComputed: {
    geoRegion: (data) => `US-${data.item.state.abbr}`,
    geoPlacename: (data) => `${data.item.city.name}, ${data.item.state.abbr}, United States`,
    metaTitle: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const rand = getSeededRandom(`title-${data.item.state.slug}-${data.item.city.slug}`);
      const titles = [
        `24 Hour Electrical Panel Upgrade in ${city}, ${state} | 200A & 400A`,
        `24/7 Panel Upgrade & Replacement ${city}, ${state} | ${data.site.BRAND}`,
        `Residential & Commercial Panel Upgrades ${city} ${state}`,
        `Emergency Electrical Panel Upgrade & FPE Replacement in ${city}, ${state}`,
        `100A to 200A Panel Upgrade in ${city}, ${state} | ${data.site.BRAND}`
      ];
      return titles[Math.floor(rand() * titles.length)];
    },
    metaDesc: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const zip = data.item.city.zip ? ` (ZIP ${data.item.city.zip})` : '';
      const rand = getSeededRandom(`desc-${data.item.state.slug}-${data.item.city.slug}`);
      const descs = [
        `Need 24 hour electrical panel upgrade service in ${city}, ${state}${zip}? Call ${data.site.PHONE} for licensed residential & commercial 200A/400A heavy-ups, FPE/Zinsco replacements & EV panels.`,
        `24/7 emergency electrical panel replacement and 100A to 200A upgrade in ${city}, ${state}. Permitted copper-bus panels, fuse conversions, meter masts, grounding & surge protection.`,
        `Licensed electrical panel upgrade company in ${city}, ${state}. Connect near you for 400A heavy-ups, garage subpanels, FPE/Zinsco swaps, and EV/solar-ready load centers.`,
        `Looking for residential & commercial electrical panel services in ${city} ${state}? Call ${data.site.PHONE} for NEC load evaluations, commercial 24/7 switchgear, and 200A upgrades.`
      ];
      return descs[Math.floor(rand() * descs.length)];
    },
    h1Title: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const rand = getSeededRandom(`h1-${data.item.state.slug}-${data.item.city.slug}`);
      const h1s = [
        `24 Hour Electrical Panel Upgrade in ${city}, ${state}`,
        `24/7 Panel Upgrade & Replacement in ${city}, ${state}`,
        `Residential & Commercial Panel Upgrades in ${city}, ${state}`,
        `200A & 400A Electrical Panel Upgrades in ${city}, ${state}`
      ];
      return h1s[Math.floor(rand() * h1s.length)];
    },
    heroDesc: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const county = data.item.city.county ? `${data.item.city.county} County` : data.item.state.name;
      const zipCount = data.item.city.zipCodes ? data.item.city.zipCodes.length : 1;
      const zipNote = zipCount > 1 ? `all ${zipCount} local ZIP codes` : `ZIP ${data.item.city.zip}`;
      const rand = getSeededRandom(`hero-${data.item.state.slug}-${data.item.city.slug}`);
      const intros = [
        `Need 24 hour electrical panel upgrade service in ${city}, ${state}? Connect with state-licensed electricians serving ${county} (${zipNote}) for 100A-to-200A upgrades, 400A heavy-ups, and emergency panel replacement.`,
        `Upgrade legacy 60A fuse boxes or overloaded 100A panels in ${city}, ${state}. Residential & commercial electrical contractors covering ${zipNote} handle NEC load calculations, utility meter coordination, and copper-bus installations 24/7.`,
        `Searching for a licensed electrical panel upgrade company in ${city}, ${state}? ${data.site.BRAND} connects ${county} property owners with insured electricians for FPE, Zinsco, Challenger, and 200A service replacements.`,
        `Adding dual HVAC, an ADU subpanel, or a Level 2 EV charger in ${city}, ${state}? Reach local pros across ${zipNote} for 24/7 panel upgrades, 400A Class 320 dual panels, and clean subpanel expansions.`,
        `Upgrade overheated bus bars and corroded exterior meter masts in ${city}, ${state}. Local electricians across ${county} install UL-listed Square D, Eaton, Siemens, and Leviton panels built for modern residential & commercial demand.`,
        `Whether replacing an unsafe Federal Pacific panel in ${city} or scheduling a commercial 24/7 switchgear upgrade in ${city}, ${state}, connect with verified electricians serving ${zipNote}.`
      ];
      return intros[Math.floor(rand() * intros.length)];
    },
    ctaCopy: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const rand = getSeededRandom(`cta-${data.item.state.slug}-${data.item.city.slug}`);
      const ctas = [
        {
          title: `Need 24 Hour Electrical Panel Upgrade in ${city}, ${state}?`,
          desc: `Speak with our 24/7 dispatch desk to connect with a licensed local electrician in ${city} for load sizing and written project quotes.`
        },
        {
          title: `Emergency Panel, FPE, or Fuse Box Replacement in ${city}?`,
          desc: `State-licensed electricians across ${state} handle permits, utility disconnects, and clean UL-listed installations.`
        },
        {
          title: `Residential & Commercial Panel Upgrades in ${city}, ${state}`,
          desc: `Call now to reach local contractors specializing in 200A heavy-ups, 400A services, subpanels, and EV/solar-ready panels.`
        },
        {
          title: `24/7 Electrical Panel Upgrade Company Serving ${city}, ${state}`,
          desc: `Connect with insured local electrical pros equipping homes and businesses with copper-bus load centers and surge protection.`
        }
      ];
      return ctas[Math.floor(rand() * ctas.length)];
    },
    nearbyCities: (data) => {
      const stateObj = statesData.find(s => s.slug === data.item.state.slug);
      if (!stateObj || stateObj.cities.length <= 1) return [];
      const all = stateObj.cities;
      const curSlug = data.item.city.slug;
      const curCounty = data.item.city.county;
      const curIdx = all.findIndex(c => c.slug === curSlug);

      const selected = [];
      const seen = new Set([curSlug]);

      if (curCounty) {
        const countyPeers = all.filter(c => c.county === curCounty && c.slug !== curSlug);
        const startOffset = curIdx >= 0 ? curIdx % Math.max(1, countyPeers.length) : 0;
        for (let i = 0; i < countyPeers.length && selected.length < 10; i++) {
          const cand = countyPeers[(startOffset + i) % countyPeers.length];
          if (!seen.has(cand.slug)) {
            seen.add(cand.slug);
            selected.push(cand);
          }
        }
      }

      const len = all.length;
      const base = curIdx >= 0 ? curIdx : 0;
      for (let step = 1; step < len && selected.length < 14; step++) {
        const forward = all[(base + step) % len];
        if (!seen.has(forward.slug)) {
          seen.add(forward.slug);
          selected.push(forward);
        }
        if (selected.length >= 14) break;
        const backward = all[(base - step + len) % len];
        if (!seen.has(backward.slug)) {
          seen.add(backward.slug);
          selected.push(backward);
        }
      }

      return selected;
    },
    faqs: (data) => {
      const city = data.item.city;
      const state = data.item.state;
      const rand = getSeededRandom(`faq-${state.slug}-${city.slug}`);
      const allFaqs = getFaqsPool(city, state, data.site.BRAND, data.site.PHONE);
      return shuffleArray(allFaqs, rand).slice(0, 8);
    },
    testimonials: (data) => {
      const city = data.item.city;
      const state = data.item.state;
      const rand = getSeededRandom(`testi-${state.slug}-${city.slug}`);
      const allTestimonials = getTestimonialsPool(city, state, data.site.BRAND);
      return shuffleArray(allTestimonials, rand).slice(0, 3);
    },
    whyChooseContent: (data) => {
      const city = data.item.city;
      const state = data.item.state;
      const rand = getSeededRandom(`why-${state.slug}-${city.slug}`);
      const allWhyChoose = getWhyChoosePool(city, state, data.site.BRAND);
      return allWhyChoose[Math.floor(rand() * allWhyChoose.length)];
    },
    whoWeAreContent: (data) => {
      const city = data.item.city;
      const state = data.item.state;
      const rand = getSeededRandom(`who-${state.slug}-${city.slug}`);
      const allWhoWeAre = getWhoWeArePool(city, state, data.site.BRAND);
      return allWhoWeAre[Math.floor(rand() * allWhoWeAre.length)];
    },
    regionalRisk: (data) => {
      return getRegionalUpgradeProfile(data.item.state.abbr, `${data.item.city.name}, ${data.item.state.abbr}`);
    },
    ampacityTiers: () => ampacityTiers,
    obsoletePanels: () => obsoletePanels,
    citySymptoms: (data) => {
      const rand = getSeededRandom(`sym-${data.item.state.slug}-${data.item.city.slug}`);
      return shuffleArray(upgradeIndicators, rand).slice(0, 4);
    },
    cityBrands: () => panelBrands,
    localCoverageCopy: (data) => {
      const city = data.item.city.name;
      const state = data.item.state.abbr;
      const zip = data.item.city.zip ? ` (${data.item.city.zip})` : '';
      const rand = getSeededRandom(`cov-${data.item.state.slug}-${data.item.city.slug}`);
      const variants = [
        `Property owners looking for 24 hour electrical panel upgrade service near me, 24/7 emergency panel replacement in ${city}, ${state}${zip}, or residential & commercial electrical panel services in ${city} ${state} can call ${data.site.PHONE} to connect with licensed local electricians for 100A to 200A upgrades, 400A heavy-ups, and utility coordination.`,
        `When you need an electrical panel upgrade company in ${city}, ${state}${zip}, ${data.site.BRAND} connects homeowners and facility managers with state-licensed pros specializing in Federal Pacific (FPE) & Zinsco panel replacement in ${city}, fuse box to breaker conversions in ${city} ${state}, and emergency main breaker replacement near you.`,
        `From 200 amp electrical panel upgrade near me requests and EV charger & solar-ready panel installation in ${city}, ${state}${zip} to commercial 24/7 3-phase switchgear in ${city} ${state} and garage subpanel installs, call ${data.site.PHONE} for local permitting and copper-bus load center upgrades.`,
        `Whether facing a double-tapped breaker inspection flag, a corroded meter base & service mast replacement in ${city}, ${state}${zip}, or urgent 24/7 electrical panel replacement near ${city}, local contractors deliver NEC-compliant grounding, Type 2 surge protection, and modern 40-space capacity.`
      ];
      return variants[Math.floor(rand() * variants.length)];
    }
  }
};
