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
    geoRegion: (data) => `US-${data.state.abbr}`,
    geoPlacename: (data) => `${data.state.name}, United States`,
    metaTitle: (data) => {
      const stateName = data.state.name;
      const rand = getSeededRandom(`st-title-${data.state.slug}`);
      const titles = [
        `24 Hour Electrical Panel Upgrades in ${stateName} | 200A & 400A`,
        `100A to 200A Panel Upgrade in ${stateName} | ${data.site.BRAND}`,
        `24/7 Emergency Panel, FPE & Zinsco Replacement Across ${stateName}`,
        `Residential & Commercial Electrical Panel Upgrades in ${stateName}`
      ];
      return titles[Math.floor(rand() * titles.length)];
    },
    metaDesc: (data) => {
      const stateName = data.state.name;
      const rand = getSeededRandom(`st-desc-${data.state.slug}`);
      const descs = [
        `Need 24 hour electrical panel upgrade service in ${stateName}? Call ${data.site.PHONE} to connect across ${data.state.cities.length} cities for residential & commercial 200A/400A heavy-ups & FPE/Zinsco swaps.`,
        `24/7 emergency electrical panel replacement and 100A to 200A upgrade in ${stateName}. Permitted copper-bus panels, EV/solar load centers, fuse conversions & Type 2 surge protection.`,
        `Trusted electrical panel upgrade company network in ${stateName}. Square D, Eaton, Siemens, GE, Leviton & FPE/Zinsco replacements with permit & utility coordination.`,
        `Commercial 24/7 switchgear and residential 200A/400A electrical service heavy-ups across ${stateName}. Meter base replacements, shop subpanels, and NEC inspections.`
      ];
      return descs[Math.floor(rand() * descs.length)];
    },
    h1Title: (data) => {
      const stateName = data.state.name;
      const rand = getSeededRandom(`st-h1-${data.state.slug}`);
      const h1s = [
        `24/7 Electrical Panel Upgrade Services in ${stateName}`,
        `Residential & Commercial 200A/400A Heavy-Ups Across ${stateName}`,
        `Licensed Panel Upgrade & Replacement Specialists in ${stateName}`
      ];
      return h1s[Math.floor(rand() * h1s.length)];
    },
    faqs: (data) => {
      const state = data.state;
      const rand = getSeededRandom(`st-faq-${state.slug}`);
      const allFaqs = getFaqsPool(null, state, data.site.BRAND, data.site.PHONE);
      return shuffleArray(allFaqs, rand).slice(0, 6);
    },
    testimonials: (data) => {
      const state = data.state;
      const rand = getSeededRandom(`st-testi-${state.slug}`);
      const allTestimonials = getTestimonialsPool(null, state, data.site.BRAND);
      return shuffleArray(allTestimonials, rand).slice(0, 3);
    },
    whyChooseContent: (data) => {
      const state = data.state;
      const rand = getSeededRandom(`st-why-${state.slug}`);
      const allWhyChoose = getWhyChoosePool(null, state, data.site.BRAND);
      return allWhyChoose[Math.floor(rand() * allWhyChoose.length)];
    },
    whoWeAreContent: (data) => {
      const state = data.state;
      const rand = getSeededRandom(`st-who-${state.slug}`);
      const allWhoWeAre = getWhoWeArePool(null, state, data.site.BRAND);
      return allWhoWeAre[Math.floor(rand() * allWhoWeAre.length)];
    },
    regionalRisk: (data) => {
      return getRegionalUpgradeProfile(data.state.abbr, data.state.name);
    },
    ampacityTiers: () => ampacityTiers,
    obsoletePanels: () => obsoletePanels,
    stateSymptoms: () => upgradeIndicators,
    stateBrands: () => panelBrands
  }
};
