export function getTestimonialsPool(city, state, brand) {
  const location = city ? city.name : state.name;

  return [
    {
      text: `Our 1970s home in ${location} had a Federal Pacific Stab-Lok panel flagged by our home insurer. Calling ${brand} connected us with a licensed electrician who upgraded us to a 200-amp copper-bus panel, coordinated utility shutoff, and passed city inspection smoothly.`,
      author: `M. Thompson · Homeowner`
    },
    {
      text: `Every time our central AC and dryer ran together in ${location}, lights dimmed and the 100A main breaker tripped. The contractor performed an NEC load calculation and upgraded our service to 200 amps with clean labeling and dual ground rods.`,
      author: `D. Patel · Residential Client`
    },
    {
      text: `We needed a 200A solar-ready panel and a 60A circuit for our EV charger in ${location}. ${brand} matched us with an experienced crew who replaced our rusted meter base and finished the entire upgrade in one day.`,
      author: `T. Wright · EV & Solar Homeowner`
    },
    {
      text: `A pre-sale home inspection flagged our Zinsco panel and four double-tapped breakers in ${location}. The licensed contractor replaced the load center, added Type 2 surge protection, and got our closing back on track.`,
      author: `R. Kim · Property Seller`
    },
    {
      text: `Our older house in ${location} still had a 60-amp glass fuse box that blew whenever we used kitchen appliances. Converting to a modern 40-space 200A breaker panel gave us safe, dependable power in every room.`,
      author: `E. Sanders · Homeowner`
    },
    {
      text: `Storm winds damaged our roof service mast and pulled the weatherhead loose in ${location}. An electrician reached via ${brand} replaced the rigid conduit mast, new 200A meter socket, and main disconnect panel promptly.`,
      author: `S. Miller · Homeowner`
    },
    {
      text: `Added a 100-amp subpanel in our detached workshop and ADU conversion in ${location}. Neat EMT conduit runs, properly separated neutral and ground bars, and zero inspection issues.`,
      author: `C. Hayes · Property Owner`
    },
    {
      text: `Our growing bakery and kitchen in ${location} kept overloading an undersized 3-phase panel. A commercial electrician upgraded our distribution panelboard, balanced the phases, and scheduled utility cutover after hours.`,
      author: `J. Rivera · Commercial Manager`
    },
    {
      text: `We remodeled our kitchen with an induction range and heat pump water heater, pushing our 100A Challenger panel past its limit. Upgrading to a 200A Square D copper-bus panel solved every capacity constraint.`,
      author: `L. Garcia · Homeowner`
    },
    {
      text: `Building a large addition with dual HVAC zones and two EV chargers in ${location} required a 400-amp heavy-up. The electrical contractor handled utility engineering coordination and installed twin 200A panels cleanly.`,
      author: `K. Bennett · Custom Homeowner`
    },
    {
      text: `Water intrusion rusted out the bottom of our exterior main panel in ${location}. The dispatched electrician swapped in a weather-tight NEMA 3R 200A outdoor panel with new bonding and whole-home surge protection.`,
      author: `A. Brooks · Homeowner`
    },
    {
      text: `Our home still had a legacy Bulldog Pushmatic panel with obsolete breakers getting hard to source. Upgrading to a modern 200A plug-on neutral panel gave us full AFCI/GFCI safety across bedrooms and baths.`,
      author: `D. Carter · Homeowner`
    }
  ];
}
