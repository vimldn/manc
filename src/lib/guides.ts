import type { Faq } from "./services";

// -------------------------------------------------------------
// MOVING GUIDES. Researched, substantial content that supports the
// commercial pages. Figures are taken from real, cited UK sources and
// framed as typical ranges, not invented precision. No fabricated
// statistics, no fake named authors. Byline is the operator's editorial
// team with a real last-reviewed date. Where a fact could not be verified
// verbatim (e.g. the exact council fee), the copy says so.
// -------------------------------------------------------------

// `bullets` renders as a list between the body paragraphs and `outro`.
// Body, bullet and outro text may carry inline [label](/path/) links, which
// RichText resolves, so internal links sit in the prose rather than being
// bolted on at the end.
export type GuideSection = {
  h2: string;
  body: string[];
  bullets?: string[];
  outro?: string[];
};

export type Guide = {
  slug: string;
  title: string; // meta title
  h1: string;
  metaDescription: string;
  updated: string; // ISO last-reviewed date
  answer: string; // the direct answer, shown first
  sections: GuideSection[];
  related: { label: string; href: string }[];
  sources?: { label: string; href: string }[]; // authority external links
  faqs?: Faq[];
};

export const guides: Guide[] = [
  {
    slug: "how-much-does-a-man-and-van-cost-in-manchester",
    title: "Man and Van Costs in 2026 | Frank's Van and Man Manchester",
    h1: "How Much Does a Man and Van Cost in Manchester?",
    metaDescription:
      "Real 2026 man and van prices in Manchester: typical hourly rates, sample move costs, what pushes the price up, and why there is no clean air charge to factor in.",
    updated: "2026-07-28",
    answer:
      "In Manchester a man and van is usually charged by the hour. One mover and a small van typically starts around £30 to £45 an hour, and two movers with a larger van commonly run around £50 to £85 an hour, with a two to three hour minimum on most bookings. What you actually pay depends on the van size, the number of movers, the distance and how long the job takes, so the reliable way to know is to describe the move and get a quote.",
    sections: [
      {
        // First-party prices. These figures MUST match priceRows in
        // pricing.ts; update both together or the site contradicts itself.
        h2: "Our Current Man and Van Prices in Manchester",
        body: ["For our own service, current guide prices start at:"],
        bullets: [
          "One mover with a small van: £35 per hour",
          "One mover with a larger van: £45 per hour",
          "Two movers with a larger van: £50 per hour",
          "Two movers with a Luton van: £60 per hour",
          "Single-item delivery: £40",
          "Long-distance moves: fixed-price quote",
        ],
        outro: [
          "Most local bookings have a two to three hour minimum.",
          "These are guide prices rather than guaranteed quotes because the final cost depends on the load, access, distance and number of movers. The full breakdown, including what each van and crew combination suits, is on our [man and van prices page](/prices/).",
        ],
      },
      {
        h2: "Typical Hourly Rates in Manchester",
        body: [
          "Most local man and van work is priced by the hour, and the rate depends mainly on how many movers and what size van you need. As a rough guide from published Manchester price guides, one mover with a small van is commonly around £30 to £45 an hour, one mover with a Luton around £45 to £60, and two movers with a larger van around £50 to £85. Across the North West as a whole, hourly rates tend to sit in the £35 to £65 range.",
          "Be careful with headline 'from £15 an hour' style adverts. Those are marketing floor prices, not what a real job costs once you add the minimum booking, the right crew and any mileage. A clear, itemised quote is worth more than the lowest teaser rate.",
        ],
      },
      {
        h2: "Minimum Booking Times",
        body: [
          "A two to three hour minimum is standard across Manchester, even if the job finishes sooner. That is why the smallest moves rarely come in under roughly £80 to £100 all in. For a single item or a quick studio run, that minimum is usually all you pay.",
        ],
      },
      {
        h2: "Sample Costs by Move Size",
        body: [
          "As an indicative guide only, published Manchester price guides put a studio move somewhere around £120 to £220, a one bed around £200 to £350, a two bed house around £320 to £550, and a three bed from around £480 upwards. A single large item is often around £35 to £90, and a sofa around £50 to £150 depending on distance.",
          "These are starting points, not a fixed menu. Your own price depends on access, stairs, how well everything is boxed and how far the two addresses are apart, which is why we quote on the actual job.",
        ],
      },
      {
        h2: "Extra Costs to Expect",
        body: [
          "Stairs with no lift, long carries from the parking spot to the door, permit-only parking and heavy or awkward items all add handling time. Weekend slots often carry a premium of roughly 10 to 25 per cent, and evening or after-hours work can add a little more. For jobs outside the immediate area, expect a mileage element, commonly somewhere around 45p to £1 a mile beyond a set radius.",
          "One charge you will not see here that you would on a London or Birmingham page: there is no clean air or congestion charge to drive in Greater Manchester. The charging Clean Air Zone was scrapped in favour of a non-charging plan in January 2025, so a moving van pays nothing on air-quality grounds anywhere in the region.",
        ],
      },
      {
        h2: "Long Distance Moves from Manchester",
        body: [
          "Long-distance moves, such as Manchester to London, are usually a fixed price rather than an open hourly clock, so a motorway delay does not run up the bill. The price reflects the load, the route and the mileage, often with a per-mile element on top of loading time, so a full van-load move over 200 miles typically runs into several hundred pounds. The honest answer is that it needs a bespoke quote rather than a single headline figure.",
        ],
      },
      {
        h2: "Getting an Accurate Quote",
        body: [
          "Give the from and to postcodes, a rough list of what you are moving, the floor and lift situation at both ends and your preferred date. That is enough to price most jobs accurately without a home visit. For larger houses, a quick video walk-through on your phone helps confirm the right van and crew. VAT may or may not apply depending on whether the operator is VAT registered, so it is worth confirming whether a quote includes it.",
        ],
      },
    ],
    related: [
      { label: "See how our pricing works", href: "/prices/" },
      { label: "What size van do I need?", href: "/moving-guides/what-size-van-do-i-need-for-my-move/" },
      { label: "Man and van vs removals company", href: "/moving-guides/man-and-van-vs-removals-company/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "Greater Manchester Clean Air Plan (no charging zone)", href: "https://cleanairgm.com/clean-air-plan/" },
    ],
    faqs: [
      {
        q: "Is there a minimum booking for a man and van in Manchester?",
        a: "Yes, a two to three hour minimum is standard, even if the job finishes sooner. For a single item or a small studio move that minimum is usually the whole cost.",
      },
      {
        q: "Do I need to tip a man and van?",
        a: "It is not expected in the UK. If you are pleased with the job, many people give around £10 to £20 per mover, but there is no obligation.",
      },
      {
        q: "Is there a clean air or congestion charge for vans in Manchester?",
        a: "No. Greater Manchester has no charging Clean Air Zone and no congestion charge, so there is no emissions charge to move a van anywhere in the region.",
      },
    ],
  },
  {
    slug: "what-size-van-do-i-need-for-my-move",
    title: "What Size Van Do I Need? | Frank's Van and Man Manchester",
    h1: "What Size Van Do I Need for My Move?",
    metaDescription:
      "Van sizes explained for a house or flat move: small, medium, long-wheelbase and Luton vans, approximate capacities, what each holds and why weight and access matter.",
    updated: "2026-07-28",
    answer:
      "As a rough guide, a small van suits a few boxes and single items, a medium or long-wheelbase van suits a studio or one-bed flat, and a Luton box van handles most one to two-bed moves. The right choice depends on the box count, large furniture, the total weight and access, not just the number of rooms. When in doubt, size up: one bigger van usually costs less than two trips.",
    sections: [
      {
        h2: "Common Van Sizes",
        body: [
          "Small van (short-wheelbase, such as a VW Caddy or Transit Connect): roughly 3 to 4 cubic metres of load space and a payload around 500 to 900kg. Good for a few boxes, single items and student runs.",
          "Medium van (medium-wheelbase Transit Custom or Sprinter): roughly 6 to 10 cubic metres and a payload around 800 to 1,200kg. Suits a studio or small one-bed flat.",
          "Large or long-wheelbase panel van (Transit LWB or Sprinter LWB): roughly 11 to 15 cubic metres and a payload around 1,000 to 1,500kg. Handles a one-bed and up to a small two-bed flat.",
          "Luton box van, with or without a tail lift: roughly 15 to 20 cubic metres and a payload around 900 to 1,200kg. This is the workhorse for most two and three-bed moves. The tail lift adds a powered platform for white goods and heavy items, not extra space.",
          "These figures are approximate and vary by make and model, so treat them as typical ranges rather than exact numbers.",
        ],
      },
      {
        h2: "Matching the Van to the Load",
        body: [
          "Two one-bed flats can need different vans if one person has boxed everything neatly and the other has three wardrobes and a corner sofa. Box count and large items matter as much as room count. Space also disappears fast once sofas, beds and appliances go in, so a two-bed can fill a Luton quickly.",
          "When in doubt, size up slightly. A second trip in a van that is too small usually costs more in time than the right van first time.",
        ],
      },
      {
        h2: "Weight vs Load Space",
        body: [
          "Every van has a payload limit as well as a volume limit. Heavy loads such as books, tools and full toolboxes can hit the weight limit while there is still room to spare, so a van can be legally full with space above the boxes. If you have a lot of dense, heavy items, mention it so we bring the right vehicle.",
        ],
      },
      {
        h2: "Access and Van Choice",
        body: [
          "A Luton is tall, often around 3 metres or more externally, which rules out many multi-storey car parks and height barriers, and it needs more room to park and reverse on tight terraced streets. Sometimes a slightly smaller van with an easy parking spot beats a big van you cannot get near the door.",
        ],
      },
      {
        h2: "Licence and Movers",
        body: [
          "A standard UK category B car licence covers vehicles up to 3.5 tonnes, which includes a 3.5 tonne Luton, so you do not need a special licence for a normal man and van move. Anything larger, such as a 7.5 tonne lorry for a big house, needs a higher category.",
          "As a rule of thumb, a studio or one-bed suits two movers, a two-bed two to three, and a three-bed around three, with more added for stairs, no lift or heavy items.",
        ],
      },
    ],
    related: [
      { label: "Our van size guide with quote CTAs", href: "/our-vans/" },
      { label: "How much does a man and van cost?", href: "/moving-guides/how-much-does-a-man-and-van-cost-in-manchester/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "GOV.UK driving licence categories", href: "https://www.gov.uk/driving-licence-categories" },
    ],
    faqs: [
      {
        q: "Can I drive a Luton van on a normal licence?",
        a: "Yes. A standard category B licence covers vehicles up to 3.5 tonnes, which includes a 3.5 tonne Luton van. A 7.5 tonne lorry needs a higher category.",
      },
      {
        q: "Will a one-bed flat fit in one van?",
        a: "Usually yes, in a large van or a Luton, but it depends on how much you have and whether large items dismantle. Tell us the contents and we will confirm.",
      },
      {
        q: "Do I need a tail lift?",
        a: "It is worth it for heavy items like washing machines, fridges and freezers, or where there is no step-free route to the van. For boxes and standard furniture it is not essential.",
      },
    ],
  },
  {
    slug: "man-and-van-vs-removals-company",
    title: "Man and Van vs Removals Company | Frank's Van and Man Manchester",
    h1: "Man and Van vs Removals Company",
    metaDescription:
      "The real differences between a man and van and a full removals company: cost, packing, storage, insurance and BAR membership, and how to choose for your move.",
    updated: "2026-07-28",
    answer:
      "Choose a man and van for small to medium moves, single items and flexible, budget-friendly jobs. Choose a full removals company for large houses, valuable contents, or when you want packing, storage and a fully managed move handled as one package. Man and van is priced by the hour and is transport-led; a removals company quotes from a survey and brings a larger, coordinated team.",
    sections: [
      {
        h2: "Cost and Pricing",
        body: [
          "A man and van is usually charged by the hour, so you pay for the time the job takes. A full removals company prices from a survey of your home, so the quote reflects the true size of the move. For most small and medium moves a man and van works out cheaper, because you are not paying for a large team and overheads you do not need.",
          "The one thing to watch with hourly pricing is multiple trips. If a van is too small and has to go back and forth, an apparently cheap rate can climb past what a fixed quote would have cost. Getting the van size right first time is what keeps a man and van cheap.",
        ],
      },
      {
        h2: "Packing, Storage and Scale",
        body: [
          "Full-service removals typically offer professional packing and storage as part of the package, and bring bigger vehicles and a dedicated crew with a coordinator. A man and van is flexible, driver-led transport for smaller loads and quick turnarounds, with packing usually left to you unless you ask for help.",
        ],
      },
      {
        h2: "Insurance and Cover Limits",
        body: [
          "Both a man and van and a removals company should carry public liability insurance and goods-in-transit insurance, which covers your belongings against loss or damage while they are being moved. The difference is in the cover limits and terms, which vary, and a man and van may carry lower limits. The single most useful question you can ask either type of mover is what the goods-in-transit cover limit is, per item and in total.",
        ],
      },
      {
        h2: "BAR Membership and Protection",
        body: [
          "The British Association of Removers is the UK trade body for removal firms. Members pass an external audit each year and follow a Chartered Trading Standards Institute code of practice. BAR membership also brings an Advance Payment Guarantee, which protects any prepayment if the company fails before the move, and access to free independent dispute resolution through an approved ombudsman.",
          "Most man and van operators are not BAR members, so that audited standard and payment protection usually do not apply. That is a fair trade-off to understand: a man and van gives you lower cost and flexibility, while a BAR member adds a formal safety net that suits larger, higher-value moves. Neither is simply better, they suit different jobs.",
        ],
      },
      {
        h2: "Choosing Between the Two",
        body: [
          "A man and van suits small and local moves, studios and one-beds, single items, student moves, a tight budget and flexible timing. A removals company suits larger homes of three bedrooms or more, contents worth protecting, a need for packing or storage, or a completion date tied to a chain where coordination and reliability matter most.",
        ],
      },
      {
        h2: "Questions to Ask Before Booking",
        body: [
          "Ask whether the quote is hourly or fixed and what happens if it runs over or needs extra trips. Ask what the goods-in-transit and public liability cover limits are. Ask whether packing and materials are included or extra, and whether storage is available if completion dates do not line up. Clear answers up front are a good sign whichever option you choose.",
        ],
      },
    ],
    related: [
      { label: "Our man and van service", href: "/services/man-and-van-hire/" },
      { label: "House removals", href: "/services/house-removals/" },
      { label: "Insurance and compliance", href: "/insurance-and-compliance/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "British Association of Removers", href: "https://bar.co.uk/" },
    ],
    faqs: [
      {
        q: "Is a man and van cheaper than a removals company?",
        a: "For small and medium moves, usually yes, because you avoid the overheads of a large firm. For big multi-van house moves, a removals company may work out better value and less stressful.",
      },
      {
        q: "Does a man and van include insurance?",
        a: "A reputable man and van should carry public liability and goods-in-transit insurance, but cover limits vary. Always ask what the goods-in-transit limit is before you book.",
      },
    ],
  },
  {
    slug: "how-to-prepare-for-a-flat-move",
    title: "How to Prepare for a Flat Move | Frank's Van and Man Manchester",
    h1: "How to Prepare for a Flat Move",
    metaDescription:
      "How to prepare for a flat or apartment move in Manchester: booking the goods lift and loading bay, concierge rules, measuring access, tram-track loading and a move checklist.",
    updated: "2026-07-28",
    answer:
      "Preparing for a flat move is mostly about access. Book the goods lift or loading bay in advance through building management, check the permitted move hours, tell the concierge around two weeks ahead, measure lifts and doorways for large items, and sort parking at both ends. In Manchester city centre, remember you cannot stop or load on the Metrolink tram tracks.",
    sections: [
      {
        h2: "Goods Lift and Loading Bay",
        body: [
          "Many apartment blocks require the goods or service lift and the loading bay to be booked in advance through building management, and some only allow moves within set hours, commonly a weekday daytime window. A loading bay may need booking, may already be in use when you arrive and often has a time limit. Sort these as soon as you have a date so the van is not left circling.",
        ],
      },
      {
        h2: "Concierge and Building Rules",
        body: [
          "In concierge buildings, speak to the building manager around two weeks before the move. They often want advance notice, driver details and arrival times, and some ask a mover to show proof of public liability and goods-in-transit insurance before allowing access. Ask us for a certificate if your building requires one, and request it a few days ahead for office and apartment-block moves.",
        ],
      },
      {
        h2: "Measuring Access at Both Ends",
        body: [
          "Before the day, measure the lift door width, corridors, doorways and stairwells at both ends. If a sofa or mattress will not fit the lift, it has to go up or down the stairs, which changes the time and the crew you need. Flagging a tight staircase or a narrow lift in advance means we bring enough hands.",
        ],
      },
      {
        h2: "Manchester City Centre Specifics",
        body: [
          "In the city centre, the Metrolink trams run through pedestrianised streets, and you cannot stop or load on the tram tracks, so loading has to be planned around them. The main apartment areas, Deansgate, Ancoats and the Northern Quarter across the M1 to M4 postcodes, are dense and parking is tight. In inner suburbs like Chorlton and Didsbury, residents' parking zones can mean you need a visitor permit or a bay arrangement for a large van.",
        ],
      },
      {
        h2: "Pre-Move Checklist",
        body: [
          "Book the move early: roughly four to six weeks ahead in the busy summer season, two to four weeks off-peak. Confirm your move date and key-collection time, and if you rent, check your notice period and the building's move rules. Book the lift, reserve the loading bay and arrange any parking. Use small to medium boxes so they stack on a trolley and fit in the lift, and label each with the flat number and room. Set up Royal Mail redirection, which can take up to five working days to start, and notify your utilities and broadband.",
        ],
      },
    ],
    related: [
      { label: "Flat and apartment removals", href: "/services/flat-apartment-removals/" },
      { label: "How to reserve parking for a move", href: "/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/" },
      { label: "Man and van in Manchester city centre", href: "/locations/manchester-city-centre/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "Royal Mail redirection", href: "https://www.royalmail.com/personal/receiving-mail/redirection" },
    ],
    faqs: [
      {
        q: "How far ahead should I book the goods lift?",
        a: "As soon as you have a date. Many blocks book the lift and loading bay through building management and only allow moves in set hours, so early booking avoids a wasted trip.",
      },
      {
        q: "Does my building need to see the mover's insurance?",
        a: "Some building managers ask movers to evidence public liability and goods-in-transit insurance before allowing access. Ask us for a certificate a few days ahead if yours does.",
      },
    ],
  },
  {
    slug: "how-to-reserve-parking-for-a-move-in-manchester",
    title: "Reserving Parking for a Move | Frank's Van and Man Manchester",
    h1: "How to Reserve Parking for a Move in Manchester",
    metaDescription:
      "How to arrange a parking bay suspension or dispensation for a move in Manchester, the notice and fee involved, the rules on loading and yellow lines, and why cones give no legal right.",
    updated: "2026-07-28",
    answer:
      "For a smooth move, arrange a legal parking spot close to the door at both ends. If your street has no loadable space, Manchester City Council offers a parking bay suspension or a dispensation to park on yellow lines, both of which need at least five working days' notice and carry a fee. A close, legal spot directly lowers the time and cost of the move.",
    sections: [
      {
        h2: "Parking and Move Costs",
        body: [
          "Every extra metre between the van and the door adds carry time, and on an hourly move that adds cost. A parking spot right outside is the cheapest thing you can arrange, so it is worth sorting before the day rather than hoping for the best.",
        ],
      },
      {
        h2: "Bay Suspension vs Dispensation",
        body: [
          "Manchester City Council offers two things for moves. A parking bay suspension temporarily reserves a pay-and-display bay so the van has a guaranteed space. A dispensation gives a named vehicle permission to park on single or double yellow lines during restricted hours, in a set spot for a set time, with a certificate that must be displayed in the vehicle.",
          "Both need at least five working days' notice, and late applications risk being refused. There is a fee, which at the time of writing is around £30 per bay or vehicle per day, so confirm the current figure when you apply. Applications go through the council's online parking portal.",
        ],
      },
      {
        h2: "Loading on Yellow Lines and Bays",
        body: [
          "You can usually load and unload on single and double yellow lines as long as there is no loading ban in force, you are not causing an obstruction, and loading is actively going on. Watch for kerb blips, the short yellow stripes painted on the kerb: a double stripe means no loading at any time, a single stripe means no loading at certain times, so check the nearby sign. You may load for as long as it takes, but the van must move off as soon as you finish.",
          "If loading is likely to take longer than about an hour, the council advises getting a dispensation rather than relying on the loading rules. Goods-vehicle loading bays typically operate Monday to Saturday, around 10am to 4pm. Note that Manchester does not use London-style red routes, so that is not something you need to worry about here.",
        ],
      },
      {
        h2: "Permit Zones and Clean Air",
        body: [
          "If your street is in a controlled parking zone or a residents' scheme, a suspension or dispensation is the way to hold a space legally, and the exact rules and hours vary by zone, so check the signage on your street. On the plus side, there is no clean air or emissions charge to bring a van into Greater Manchester: the charging Clean Air Zone was scrapped in January 2025, so a moving van pays nothing on air-quality grounds.",
        ],
      },
      {
        h2: "Simple Ways to Hold a Space",
        body: [
          "Park your own car in the spot the night before and pull it out when the van arrives. Ask a neighbour to keep the frontage clear, or time the move outside the local loading-restriction hours. One thing that does not work: cones. Putting cones out to reserve a public space without authorisation gives you no legal right to it and can itself attract a penalty, so use the council's suspension or dispensation if you need a space guaranteed.",
        ],
      },
    ],
    related: [
      { label: "Flat and apartment removals", href: "/services/flat-apartment-removals/" },
      { label: "How to prepare for a flat move", href: "/moving-guides/how-to-prepare-for-a-flat-move/" },
      { label: "Man and van in Manchester city centre", href: "/locations/manchester-city-centre/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "Manchester City Council: suspensions and dispensations", href: "https://www.manchester.gov.uk/info/500345/parking_restrictions/692/" },
      { label: "Greater Manchester Clean Air Plan", href: "https://cleanairgm.com/clean-air-plan/" },
    ],
    faqs: [
      {
        q: "How much notice do I need to suspend a parking bay in Manchester?",
        a: "At least five working days. Late applications risk being refused, so apply as soon as you have a date.",
      },
      {
        q: "How much does a parking bay suspension cost?",
        a: "There is a per-day fee, which at the time of writing is around £30 per bay or vehicle per day. Confirm the current figure on the council's parking portal when you apply.",
      },
      {
        q: "Can I use cones to save a space for the removal van?",
        a: "Cones give you no legal right to a public space and can attract a penalty. To guarantee a space, apply for a council bay suspension or dispensation.",
      },
    ],
  },
  {
    slug: "keys-delayed-moving-day",
    title: "Keys Delayed on Moving Day? | Frank's Van and Man Manchester",
    h1: "Keys Delayed on Moving Day | What Happens and Who Pays",
    metaDescription:
      "Why keys are late on completion day, the 2pm rule in the Standard Conditions of Sale, notice to complete, and what to do with a loaded van while you wait.",
    updated: "2026-10-02",
    answer:
      "Keys are released only after completion, and completion only happens when the money reaches the seller's solicitor. If your keys are late, the money is usually stuck somewhere in the chain. CHAPS, the system solicitors use, takes customer payments only until 5.40pm, and under the Standard Conditions of Sale money that arrives after 2.00pm is treated as completing on the next working day when the bills and any compensation are worked out. Keep the van loaded, tell your removal firm early, and ask your conveyancer exactly where the money is.",
    sections: [
      {
        h2: "Why the Keys Are Late",
        body: [
          "On most sales the keys are left with the estate agent, who releases them when the seller's solicitor confirms [completion](/moving-guides/completion-day-moving-house/). Completion is the moment the purchase money arrives, and in a chain each sale waits for the money from the one below it. One late mortgage advance at the bottom of a chain of four holds up all four sets of keys.",
          "The money moves by CHAPS, the Bank of England's same-day payment system, which it describes as commonly used by solicitors and conveyancers to complete property transactions. CHAPS is usually open from 6am to 6pm, Monday to Friday, excluding bank holidays, and customer payments must be submitted by 5.40pm. A completion that has not been sent by then does not happen that day at all.",
        ],
        outro: [
          "The government's home buying guide puts it plainly: delays in paying the seller are more common in long chains, and when they happen you may not get access to your new home when expected.",
        ],
      },
      {
        h2: "The 2pm Rule in the Contract",
        body: [
          "Most residential sales in England use the Law Society's Standard Conditions of Sale. They say that if the money is received after 2.00pm, completion is treated as taking place on the next working day as a result of the buyer's default, for the purposes of apportioning the bills and working out compensation for late completion.",
          "There is an important exception. Where the sale is with vacant possession and the buyer is ready to pay but cannot until after 2.00pm because the seller has not moved out, the 2.00pm rule does not apply and the seller is treated as the one in default. A contract can also set a different time by special condition, so the time in yours is worth checking before the day.",
        ],
        bullets: [
          "Money in before 2.00pm: completion that day.",
          "Money in after 2.00pm: treated as the next working day for bills and compensation, at the buyer's cost.",
          "Seller still in the house: the seller takes the blame, not the buyer.",
        ],
      },
      {
        h2: "When Completion Slips by a Day or More",
        body: [
          "If completion does not happen on the agreed date at all, either side who is ready, able and willing to complete can serve a notice to complete. Under the Standard Conditions the other side then has ten working days to complete, not counting the day the notice is given, and time becomes of the essence, so missing that deadline is a serious breach.",
          "The party at fault also pays compensation for late completion, calculated at the contract rate set out in the contract. The government's guide adds that a seller who withdraws may be liable for your costs and even compensation. None of that is something to agree on the doorstep: ask your conveyancer before you accept or pay anything.",
        ],
      },
      {
        h2: "What to Do With a Loaded Van",
        body: [
          "The government's guide warns that completion delays may incur additional charges from your removal company and tells you to check the policy in advance. That is the right instinct. Ask before moving day [what waiting time costs](/moving-guides/removal-company-waiting-charges/), and whether the crew can stay with the van or has another job that afternoon.",
          "If the keys look like coming late in the day, waiting is usually cheapest. If they are not coming that day, there are two choices: unload back into the old house if the buyer allows it, or take the load [into storage overnight](/services/self-storage-removals/) and bring it out when the keys arrive. Both cost more than a move that happens on time, which is why a short call to your conveyancer at lunchtime is worth more than an hour of waiting outside the agent's office.",
        ],
        outro: [
          "In Manchester a slipped completion can cost you twice. A council parking suspension is booked for a date, costs £30 per bay per day and needs five working days' notice, so a move that slips a day cannot simply carry the suspension with it. Our guide to [reserving parking for a move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) explains how the booking works.",
        ],
      },
      {
        h2: "Days That Make Delays More Likely",
        body: [
          "The government's guide notes that Fridays and the first and last days of the month are often very busy for removals, and suggests avoiding them for better rates and availability. They are also the days chains are most crowded, and a Friday completion that misses the CHAPS cut-off cannot be put right until Monday.",
          "If you have any say in the date, a midweek completion early in the month gives everyone in the chain the most room to recover from a late payment. If you do not, book the van for the full day rather than the morning, so a late release does not turn into a second booking. Our [same-day man and van service](/services/same-day-man-and-van/) is the backstop if the original firm cannot wait.",
        ],
      },
      {
        h2: "Renting Rather Than Buying",
        body: [
          "There is no completion on a rental, so keys are usually handed over at the start of the tenancy once the paperwork is signed. In England, any new private tenancy agreed on or after 1 May 2026 is an assured periodic tenancy under the Renters' Rights Act. Your landlord cannot ask for or accept rent before you have signed the agreement, and once it is signed can ask for at most one month's rent in advance.",
          "That makes the signing, not the money, the thing to chase. If the agreement is not signed, the keys are not coming, so get it signed before the van is loaded rather than on the doorstep.",
        ],
      },
      {
        h2: "Faster Bank Payments Will Not Mean Earlier Keys",
        body: [
          "On 24 February 2026 the Bank of England confirmed that CHAPS will open at 1.30am from September 2027 rather than 6am. That extends the morning, not the afternoon: the 6pm close stays, and the 2.00pm time in the Standard Conditions is a contract term, not a banking one.",
          "So the practical advice does not change. Keys depend on every payment in the chain arriving, and the earliest any of them can arrive is still the moment the last solicitor in the chain presses send.",
        ],
      },
    ],
    related: [
      { label: "Self-storage removals", href: "/services/self-storage-removals/" },
      { label: "How to reserve parking for a move in Manchester", href: "/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/" },
      { label: "Same-day man and van", href: "/services/same-day-man-and-van/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "Bank of England: CHAPS", href: "https://www.bankofengland.co.uk/payments/chaps" },
      { label: "GOV.UK: how to buy a home", href: "https://www.gov.uk/government/publications/how-to-buy-a-home/how-to-buy" },
    ],
    faqs: [
      {
        q: "What time do you get the keys on completion day?",
        a: "Only after completion, which happens when the purchase money reaches the seller's solicitor. There is no fixed time, and in a chain it depends on every payment below yours. Under the Standard Conditions of Sale money received after 2.00pm is treated as completing the next working day for the purposes of bills and compensation.",
      },
      {
        q: "Why have I not got my keys on completion day?",
        a: "Almost always because the money has not reached the seller's solicitor yet, often because a payment lower down the chain is late. CHAPS takes customer payments only until 5.40pm on weekdays.",
      },
      {
        q: "Who pays if completion is late?",
        a: "The party at fault pays compensation for late completion at the contract rate. If the seller has not moved out of a vacant possession sale, the seller is treated as in default. Ask your conveyancer before agreeing anything.",
      },
      {
        q: "What happens if completion does not happen on the agreed day?",
        a: "Either side who is ready to complete can serve a notice to complete. Under the Standard Conditions the other side then has ten working days, excluding the day of the notice, and time becomes of the essence.",
      },
      {
        q: "Will my removal company charge if the keys are late?",
        a: "Often, yes. The government's home buying guide warns that completion delays may incur additional charges from your removal company and says to check their policy in advance.",
      },
      {
        q: "When do I get the keys to a rented flat?",
        a: "At the start of the tenancy once the agreement is signed. In England a landlord cannot accept rent before you sign, and can then ask for at most one month in advance.",
      },
    ],
  },
  {
    slug: "removal-company-not-turned-up",
    title: "Removal Company Not Turned Up? | Frank's Van and Man Manchester",
    h1: "Removal Company Not Turned Up | Your Rights and Next Steps",
    metaDescription:
      "What to do when a removal company does not turn up: the Consumer Rights Act remedies, getting a deposit back by Section 75 or chargeback, and reporting the firm.",
    updated: "2026-10-02",
    answer:
      "A removal company that does not turn up on the booked date has broken its contract. Get its answer in writing, then book a replacement for the same day. Under the Consumer Rights Act 2015 you can ask for the service to be done again at the firm's cost or for a price reduction of up to the full price, refunded within 14 days. If it will not pay, Section 75 covers a credit card deposit and chargeback covers a debit card.",
    sections: [
      {
        h2: "A Booked Date Is Part of the Contract",
        body: [
          "The Consumer Rights Act 2015 makes what a trader says or writes about a service binding where you relied on it when you booked. A confirmed date and arrival time on a booking email or text is exactly that. The same Act requires the service to be performed with reasonable care and skill, and a firm cannot write those rights out of its terms.",
          "So a no-show is not a grey area. Before you do anything else, send the firm a short message asking whether it is coming and when, and keep the reply. A written answer, or a written silence, is what every later step relies on.",
        ],
        bullets: [
          "Screenshot the booking confirmation with the date, time and price.",
          "Message the firm rather than only phoning, so there is a record.",
          "Note the time you gave up waiting and booked someone else.",
        ],
      },
      {
        h2: "Getting the Move Done the Same Day",
        body: [
          "The priority on the day is the move, not the argument. If you are on a completion or a tenancy end date, a replacement van today is worth more than a refund next week. A firm with a free crew can often still do a flat or a small house in the afternoon, and our [same-day man and van service](/services/same-day-man-and-van/) exists for exactly this.",
          "The government's home buying guide notes that Fridays and the first and last days of the month are often very busy for removals, so a no-show on one of those days is the hardest to replace. Ring round early rather than waiting another hour for the first firm.",
        ],
      },
      {
        h2: "Your Remedies Under the Consumer Rights Act",
        body: [
          "Where a service is not performed as agreed, the Act gives you two remedies against the firm. The first is repeat performance: the trader must do the job properly within a reasonable time and without significant inconvenience to you, and bear any cost of doing so. The second is a price reduction, which can be the full amount you paid.",
          "A refund under the price reduction remedy must be given without undue delay, and in any event within 14 days beginning with the day the trader agrees you are entitled to it, using the same means of payment you used unless you agree otherwise, and without any fee. If the move has already been done by someone else, repeat performance is no use to you, and the price reduction is the remedy to ask for.",
        ],
      },
      {
        h2: "Getting a Deposit Back From the Card Company",
        body: [
          "If the firm will not refund, how you paid decides what happens next. Section 75 of the Consumer Credit Act makes a credit card company jointly responsible where the price was more than £100 and no more than £30,000, even if you only paid part of it on the card. Citizens Advice gives the example of a £50 deposit paid by credit card on a £250 purchase, where the full £250 can be claimed.",
          "If you paid by debit card, ask your bank for a chargeback. The Financial Ombudsman Service says you usually have around 120 days to raise one. If the card company does not send a final response within eight weeks, or you are unhappy with it, you can take the complaint to the ombudsman.",
        ],
        outro: [
          "That is the strongest argument for paying any removals deposit by credit card. A bank transfer to a firm that then disappears has none of this protection.",
        ],
      },
      {
        h2: "Reporting the Firm",
        body: [
          "Complaints about traders go to Trading Standards through the Citizens Advice consumer helpline, on 0808 223 1133, Monday to Friday from 9am to 5pm. Citizens Advice passes the information on, and it is clear that you cannot report to Trading Standards yourself.",
          "Consumer law also got sharper teeth recently. The Digital Markets, Competition and Consumers Act 2024 came into force in April 2025, and on 15 April 2026 the Competition and Markets Authority used its new powers for the first time to fine the AA and BSM driving schools £4.2 million over a booking fee not shown up front. If a removals quote grew hidden extras before the day, say so when you report it.",
        ],
      },
      {
        h2: "Choosing a Firm That Turns Up",
        body: [
          "A written quote with the date, arrival time and price, a deposit paid on a credit card, and a phone number that a person answers the day before are the three cheapest protections there are. Ask for all three when you book, and treat a firm that will not put the date in writing as a firm that may not turn up on it.",
          "Larger removal companies that belong to the British Association of Removers carry extra protection for advance payments, which suits bigger moves. Our guide to a [man and van against a removals company](/moving-guides/man-and-van-vs-removals-company/) sets out what that covers and when it is worth paying for.",
        ],
      },
    ],
    related: [
      { label: "Same-day man and van", href: "/services/same-day-man-and-van/" },
      { label: "Man and van vs removals company", href: "/moving-guides/man-and-van-vs-removals-company/" },
      { label: "Keys delayed on moving day", href: "/moving-guides/keys-delayed-moving-day/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "Consumer Rights Act 2015: services", href: "https://www.legislation.gov.uk/ukpga/2015/15/part/1/chapter/4" },
      { label: "Citizens Advice: getting your money back if you paid by card", href: "https://www.citizensadvice.org.uk/consumer/somethings-gone-wrong-with-a-purchase/getting-your-money-back-if-you-paid-by-card-or-paypal/" },
    ],
    faqs: [
      {
        q: "What should I do if my removal company does not turn up?",
        a: "Message the firm for a written answer, keep the booking confirmation, and book a replacement for the same day. Then ask the original firm for a refund under the Consumer Rights Act.",
      },
      {
        q: "Can I get my removals deposit back?",
        a: "Yes. A no-show is a breach of contract, and the price reduction remedy can be the full amount paid, refunded within 14 days. If the firm will not pay, use Section 75 for a credit card or chargeback for a debit card.",
      },
      {
        q: "Does Section 75 cover a removals deposit?",
        a: "Yes, if the total price was more than £100 and no more than £30,000, even if only the deposit went on the credit card.",
      },
      {
        q: "How long do I have to ask for a chargeback?",
        a: "The Financial Ombudsman Service says you usually have around 120 days to raise a chargeback with your bank.",
      },
      {
        q: "Who do I report a removal company to?",
        a: "Trading Standards, through the Citizens Advice consumer helpline on 0808 223 1133, Monday to Friday from 9am to 5pm. Citizens Advice passes the complaint on.",
      },
      {
        q: "What if the removal company is just late rather than not coming at all?",
        a: "A confirmed arrival time is part of the contract too. Get a revised time in writing, and if it no longer works for your completion or tenancy date, treat it as a no-show and book someone else.",
      },
    ],
  },
  {
    slug: "removal-company-waiting-charges",
    title: "Removal Company Waiting Charges | Frank's Van and Man Manchester",
    h1: "Removal Company Waiting Charges | When They Apply and When You Can Refuse",
    metaDescription:
      "How removal firms charge for waiting on completion day, what published terms actually say, and the consumer rule that makes an unagreed extra charge unpayable.",
    updated: "2026-10-05",
    answer:
      "A waiting charge is what a removal firm bills when the crew is held up, almost always waiting for keys on completion day. There is no standard rate: published terms run from an hour free to charges from the first minute, with the clock starting anywhere from 1pm to 5pm. One rule protects you: under the Consumer Contracts Regulations an extra payment is not due unless you gave express consent to it before you were bound by the contract, and a pre-ticked box does not count.",
    sections: [
      {
        h2: "Why the Van Ends Up Waiting",
        body: [
          "A crew can load in the morning and then sit outside the new house for hours, because the keys are released only once completion money arrives. Our guide to [keys being delayed on moving day](/moving-guides/keys-delayed-moving-day/) explains why that happens and what the contract says about it.",
          "The removals trade sees the same problem from the other side. In April 2026 the British Association of Removers launched its Getting Britain Moving report in Westminster, calling for keys to be released by 1pm on moving day and for a mandated minimum period between exchange and completion, so households and removers have time to plan.",
        ],
      },
      {
        h2: "What Published Terms Actually Say",
        body: [
          "We read the waiting clauses of a range of UK removal firms in October 2026. The free period ran from nothing to an hour. The clock started anywhere from 1pm to 5pm on the day. Charges were set per mover per hour, per vehicle, or as a flat hourly rate, and some firms charged any part hour as a whole one.",
          "One typical example allows up to an hour of waiting during each move, then charges £10 per hour or part hour for each mover, and where the customer is waiting on legal completion that free hour does not start before 1pm. Two movers waiting three hours past the free period would cost £60 on those terms. Other firms charge several times that.",
        ],
        bullets: [
          "When does the waiting clock start: a fixed time, or when the crew arrives?",
          "Is there a free period, and how long is it?",
          "Is it charged per mover, per van, or a flat rate?",
          "Are part hours charged as whole hours?",
          "Is there a cap, or a point where the whole job is re-priced?",
        ],
        outro: [
          "Ask all five before you book, and get the answers in the written quote. The government's home buying guide gives the same advice: completion delays may incur additional charges from your removal company, so check its policy in advance.",
        ],
      },
      {
        h2: "The Rule That Makes an Unagreed Charge Unpayable",
        body: [
          "Regulation 40 of the Consumer Contracts Regulations 2013 says that no payment is payable in addition to the agreed price for the main service unless, before you became bound by the contract, the trader obtained your express consent. Consent does not count if it is inferred from you not changing a default option, such as a pre-ticked box. If a trader takes an extra payment that was not agreed that way, the contract is treated as requiring the trader to pay it back.",
          "So a waiting charge set out in the quote you accepted is payable on its terms. A waiting charge that first appears on the day, or that was buried in a box you never actively ticked, is one you can challenge. The Consumer Rights Act 2015 points the same way: what a firm says or writes before you book, and rely on, becomes part of the contract, and where no price was agreed for a service you pay a reasonable price and no more.",
        ],
      },
      {
        h2: "When the Chain Caused the Delay",
        body: [
          "If the keys were late because someone in the chain did not complete on time, the Standard Conditions of Sale make the party at fault pay compensation for late completion at the contract rate, which the conditions define as the Law Society's interest rate. That compensation is between buyer and seller. It does not change what you owe the removal firm on the day.",
          "Whether you can recover a waiting charge from the party who caused the delay is a question for your conveyancer, and it is worth asking before you pay rather than after. Keep the removal firm's invoice showing the waiting time separately.",
        ],
      },
      {
        h2: "How We Handle Waiting",
        body: [
          "Our position is on our [prices page](/prices/): if keys, completions or building management hold the job up, waiting time may apply, and we tell you the terms up front rather than on the day. On an hourly booking that means you know before the move what an hour of waiting costs and when it starts.",
          "The cheapest wait is the one you avoid. Book the move for a weekday that is not a Friday where you can, keep the van loaded rather than half unloaded, and if the keys are clearly not coming that day, move the load into [storage overnight](/services/self-storage-removals/) rather than paying a crew to sit outside.",
        ],
      },
    ],
    related: [
      { label: "Keys delayed on moving day", href: "/moving-guides/keys-delayed-moving-day/" },
      { label: "Removal company not turned up", href: "/moving-guides/removal-company-not-turned-up/" },
      { label: "Man and van prices in Manchester", href: "/prices/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "Consumer Contracts Regulations 2013, regulation 40", href: "https://www.legislation.gov.uk/uksi/2013/3134/regulation/40" },
      { label: "British Association of Removers: Getting Britain Moving", href: "https://bar.co.uk/getting-britain-moving/" },
    ],
    faqs: [
      {
        q: "Do removal companies charge for waiting?",
        a: "Many do, but the terms vary widely. Published clauses range from an hour free to charges from the start, with the clock starting anywhere from 1pm to 5pm, charged per mover, per van or as a flat hourly rate.",
      },
      {
        q: "How much do removal companies charge for waiting time?",
        a: "There is no standard rate. One typical published clause charges £10 per hour or part hour for each mover after a free hour that does not start before 1pm on a completion day; other firms charge considerably more.",
      },
      {
        q: "Can a removal company add a waiting charge on the day?",
        a: "Not one you did not agree to. Under regulation 40 of the Consumer Contracts Regulations an extra payment is only due if you gave express consent before you were bound by the contract, and a pre-ticked box does not count.",
      },
      {
        q: "Can I claim waiting charges back from the seller?",
        a: "The Standard Conditions of Sale make the party at fault pay compensation for late completion, but that is between buyer and seller. Ask your conveyancer whether a waiting charge can be recovered before you pay it.",
      },
      {
        q: "Is there a waiting charge waiver?",
        a: "Some firms sell one as an add-on. Read what it covers and for how many hours, and compare it with simply booking a firm whose standard terms include a free waiting period.",
      },
      {
        q: "What is the best way to avoid waiting charges?",
        a: "Avoid Friday completions where you can, agree the waiting terms in writing before you book, and if the keys are not coming that day, put the load into storage rather than paying for a crew to wait.",
      },
    ],
  },
  {
    slug: "how-long-does-moving-house-take",
    title: "How Long Does Moving House Take? | Frank's Van and Man Manchester",
    h1: "How Long Moving House Takes | From Offer to Moving Day",
    metaDescription:
      "How long moving house takes: around 120 days from offer to completion in 2026, how long exchange to completion runs, renters' notice periods and the moving day itself.",
    updated: "2026-10-05",
    answer:
      "Buying a home takes around 120 days on average from an accepted offer to completion, according to the government's June 2026 home buying reform roadmap, and around one in three transactions fall through. Renting is quicker to leave: from 1 May 2026 a tenant in England gives two months' notice. The move itself is a day for most homes, from a few hours for a flat to a long day for a family house.",
    sections: [
      {
        h2: "From Offer to Completion",
        body: [
          "The government's home buying and selling reform roadmap, published on 19 June 2026, says it takes around 120 days on average to complete after an offer is accepted, that the journey is now around 60% longer than it was in 2007, and that around one in three transactions fall through.",
          "Most of that time is conveyancing: searches, mortgage offers, enquiries and the chain lining up behind a single date. The roadmap's plans to shorten it come in stages: a non-statutory code of practice for estate agents later this year, a consultation next year on mandatory qualifications for estate and letting agents, and further legislation when parliamentary time allows. None of that will shorten a sale that is already under way.",
        ],
      },
      {
        h2: "Exchange to Completion",
        body: [
          "The completion date is fixed at exchange of contracts. Where a contract uses the Standard Conditions of Sale and says nothing else, completion is twenty working days after the date of the contract, about four weeks, though buyers and sellers often agree something shorter.",
          "That gap is the window for booking the move, and it is often tighter than people expect. The British Association of Removers has called for a mandated minimum period between exchange and completion for exactly that reason. In Manchester the gap also has to cover a council parking suspension, which needs five working days' notice; our guide to [reserving parking for a move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) has the detail.",
        ],
      },
      {
        h2: "Leaving a Rented Home",
        body: [
          "Renting moves faster. In England, from 1 May 2026, a tenant on an assured periodic tenancy can end it by giving two months' notice in writing, for example by letter, email or text, on the day the rent is due or the day before. A landlord ending a tenancy has to use the correct forms and usually give four months' notice, though it can be shorter on some grounds.",
          "So a renter who finds a new place can usually be out within about two months of deciding to go. Book the van once the notice is given, not once the new contract is signed, because the end date is the one you cannot move.",
        ],
      },
      {
        h2: "The Moving Day Itself",
        body: [
          "There is no official figure for how long the day takes, because it depends on the stairs, the carry and how ready the boxes are. One national removals comparison site, reallymoving, estimates six to seven hours for a two bedroom home and ten to twelve hours or more for four or more rooms. Those are estimates for a full removal crew, not a promise.",
          "A studio or a one bedroom flat with everything boxed is usually a few hours, which is why our minimum booking is typically two to three hours. A family house with a loft, a garage and furniture to dismantle is a full day. What makes it longer is mostly within your control: boxes not packed when the van arrives, a parking spot two streets away, or a lift that has not been booked.",
        ],
        bullets: [
          "Pack everything except the last night's essentials before the day.",
          "Book parking or a lift slot at both ends ahead of time.",
          "Measure the big items against doors and stairs at the new place.",
        ],
        outro: [
          "If you would rather hand over the packing as well, our [packing service](/services/packing-services/) takes that part of the day off you, and it is quicker to price than to explain on the morning.",
        ],
      },
      {
        h2: "The Days That Take Longest",
        body: [
          "The government's home buying guide notes that Fridays and the first and last days of the month are often very busy for removals, and suggests avoiding them for better rates and availability. They are also the days chains are most crowded, so a completion on one of them is the most likely to run late into the afternoon.",
          "If the date is yours to choose, midweek and mid-month gives you the most room. If it is not, book the van for the whole day and read our guide to [removal company waiting charges](/moving-guides/removal-company-waiting-charges/) before you sign the quote.",
        ],
      },
    ],
    related: [
      { label: "Keys delayed on moving day", href: "/moving-guides/keys-delayed-moving-day/" },
      { label: "What size van do I need?", href: "/moving-guides/what-size-van-do-i-need-for-my-move/" },
      { label: "How much does a man and van cost in Manchester?", href: "/moving-guides/how-much-does-a-man-and-van-cost-in-manchester/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "GOV.UK: home buying and selling reform roadmap", href: "https://www.gov.uk/government/consultations/home-buying-and-selling-reform/outcome/home-buying-and-selling-reform-roadmap" },
      { label: "GOV.UK: Renters' Rights Act overview for tenants", href: "https://www.gov.uk/guidance/renters-rights-act-overview-for-tenants" },
    ],
    faqs: [
      {
        q: "How long does it take to move house from offer to completion?",
        a: "Around 120 days on average, according to the government's June 2026 home buying reform roadmap, which also says the journey is around 60% longer than in 2007.",
      },
      {
        q: "How long between exchange and completion?",
        a: "Under the Standard Conditions of Sale, twenty working days after the contract unless the parties agree otherwise. Many buyers and sellers agree a shorter gap.",
      },
      {
        q: "How many house sales fall through?",
        a: "The government's June 2026 roadmap says around one in three transactions fall through.",
      },
      {
        q: "How much notice do I give to leave a rented home in England?",
        a: "From 1 May 2026, two months' notice in writing, given on the day the rent is due or the day before. A landlord usually has to give four months.",
      },
      {
        q: "How long does the moving day itself take?",
        a: "A boxed-up flat is usually a few hours. One comparison site estimates six to seven hours for a two bedroom home and ten to twelve hours or more for four or more rooms.",
      },
      {
        q: "Is completion day the same as moving day?",
        a: "It usually is, because completion day is the first day you can get into the new home. Some buyers book the move a day later to give themselves room if the keys run late.",
      },
    ],
  },
  {
    slug: "what-removal-companies-wont-move",
    title: "What Removal Companies Won't Move | Frank's Van and Man Manchester",
    h1: "What Removal Companies Won't Move",
    metaDescription:
      "The items removal firms refuse and why: fuel, gas and paint, valuables, plants and food, the jobs removers do not normally do, and where refused items go in Greater Manchester.",
    updated: "2026-10-07",
    answer:
      "Removal firms refuse anything flammable or pressurised, such as gas bottles, petrol, paint and aerosols, and most published terms also leave cash, jewellery, important documents, plants, perishable food and animals to you. The hazardous list has a legal reason: the exemption that lets you carry fuel in your own car does not cover someone moving goods for another person. Sort those items before the day, and tell the crew about anything unusual when you book.",
    sections: [
      {
        h2: "Fuel, Gas and Anything That Burns",
        body: [
          "Government guidance on carrying dangerous goods by road has an exemption for private individuals: goods packaged for retail sale and intended for their personal or domestic use or their leisure or sporting activities. Where those goods are flammable liquids in refillable containers, the total must not exceed 60 litres per container and 240 litres per vehicle.",
          "That exemption is for you carrying your own things. The guidance is explicit that the separate exemption for carrying goods to a place of work applies only to a worker carrying them for immediate use by that worker, and would not apply to a driver delivering goods for use by someone else. A crew moving your mower fuel and patio heater gas is carrying goods for someone else, which is why removal firms refuse them.",
        ],
        bullets: [
          "Gas bottles, full or empty, including camping and barbecue gas.",
          "Petrol, diesel and the fuel left in a mower or strimmer.",
          "Paint, paint thinners, oils and garden or cleaning chemicals.",
          "Aerosols and anything else marked flammable or under pressure.",
        ],
        outro: [
          "Drain the mower, use up or return the gas, and either move the rest in your own car within the private limits or dispose of it before the day.",
        ],
      },
      {
        h2: "Things Most Firms Leave to You",
        body: [
          "Published removal terms are strikingly similar on what they exclude. Alongside the hazardous list they usually leave out money, jewellery, deeds and important documents, and collections such as stamps or coins; plants; perishable and frozen food; and live animals. Several also list firearms.",
          "None of that means the item cannot travel. It means it travels with you. The [packing service](/services/packing-services/) page sets out the bag that should go in your car rather than the van: passports, keys, medication and chargers. Pets and plants go the same way, and a freezer should be run down and defrosted the day before rather than moved full.",
        ],
      },
      {
        h2: "Jobs Removers Do Not Normally Do",
        body: [
          "The British Association of Removers' Code of Practice, re-approved in September 2026, requires members to point out the services a customer might expect but which would not normally be provided. Its list is disconnecting and reconnecting kitchen and household appliances, taking down and rehanging curtains, clearing out cellars, lofts and attics, dismantling and rebuilding bedroom and kitchen furniture, children's climbing frames, greenhouses, garden sheds and planters, and looking after plants.",
          "Some of those are things we do as a matter of course on a man and van job. We [take apart and rebuild beds, wardrobes and desks](/services/furniture-dismantling/) so they fit through the door, and we [clear lofts and garages](/services/rubbish-removal/) as part of a move or on their own. Gas and plumbing work is different: a gas cooker needs a Gas Safe engineer, and a washing machine should be disconnected and drained before the van arrives.",
        ],
      },
      {
        h2: "Where the Refused Items Go in Greater Manchester",
        body: [
          "Recycle for Greater Manchester says gas bottles must never go in a household bin because they may explode if crushed. Take them to a recycling centre, or have them refilled or returned to the supplier. Liquid paint must not be poured down the drain: brush a small amount onto scrap paper or cardboard to dry, or mix a larger amount with dry soil, sand or sawdust until it hardens, after which it can go in the household bin.",
          "Usable paint can be donated at the 10 Renew paint donation points at recycling centres across Greater Manchester, or through Community RePaint, which has locations in Bolton, Rochdale, Moss Side and Wythenshawe. Empty paint cans go to your nearest household waste recycling centre. If you are taking a carload rather than a van, no permit is needed; a van, including a hire van, needs a free permit applied for in advance.",
        ],
      },
      {
        h2: "Tell the Crew Before the Day",
        body: [
          "The BAR code requires members to give a fixed price written quotation with a clear description of the work. That only works if the description is right, and the most common surprise on moving day is an item nobody mentioned: a piano in the back room, a shed full of tools, or a garage shelf of paint tins.",
          "List anything heavy, awkward, valuable or hazardous when you ask for a price. The crew can then plan for it, refuse it in good time so you can make other arrangements, or tell you how it should be prepared, rather than leaving it on the pavement on the day.",
        ],
      },
    ],
    related: [
      { label: "Packing services", href: "/services/packing-services/" },
      { label: "Furniture dismantling and assembly", href: "/services/furniture-dismantling/" },
      { label: "Damage during a house move", href: "/moving-guides/damage-during-house-move/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "GOV.UK: carriage of fuel by private individuals", href: "https://www.gov.uk/government/publications/carriage-of-dangerous-goods-guidance-note-23/carriage-by-private-individuals-of-diesel-un1202-petrol-un1203-and-kerosene-un1223-by-road" },
      { label: "Recycle for Greater Manchester: gas bottles", href: "https://recycleforgreatermanchester.com/recycling-guide/gas-bottles/" },
    ],
    faqs: [
      {
        q: "What will removal companies not move?",
        a: "Anything flammable or pressurised, such as gas bottles, petrol, paint and aerosols, and in most published terms also cash, jewellery, important documents, plants, perishable food and animals, which travel with you instead.",
      },
      {
        q: "Will removal companies move gas bottles?",
        a: "Generally no. The government's private-individual exemption covers you carrying your own goods, and the guidance says the work exemption would not apply to a driver delivering goods for use by someone else.",
      },
      {
        q: "Can I move petrol in my own car?",
        a: "Within limits. For flammable liquids in refillable containers carried by a private individual, the total must not exceed 60 litres per container and 240 litres per vehicle.",
      },
      {
        q: "Will removers move my plants?",
        a: "Many exclude plants in their terms, and the BAR code lists looking after plants among services not normally provided. Move them in your own car where you can.",
      },
      {
        q: "How do I get rid of old paint in Manchester?",
        a: "Never down the drain. Dry small amounts on cardboard or harden larger amounts with soil, sand or sawdust, then bin it. Usable paint can go to a Renew paint donation point or Community RePaint.",
      },
      {
        q: "Do removers disconnect washing machines and cookers?",
        a: "Not normally. The BAR code lists disconnecting and reconnecting appliances among services removers do not usually provide. Gas cookers need a Gas Safe engineer.",
      },
    ],
  },
  {
    slug: "damage-during-house-move",
    title: "Damage During a House Move | Frank's Van and Man Manchester",
    h1: "Damage During a House Move | What Happens and How to Claim",
    metaDescription:
      "What to do if a removal company damages your furniture: report deadlines, per-item limits, your own home insurance, what the trade ombudsman will not handle, and small claims.",
    updated: "2026-10-07",
    answer:
      "Report the damage to the firm in writing straight away, with photos, because removal contracts set short deadlines: one published contract allows 7 days from delivery. Unless you declared a value, liability is often capped per item, at £50 per item in the same contract. The firm must carry out the move with reasonable care and skill. If it will not pay, check your home insurance, and a small claim costs from £35 to issue with free mediation for claims up to £10,000.",
    sections: [
      {
        h2: "Report It in Writing, Quickly",
        body: [
          "The single most important thing is the deadline. The British Association of Removers' Code of Practice requires members to draw your attention to the limits of liability and the time limit for making claims in their terms, and those limits are short. One published removals contract requires you to notify any loss or damage within 7 days of delivery, unless the firm agrees to extend it.",
          "So check the furniture as it comes off the van, photograph anything damaged where it stands, keep the damaged item rather than throwing it away, and send the firm a written message the same day. On our own moves we ask for the same: tell us as soon as you notice it and keep the item, so we can [make the claim under our cover](/insurance-and-compliance/).",
        ],
        bullets: [
          "Photograph the damage before anything is moved or repaired.",
          "Keep the damaged item and any packaging it came in.",
          "Report it in writing on the day, even if you are not sure of the cost yet.",
        ],
      },
      {
        h2: "What the Firm Is Responsible For",
        body: [
          "Under the Consumer Rights Act 2015, a trader must perform a service with reasonable care and skill, and a contract term cannot exclude that duty. The Act also says a trader can never exclude or restrict liability for death or personal injury resulting from negligence, and that agreeing to or knowing about such a term does not mean you accepted the risk.",
          "Limits on how much a firm pays for damaged goods are a different matter. They are common, they are not automatically void, and whether a particular limit is fair depends on the contract. The practical answer is to read the liability clause before you book, not after something breaks.",
        ],
      },
      {
        h2: "Per-Item Limits and Declared Values",
        body: [
          "Most removal contracts limit what they pay unless you declare a value. In one published contract, if no value is declared the firm's liability is limited to a maximum of £50 per item, and an item is defined as any one article, suite, pair, set, complete case, package, carton or other container.",
          "That definition matters. Under it, a packed carton of china is one item, worth £50 however many plates are inside, and a three piece suite is one item too. If you own anything worth more than the per-item limit, declare its value when you book and ask what it costs to cover it properly. If you are packing fragile things yourself, that is also when to ask whether owner-packed boxes are covered at all; our [packing service](/services/packing-services/) is one way round the question.",
        ],
      },
      {
        h2: "Your Own Home Insurance",
        body: [
          "Some contents policies include cover while you move, but the detail matters. Direct Line's home insurance policy, for example, pays for loss of or damage to contents while they are being moved from your home to another home, where the cause is one listed in its core cover or accidental damage sections, and covers contents in temporary storage for up to 72 hours.",
          "The same policy will not pay for damage to china, glass, earthenware or other fragile items, or bikes, during the move. Every insurer is different, so read the moving home section of your own policy before the day, and if fragile items are excluded, decide whether to declare them to the removal firm or move them yourself.",
        ],
      },
      {
        h2: "When the Trade Body Cannot Help",
        body: [
          "BAR members offer independent dispute resolution, but it is not the route for a damage claim. BAR's own consumer guide, published in August 2026, says otherwise: its ombudsman will not consider a claim for compensation for damage to goods during the move, damage due to alleged poor packing, or a dispute about the adequacy of an insurance cover limit such as £40 per box.",
          "Those are insurance matters and go through the firm's insurer. The ombudsman does handle other complaints about members, and those have to be referred within 12 months of the move. Our guide to a [man and van against a removals company](/moving-guides/man-and-van-vs-removals-company/) covers what BAR membership does and does not add.",
        ],
      },
      {
        h2: "Small Claims as the Last Step",
        body: [
          "If the firm will not pay and there is no insurance route, the county court small claims track is the last step. On GOV.UK's current fees, issuing a claim costs £35 for claims up to £300, rising to £455 for claims between £5,000.01 and £10,000.",
          "If your claim is £10,000 or less and the firm disputes it, you will be told you must attend mediation, which is free and takes up to an hour by phone. You have six years from the move to bring a claim for breach of contract, but the sooner you act the easier the evidence is to find.",
        ],
      },
    ],
    related: [
      { label: "Insurance and compliance", href: "/insurance-and-compliance/" },
      { label: "Removal company not turned up", href: "/moving-guides/removal-company-not-turned-up/" },
      { label: "What removal companies won't move", href: "/moving-guides/what-removal-companies-wont-move/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "Consumer Rights Act 2015, section 65", href: "https://www.legislation.gov.uk/ukpga/2015/15/section/65" },
      { label: "GOV.UK: court fees for a money claim", href: "https://www.gov.uk/make-court-claim-for-money/court-fees" },
    ],
    faqs: [
      {
        q: "What should I do if a removal company damages my furniture?",
        a: "Photograph it, keep the item and report it to the firm in writing the same day. Removal contracts often set a short deadline, such as 7 days from delivery.",
      },
      {
        q: "Is a removal company liable for damage?",
        a: "It must carry out the move with reasonable care and skill under the Consumer Rights Act, but most contracts limit what they pay per item unless you declared a value. One published contract caps it at £50 per item.",
      },
      {
        q: "Does home insurance cover damage during a house move?",
        a: "Often, with conditions. Direct Line's policy, for example, covers contents being moved to another home and up to 72 hours in storage, but not china, glass or other fragile items. Check your own policy.",
      },
      {
        q: "Will the BAR ombudsman deal with a damage claim?",
        a: "No. BAR's August 2026 consumer guide says its ombudsman will not consider claims for compensation for damaged goods, poor packing or the adequacy of cover limits. Those go through the firm's insurer.",
      },
      {
        q: "How much does it cost to make a small claim?",
        a: "From £35 for claims up to £300 to £455 for claims between £5,000.01 and £10,000. Disputed claims of £10,000 or less go to free mediation first.",
      },
      {
        q: "What if the removal company damaged my walls or doors?",
        a: "Report it the same way, with photos taken before any repair. Damage to the property is usually covered by the firm's public liability insurance rather than its goods in transit cover.",
      },
    ],
  },
  {
    slug: "moving-house-in-the-rain",
    title: "Moving House in the Rain | Frank's Van and Man Manchester",
    h1: "Moving House in the Rain",
    metaDescription:
      "How often it rains on a Manchester move, keeping mattresses, sofas and electricals dry, protecting floors, and what your insurance says about bad weather.",
    updated: "2026-10-08",
    answer:
      "Rain rarely stops a move, but it changes how one is done: floors get covered, mattresses and sofas get wrapped, electricals stay dry and nothing is left on the pavement. Around Manchester it is worth planning for. The Met Office station at Woodford, in Stockport, averages about 156 days a year with at least 1mm of rain, and the driest months for a move are in spring.",
    sections: [
      {
        h2: "How Often It Rains on a Manchester Move",
        body: [
          "The Met Office publishes long-term averages for Woodford, in Stockport, the closest of its listed stations to south Manchester. Over 1991 to 2020 it averaged 868.4mm of rain a year and 156.49 days with 1mm or more. December is the wettest month at 96.98mm and has the most rain days, 15.70. March is the driest at 52.53mm, and May and April have the fewest rain days, 10.84 and 10.96.",
          "The hills to the north are wetter. Rochdale averaged 1,197.22mm and 170.75 rain days a year over the same period. So a spring move in south Manchester has the best odds of staying dry, and any move in the north of the county should assume a shower at some point. The Met Office publishes the full monthly table for Woodford.",
        ],
        bullets: [
          "Driest months for a move: March, April and May.",
          "Wettest: October to January, with December the worst.",
          "Check the Met Office warnings and the GOV.UK flood check the evening before.",
        ],
      },
      {
        h2: "Mattresses, Sofas and Anything Soft",
        body: [
          "Upholstery and mattresses soak up rain and are slow to dry out. Wrap mattresses in plastic covers before they leave the bedroom, keep sofas wrapped in blankets and covers between the door and the van, and load them from the doorstep straight in rather than staging them on the pavement.",
          "A soaked mattress is also a disposal problem. Manchester City Council's bulky collection will not take items that become too heavy after being left out in the rain, and gives mattresses as the example. If something soft is not coming with you, keep it under cover until it goes, or have it [taken away in the van](/services/rubbish-removal/) the same day.",
        ],
      },
      {
        h2: "Floors, Doorways and Slips",
        body: [
          "The Health and Safety Executive's guidance on slips makes a simple point that matters on a wet moving day: if rainwater gets onto a smooth surface inside or outside a building, it may create a slip hazard, and good entrance design such as canopies can help. A hallway of laminate or tiles can become the riskiest part of the route once the crew has walked in from the street a dozen times.",
          "So the floor gets covered before the first item moves, at both ends. Door and floor protection is part of a [house removal](/services/house-removals/) with us as standard, and on a wet day it matters more than anything else on the list. Keep a towel and a mat at the door, and leave the porch clear so the crew is not putting things down outside.",
        ],
      },
      {
        h2: "Electricals and Boxes",
        body: [
          "Televisions, computers and anything with a plug travel best in their original boxes or wrapped and bagged, and they go in the van early and deep, away from the doors. If an appliance does get properly soaked, Electrical Safety First's advice for flood-damaged appliances is not to use it until a registered electrician has checked it, and that is the safe rule to follow.",
          "Cardboard boxes are fine in a shower but not left standing in one. Close and tape the tops, stack them inside the door rather than on the path, and use plastic crates for anything you cannot afford to get wet, such as paperwork and photographs.",
        ],
      },
      {
        h2: "What Your Insurance Says About Bad Weather",
        body: [
          "Contents insurance can cover a move, but the wording is narrow. One council tenants' contents policy, for example, covers accidental loss or damage to contents while they are being moved by a professional removal contractor directly between the old home and the new one, which leaves open what happens to things you move yourself.",
          "Storm cover is narrower still. In April 2025 Which? examined 133 policy documents from 67 insurers and found that 20% contained a potentially unfair definition of storm, and that over half of those only covered damage where high winds were involved. Read the storm and removal sections of your own policy before moving day.",
        ],
      },
    ],
    related: [
      { label: "House removals in Manchester", href: "/services/house-removals/" },
      { label: "How long does moving house take?", href: "/moving-guides/how-long-does-moving-house-take/" },
      { label: "Damage during a house move", href: "/moving-guides/damage-during-house-move/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "Met Office: Woodford climate averages", href: "https://www.metoffice.gov.uk/research/climate/maps-and-data/location-specific-long-term-averages/gcqrrn04p" },
      { label: "Which?: storm definitions in home insurance", href: "https://www.which.co.uk/news/article/does-your-home-insurance-define-storms-unfairly-at8wa7q2inFI" },
    ],
    faqs: [
      {
        q: "Can you move house in the rain?",
        a: "Yes. Rain changes how a move is done rather than whether it happens: floors are covered, soft items are wrapped and loaded straight in, and nothing waits on the pavement.",
      },
      {
        q: "How often does it rain in Manchester?",
        a: "The Met Office station at Woodford averaged 156.49 days a year with 1mm of rain or more over 1991 to 2020, and 868.4mm a year in total. Rochdale, in the north of the county, averaged 1,197.22mm.",
      },
      {
        q: "What is the driest month to move house in Manchester?",
        a: "March is the driest month at Woodford by rainfall, at 52.53mm, and May and April have the fewest rain days. December is the wettest.",
      },
      {
        q: "How do I keep a mattress dry on moving day?",
        a: "Put it in a plastic mattress cover before it leaves the bedroom and load it straight from the door into the van. A soaked mattress is heavy, slow to dry and, in Manchester, may be refused by the council's bulky collection.",
      },
      {
        q: "Does insurance cover rain damage during a move?",
        a: "It depends on your policy. Some contents policies cover goods moved by a professional removal contractor, and storm definitions vary: Which? found 20% of 133 policies had a potentially unfair one.",
      },
      {
        q: "Should I cancel my move if it is raining?",
        a: "Usually not. Unless there is a Met Office warning or flooding on the route, a wet move is just a slower and more careful one.",
      },
    ],
  },
  {
    slug: "will-my-sofa-fit",
    title: "Will My Sofa Fit Through the Door? | Frank's Van and Man Manchester",
    h1: "Will My Sofa Fit Through the Door | How to Measure It",
    metaDescription:
      "How to check a sofa will fit: the diagonal depth measurement, how wide UK doors are, why new Greater Manchester homes are built wider, and what to do if it does not fit.",
    updated: "2026-10-08",
    answer:
      "Measure the sofa's diagonal depth, not just its depth, and compare it with the clear width of the narrowest door and turn on the way in. If the diagonal depth is less than the clear width, the sofa can usually be tipped on its back and turned through. New entrance doors in England must give at least 775mm of clear width, and new homes in Greater Manchester are built to a wider standard, but older terraces can be tighter.",
    sections: [
      {
        h2: "The Measurement That Matters Is Diagonal Depth",
        body: [
          "A sofa goes through a door on its back or on its end, not the way it sits in the room, so its depth is the wrong number. Darlings of Chelsea's fitting guide sets out the method: take the cushions off, lay a straight edge against the most prominent parts of the back and the arm, then measure from that line to the rear corner of the sofa. That is the diagonal depth.",
          "The rule in the same guide is that the diagonal depth must be less than the entry width, and the sofa's width must be less than either the door height or the clear space beyond the door. Loaf's guide adds the other way in: if the sofa will not tip through, a crew can try carrying it upright, which works if the door frame is taller than the sofa is long.",
        ],
        bullets: [
          "Measure the sofa's width, height, depth and diagonal depth.",
          "Measure the clear width and height of every door on the route, not just the front door.",
          "Measure the hallway beyond each door, because that is where the sofa has to turn.",
        ],
      },
      {
        h2: "How Wide UK Doors Actually Are",
        body: [
          "Building regulations set minimums for new homes, and they are measured as clear opening width, not the size of the door leaf. Approved Document M measures it from the inside face of the door when open to the inside edge of the frame or stop, which is always less than the door itself. Under the basic standard an entrance door must give at least 775mm, and a standard 826mm door leaf is deemed to provide that.",
          "Internal doors and corridors are paired: a 750mm door needs a 900mm corridor when you approach it head-on, or 1,200mm when you approach it from the side, while from the side a 775mm door needs a 1,050mm corridor and an 800mm door a 900mm one. The stricter accessible and adaptable standard, known as M4(2), raises the entrance door to 850mm.",
        ],
      },
      {
        h2: "New Greater Manchester Homes Are Built Wider",
        body: [
          "There is a local twist. Places for Everyone, the joint development plan for nine Greater Manchester districts, requires all new dwellings to meet the nationally described space standards and to be built to the accessible and adaptable M4(2) standard, unless specific site conditions make that impracticable. That means wider entrance doors and wider hallways in homes approved under the plan.",
          "The catch is that it only applies to [new homes](/moving-guides/moving-into-a-new-build-in-manchester/). An older terrace or semi was built long before either standard, and its front door and the turn at the bottom of the stairs are the usual tight spots. If you are moving from a new build into an older house, measure the old house, not the new one.",
        ],
      },
      {
        h2: "When It Does Not Fit",
        body: [
          "There are usually options before giving up. Loaf says its sofa legs can be removed, with standard legs between 3.5cm and 12cm tall, and some of its models have removable arms. Taking off the legs, the arms or the door itself is often the difference, and it is exactly what our [furniture dismantling service](/services/furniture-dismantling/) does.",
          "Buy before you measure and it can get expensive. SCS's terms say a redelivery charge applies where products have to be redelivered because of access problems, and Sofas & Stuff offers a £59 access check while making clear the customer remains responsible for access. A sofa made to your specification is also outside the usual 14-day right to cancel, because the Consumer Contracts Regulations exclude goods made to the consumer's specifications.",
        ],
        outro: [
          "If you are buying second-hand, measure before you agree to collect. Our [furniture delivery service](/services/furniture-delivery/) collects sofas from shops and private sellers, and we would rather know the door width before the van goes than after.",
        ],
      },
    ],
    related: [
      { label: "Furniture dismantling and assembly", href: "/services/furniture-dismantling/" },
      { label: "Furniture and single item delivery", href: "/services/furniture-delivery/" },
      { label: "How to prepare for a flat move", href: "/moving-guides/how-to-prepare-for-a-flat-move/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "GOV.UK: Approved Document M, volume 1", href: "https://assets.publishing.service.gov.uk/media/5a7f8a82ed915d74e622b17b/BR_PDF_AD_M1_2015_with_2016_amendments_V3.pdf" },
      { label: "GMCA: Places for Everyone joint development plan", href: "https://www.greatermanchester-ca.gov.uk/media/2drduk0t/places-for-everyone-joint-development-plan-dec24.pdf" },
    ],
    faqs: [
      {
        q: "How do I know if my sofa will fit through the door?",
        a: "Measure the sofa's diagonal depth with the cushions off and compare it with the clear width of the narrowest door on the route. If the diagonal depth is smaller, the sofa can usually be tipped through.",
      },
      {
        q: "How wide is a standard front door in the UK?",
        a: "For new homes in England, an entrance door must give at least 775mm of clear opening width under Approved Document M, and a standard 826mm door leaf is deemed to provide it. The stricter M4(2) standard requires 850mm.",
      },
      {
        q: "Are new build homes in Manchester easier for sofas?",
        a: "Usually. Places for Everyone requires new homes in the plan area to be built to the M4(2) accessible standard unless site conditions make it impracticable, which means wider doors and hallways than older terraces.",
      },
      {
        q: "What if my sofa does not fit?",
        a: "Try removing the legs, the arms or the door first. Some sofas have removable legs or arms, and a crew can often carry a sofa upright if the door frame is taller than the sofa is long.",
      },
      {
        q: "Can I return a sofa that does not fit?",
        a: "It depends. Retailers can charge for redelivery where access is the problem, and made-to-order sofas are outside the usual 14-day cancellation right because they are made to your specification.",
      },
      {
        q: "Will you take a sofa apart to get it in?",
        a: "Where it is built to come apart, yes. We remove legs, arms and doors as part of the move and put them back once the sofa is in the room.",
      },
    ],
  },
  {
    slug: "how-many-moving-boxes",
    title: "How Many Moving Boxes Do I Need? | Frank's Van and Man Manchester",
    h1: "How Many Boxes Do I Need to Move House | Counts by Home Size",
    metaDescription:
      "How many boxes you need to move house, by home size, why moving kits run short, how heavy a box should be, and what to do with the cardboard in Manchester.",
    updated: "2026-10-09",
    answer:
      "As a rough guide, Pickfords' published estimates are 10 to 15 boxes for a studio, 15 to 23 for a one bedroom flat, 23 to 40 for a two bedroom house and 40 to 65 for a three bedroom house. Moving kits sold for a one or two bedroom home often hold far fewer: Macfarlane's has 15. Buy a kit, count as you pack, top up the difference, and keep heavy things in small boxes.",
    sections: [
      {
        h2: "Box Counts by Home Size",
        body: [
          "Pickfords publishes a box estimate by home size and splits it by box size, which is the more useful part. Its figures are a starting point, not a promise: a minimalist two bedroom flat and a two bedroom house with a full loft are very different jobs.",
        ],
        bullets: [
          "Studio flat: 10 to 15 boxes.",
          "One bedroom flat: 15 to 23 boxes, of which 6 to 10 small, 6 to 8 medium and 3 to 5 large.",
          "Two bedroom house: 23 to 40 boxes, of which 10 to 15 small, 10 to 15 medium and 5 to 10 large.",
          "Three bedroom house: 40 to 65 boxes, with 15 to 25 each of small and medium.",
        ],
        outro: [
          "Notice that the small and medium boxes make up most of the count. That is deliberate: they are the sizes that stay liftable when they are full.",
        ],
      },
      {
        h2: "Why Moving Kits Run Short",
        body: [
          "Box kits are sold by home size, and they are usually smaller than the estimates. Macfarlane Packaging's kit for a one to two bedroom house contains 15 boxes: 5 small at 381 by 381 by 203mm, 7 medium at 406mm square, and 3 large at 610 by 457 by 457mm. Against Pickfords' estimate of 15 to 40 boxes for the same homes, that covers the bottom of the range.",
          "So treat a kit as the first delivery rather than the whole order. Start with the rooms that need the most small boxes, usually the books and the kitchen, and you will know within a day how many more you need.",
        ],
      },
      {
        h2: "Heavy Things Go in Small Boxes",
        body: [
          "Pickfords suggests fill weights of up to 5kg for a small box, 8kg for a medium and 10kg for a large. The reason is the person carrying it. The Health and Safety Executive's guidance on manual handling is clear that the law does not set specific weight limits, and that its own guideline figures are not safe limits for lifting and carrying. The highest figures in its lifting guidelines are 25kg for men and 16kg for women.",
          "A large box full of books can pass those figures. Books, tins, tools and records go in small boxes; duvets, cushions and lampshades go in the large ones. If you would rather not do the kitchen yourself, our [packing service](/services/packing-services/) can take the part of the house that takes longest and breaks most easily.",
        ],
        bullets: [
          "Small boxes: books, tins, tools, paperwork, records.",
          "Medium boxes: kitchenware, toys, shoes, small appliances.",
          "Large boxes: bedding, cushions, lampshades and other light, bulky things.",
        ],
      },
      {
        h2: "What to Do With the Cardboard in Manchester",
        body: [
          "Once you have unpacked, Recycle for Greater Manchester's advice for Manchester households is that cardboard goes in the paper and card bin, flattened to save space. Cardboard can also go to a household waste recycling centre, though Manchester's Reliance Street site is closed for major improvement works and is due to reopen in early 2027.",
          "A full house of boxes will not fit in one bin collection. Flatten and stack them somewhere dry, give good ones away to the next person moving, or have them taken in the van on the way out. Taking them to a recycling centre in a hired van needs a permit, one of the [self-drive rules](/services/loading-unloading/) that catch people out.",
        ],
      },
    ],
    related: [
      { label: "Packing services", href: "/services/packing-services/" },
      { label: "What size van do I need?", href: "/moving-guides/what-size-van-do-i-need-for-my-move/" },
      { label: "Moving house in the rain", href: "/moving-guides/moving-house-in-the-rain/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "HSE: manual handling at work (INDG143)", href: "https://www.hse.gov.uk/pubns/indg143.pdf" },
      { label: "Recycle for Greater Manchester: Manchester recycling", href: "https://recycleforgreatermanchester.com/recycling-in-your-area/manchester/" },
    ],
    faqs: [
      {
        q: "How many boxes do I need for a one bedroom flat?",
        a: "Pickfords estimates 15 to 23 boxes for a one bedroom flat: 6 to 10 small, 6 to 8 medium and 3 to 5 large.",
      },
      {
        q: "How many boxes do I need for a three bedroom house?",
        a: "Pickfords estimates 40 to 65 boxes for a three bedroom house, with 15 to 25 each of small and medium boxes.",
      },
      {
        q: "Is a moving kit enough?",
        a: "Often not. Macfarlane's kit for a one to two bedroom house has 15 boxes, which is the bottom of Pickfords' 15 to 40 estimate for those homes. Treat a kit as a starting point.",
      },
      {
        q: "How heavy should a moving box be?",
        a: "Pickfords suggests up to 5kg for a small box, 8kg for a medium and 10kg for a large. HSE's guideline figures for lifting go no higher than 25kg for men and 16kg for women, and HSE says they are not safe limits.",
      },
      {
        q: "Where do moving boxes go in Manchester?",
        a: "In the paper and card bin, flattened, or to a household waste recycling centre. Reliance Street is closed for improvement works until early 2027.",
      },
      {
        q: "What should go in small boxes?",
        a: "Anything heavy for its size: books, tins, tools, paperwork and records. Large boxes are for light, bulky things like bedding and cushions.",
      },
    ],
  },
  {
    slug: "moving-out-rental-checklist",
    title: "Moving Out of a Rental Checklist | Frank's Van and Man Manchester",
    h1: "Moving Out of a Rental Checklist for England",
    metaDescription:
      "A moving out checklist for renters in England under the 2026 rules: notice and rent, what a landlord can charge when you leave, getting the deposit back, and clearing out.",
    updated: "2026-10-09",
    answer:
      "Give notice in writing, keep paying rent until the tenancy ends, then leave the home as you found it and agree the deposit. Since 1 May 2026 a landlord cannot charge you more than the rent they would have received if you leave without full notice, and once you both agree how much deposit comes back, it must be returned within 10 days.",
    sections: [
      {
        h2: "Notice and Rent",
        body: [
          "Private tenancies agreed in England from 1 May 2026 are rolling, and you end one by giving [two months' notice in writing](/moving-guides/how-long-does-moving-house-take/), on the day the rent is due or the day before. Two points catch people out. You keep paying rent during the notice period, right up to the day the tenancy ends. And if you change your mind after giving notice, you can only stay if your landlord agrees in writing.",
          "The government's old \"How to rent\" guide was withdrawn on 1 May 2026. The current guidance is GOV.UK's guide to assured periodic tenancies for tenants.",
        ],
      },
      {
        h2: "What Your Landlord Can Charge When You Leave",
        body: [
          "The government's guidance on tenancy fees, published on 1 May 2026, sets out what can and cannot be charged. If you leave without giving the right notice, the charge cannot be more than the rent the landlord would have received had you given the right amount of notice. If you lose a key, the landlord can recover the cost of replacing it, but must give you written evidence that the cost is reasonable.",
          "Late rent has limits too. A fee can only be charged once rent is at least two weeks overdue, and the maximum rate is 3% above the Bank of England's base rate, applied only to the overdue amount. Anything outside those rules can be challenged before it comes out of your deposit.",
        ],
      },
      {
        h2: "Getting Your Deposit Back",
        body: [
          "Your deposit should be protected in one of three government-backed schemes: the Deposit Protection Service, mydeposits or the Tenancy Deposit Scheme. Once you and your landlord agree how much you will get back, it must be returned within 10 days.",
          "If you cannot agree, the scheme offers a free dispute resolution service. Using it is optional and both of you have to agree to it, but if you do, the decision on the deposit is final, so the evidence matters. The checklist below is the evidence to collect.",
        ],
        bullets: [
          "Photograph every room, the inside of the oven and fridge, and any marks, on the last day.",
          "Take meter readings, with photos, and send them to the suppliers.",
          "Return every key you were given, and get a receipt or a message confirming it.",
          "Compare the home with the check-in inventory, room by room.",
          "Send your forwarding address to the landlord in writing.",
        ],
      },
      {
        h2: "Clearing the Last Things",
        body: [
          "Anything left behind is something a landlord may charge to clear. Manchester City Council offers one free bulky collection a year of up to three items, but it needs booking ahead and the items have to be on the pavement by 7am on the day, which may not fit the last day of a tenancy.",
          "If the timing is tight, a [clearance in the van](/services/rubbish-removal/) on moving day takes the last things away at the same time as the move. If there is a wardrobe or a bed frame that has to come apart to get out, we can [take it apart](/services/furniture-dismantling/) as part of the same job, so the room is empty when the landlord walks in.",
        ],
      },
    ],
    related: [
      { label: "How long does moving house take?", href: "/moving-guides/how-long-does-moving-house-take/" },
      { label: "Keys delayed on moving day", href: "/moving-guides/keys-delayed-moving-day/" },
      { label: "Student moves in Manchester", href: "/services/student-moves/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "GOV.UK: fees you can charge as part of a tenancy", href: "https://www.gov.uk/guidance/fees-you-can-charge-as-part-of-a-tenancy" },
      { label: "GOV.UK: tenancy deposit protection", href: "https://www.gov.uk/tenancy-deposit-protection" },
    ],
    faqs: [
      {
        q: "Do I have to pay rent during my notice period?",
        a: "Yes. GOV.UK's guidance for tenants says you need to continue to pay rent during the notice period before the tenancy ends.",
      },
      {
        q: "Can my landlord charge me for leaving early?",
        a: "Only up to a limit. Under the guidance published on 1 May 2026, the charge cannot be more than the rent the landlord would have received had you given the right notice.",
      },
      {
        q: "How long does my landlord have to return my deposit?",
        a: "Within 10 days of you both agreeing how much you will get back. If you cannot agree, the deposit stays protected and the scheme's free dispute service can decide.",
      },
      {
        q: "Can I change my mind after giving notice?",
        a: "Only if your landlord agrees in writing. Otherwise the tenancy ends on the date your notice runs out.",
      },
      {
        q: "Is the How to rent guide still current?",
        a: "No. GOV.UK withdrew it on 1 May 2026 and points tenants to its guidance on assured periodic tenancies instead.",
      },
      {
        q: "What should I photograph when I move out?",
        a: "Every room, the inside of the oven and fridge, any marks or damage, and the meter readings, all on the last day, so you have evidence if the deposit is disputed.",
      },
    ],
  },
  {
    slug: "moving-house-with-children",
    title: "Moving House With Children | Frank's Van and Man Manchester",
    h1: "Moving House With Children",
    metaDescription:
      "Moving house with children in Manchester: getting an in-year school place, registering with a GP, keeping Child Benefit paid, and running moving day around them.",
    updated: "2026-10-13",
    answer:
      "The paperwork that matters most is the school place. In England you can apply for a place mid-year at any time, and the outcome must reach you in writing within 15 school days. After that, register with a GP, tell HMRC your new address so Child Benefit keeps being paid, and keep the children's own things with you on moving day.",
    sections: [
      {
        h2: "Getting a School Place Mid-Year",
        body: [
          "The School Admissions Code sets the rules for applying outside the normal September round. Parents must not be refused the chance to make an application, or be told they can only go on a waiting list. Once an in-year application is in, the admission authority should aim to tell you the outcome in writing within 10 school days, and must do so within 15. If a place is refused, it must give the reason and explain your right to appeal.",
          "In Manchester, in-year applications go through Manchester City Council. The council's form asks for at least three schools, and children who have moved into the city without a school place have their own priority category. Manchester keeps a child on a school's waiting list for one term only, after which you reapply, so put a reminder in the diary if your first choice is full.",
        ],
        bullets: [
          "Apply as soon as you have the new address, not after you move.",
          "List at least three schools on the Manchester form.",
          "Note the date the waiting list place runs out, and reapply.",
        ],
      },
      {
        h2: "GP and Dentist",
        body: [
          "Registering with a GP is simpler than many people expect. The NHS says adults do not need ID, proof of address or proof of immigration status to register. Children under 16 are usually registered by a parent or guardian on a separate form, and for a child you may be asked for proof of ID and address, such as a birth certificate, and to show you are the parent or guardian.",
          "Keep the birth certificates in the box that travels with you rather than in the van, because they are the documents a new surgery is most likely to ask for. NHS dental treatment is free for children under 18, and for young people under 19 in full-time education.",
        ],
      },
      {
        h2: "Child Benefit and the Other Records",
        body: [
          "HMRC needs to know when you move. Its guidance is direct: if you do not report a change of address and HMRC is not able to contact you, your Child Benefit payments will stop. One change of address service covers Child Benefit along with Income Tax and National Insurance, so it is a single job, and our list of [who to tell when you move house](/moving-guides/who-to-tell-when-you-move-house/) covers the rest.",
          "Free school transport in England depends on the distance between home and school, so a new address can change whether a child qualifies. If your child gets it now, check again with the new council once the move date is fixed.",
        ],
      },
      {
        h2: "Running Moving Day Around Them",
        body: [
          "A moving day with small children goes better with fewer people in the house. If a grandparent or friend can take them for the morning while the crew loads, the job is quicker and the stairs are safer. If they are staying, give them one room that is packed last and loaded last, with their own things in a bag that goes in your car.",
          "At the new house, ask the crew to put the children's beds up first, so bedtime is in a room that looks like theirs. Our [house removals](/services/house-removals/) can include taking beds apart and rebuilding them, and a [packing service](/services/packing-services/) takes the slowest rooms off your hands in the week before. If you are leaving a rented home, sort the [deposit and check-out](/moving-guides/moving-out-rental-checklist/) before the last day, so it is not competing with the children for your attention.",
        ],
      },
    ],
    related: [
      { label: "House removals in Manchester", href: "/services/house-removals/" },
      { label: "Moving out of a rental checklist", href: "/moving-guides/moving-out-rental-checklist/" },
      { label: "Moving house with pets", href: "/moving-guides/moving-house-with-pets/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "GOV.UK: School Admissions Code 2021", href: "https://assets.publishing.service.gov.uk/media/60ebfeb08fa8f50c76838685/School_admissions_code_2021.pdf" },
      { label: "GOV.UK: Child Benefit changes of circumstance", href: "https://www.gov.uk/report-changes-child-benefit/if-your-familys-circumstances-change" },
    ],
    faqs: [
      {
        q: "How do I get a school place if I move mid-year?",
        a: "Make an in-year application. In Manchester it goes to Manchester City Council. Under the School Admissions Code you must be told the outcome in writing within 15 school days, and you cannot be refused the chance to apply.",
      },
      {
        q: "How long does an in-year school application take?",
        a: "The admission authority should aim to notify you within 10 school days and must do so within 15 school days.",
      },
      {
        q: "Do I need proof of address to register my child with a GP?",
        a: "Adults do not need ID or proof of address, but for a child the surgery may ask for proof of the child's ID and address, such as a birth certificate, and for proof that you are the parent or guardian.",
      },
      {
        q: "What happens to Child Benefit if I move?",
        a: "Tell HMRC your new address. If you do not and HMRC cannot contact you, your payments will stop.",
      },
      {
        q: "How long does a Manchester school waiting list last?",
        a: "Manchester keeps a child on a waiting list for one term only, after which you need to reapply.",
      },
      {
        q: "Should the children be there on moving day?",
        a: "It is easier if someone can look after them while the crew loads. If they are there, keep one room for them that is packed and loaded last.",
      },
    ],
  },
  {
    slug: "moving-house-with-pets",
    title: "Moving House With Pets | Frank's Van and Man Manchester",
    h1: "Moving House With Pets",
    metaDescription:
      "Moving house with a dog or cat in Manchester: updating the microchip, asking a landlord for a pet under the 2026 rules, travelling safely and settling in.",
    updated: "2026-10-13",
    answer:
      "Pets travel with you, not in the removal van. The law has two things to say about the move: your pet's microchip details must be kept up to date when you move house, and if you rent in England, from 1 May 2026 you can ask your landlord in writing to keep a pet, and they cannot refuse without a fair reason.",
    sections: [
      {
        h2: "Update the Microchip",
        body: [
          "All dogs in the UK must be microchipped and registered by the time they are 8 weeks old, and in England cats must be microchipped and registered by 20 weeks old, including cats that only stay indoors. You can be fined up to £500 if a dog or cat is not microchipped when it needs to be.",
          "The part that matters on a move is the address. GOV.UK says you are responsible for keeping your pet's microchip information up to date, for example if you move house, by contacting the database company your pet is registered with, and you might be charged a fee. Manchester City Council describes updating the details after a move as a legal requirement.",
        ],
      },
      {
        h2: "Renting With a Pet From May 2026",
        body: [
          "If you are moving into a rented home in England, the rules changed on 1 May 2026. You ask your landlord in writing, describing the animal: what it is, its size and how much room it needs. The landlord has 28 days to respond in writing, and cannot refuse without a fair reason.",
          "GOV.UK gives examples on both sides. Simply disliking pets or worrying about future damage are not fair reasons. An allergy in the household, a home too small for the animal, a freeholder who bans pets or a pet that is illegal to keep may be. Once a landlord agrees, they cannot change their mind. They can claim through your pet insurance if you have it, but cannot claim for the same damage twice.",
        ],
        bullets: [
          "Ask in writing, and describe the pet properly.",
          "Expect a written answer within 28 days.",
          "Keep the landlord's agreement with your tenancy paperwork.",
        ],
      },
      {
        h2: "Travelling on Moving Day",
        body: [
          "Pets go in your car, because [removal firms' terms exclude animals](/moving-guides/what-removal-companies-wont-move/). Highway Code rule 57 says animals in a vehicle should be suitably restrained so they cannot distract you while you drive or injure you, or themselves, if you stop quickly, and gives a seat belt harness, pet carrier, dog cage or dog guard as ways to do it.",
          "While a [house removal](/services/house-removals/) is being loaded, doors are open for hours. Keep a cat shut in one quiet room with a sign on the door, or with a friend for the day, and walk a dog before the crew arrives. A pet that slips out during loading is an entirely avoidable problem.",
        ],
      },
      {
        h2: "Settling Into the New Home",
        body: [
          "Cats Protection advises keeping a cat indoors for at least three weeks after a move, and notes that some cats let out too soon go missing, sometimes finding their way back to their old home. If you are only moving a few streets, the old home is close enough to find, so keep to the full three weeks.",
          "Dogs have new rules to learn too. Manchester's dog control orders, extended in July 2025, require dogs to be kept on a lead on any road or pavement in the city and limit one person to walking four dogs at a time, with a £100 fixed penalty or up to £1,000 on prosecution. Walk the new neighbourhood on the lead for the first weeks while you both learn it.",
        ],
      },
    ],
    related: [
      { label: "What removal companies won't move", href: "/moving-guides/what-removal-companies-wont-move/" },
      { label: "Moving house with children", href: "/moving-guides/moving-house-with-children/" },
      { label: "Moving out of a rental checklist", href: "/moving-guides/moving-out-rental-checklist/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "GOV.UK: get your dog or cat microchipped", href: "https://www.gov.uk/get-your-dog-cat-microchipped" },
      { label: "GOV.UK: if you want a pet to live with you", href: "https://www.gov.uk/assured-periodic-tenancies-tenants/if-you-want-a-pet-to-live-with-you" },
    ],
    faqs: [
      {
        q: "Do I need to update my pet's microchip when I move?",
        a: "Yes. GOV.UK says you are responsible for keeping your pet's microchip details up to date, for example if you move house. Contact the database company your pet is registered with.",
      },
      {
        q: "Can my landlord refuse a pet in 2026?",
        a: "Only with a fair reason. From 1 May 2026 you can ask in writing, the landlord has 28 days to respond, and disliking pets or worrying about future damage are not fair reasons.",
      },
      {
        q: "Can pets go in the removal van?",
        a: "No. Removal firms' terms commonly exclude animals. They travel with you, restrained in the car as Highway Code rule 57 describes.",
      },
      {
        q: "How long should I keep my cat in after moving?",
        a: "Cats Protection advises at least three weeks indoors, because some cats let out too soon go missing or head back to their old home.",
      },
      {
        q: "What is the fine for a dog that is not microchipped?",
        a: "You can be fined up to £500 if your dog or cat is not microchipped when it needs to be.",
      },
      {
        q: "Do I have to keep my dog on a lead in Manchester?",
        a: "On any road or pavement in the city, yes, under Manchester's dog control orders extended in July 2025, which also limit one person to four dogs at a time.",
      },
    ],
  },
  {
    slug: "halls-to-student-house-manchester",
    title: "Halls to a Student House in Manchester | Frank's Van and Man Manchester",
    h1: "Moving From Halls to a Student House in Manchester",
    metaDescription:
      "Moving from halls to a student house in Manchester: when to look, what a landlord can charge before you move in, contract checks, right to rent, council tax and bins under the 2026 rules.",
    updated: "2026-10-22",
    answer:
      "Start looking early, because Manchester Student Homes says the busiest months are October to January and July to August. Before you move in a landlord can ask for a holding deposit of up to one week's rent, a deposit of up to five weeks' rent and, once the contract is signed, usually no more than one month's rent. Get the contract checked, have your right to rent ready, apply for the council tax exemption and learn the bin day in the first week.",
    sections: [
      {
        h2: "When to Start Looking",
        body: [
          "Manchester Student Homes, the universities' housing service, says the busiest house hunting months are normally October to January and July to August. Its advice is to start as soon as possible because the market is competitive, and that if you wait until Easter or the summer you may find it difficult to secure somewhere.",
          "It also asks you to double check, before anyone signs, that your friends still want to live together and nobody is having second thoughts. A house share signed in November for September is a long time to be sure of four other people.",
        ],
        outro: [
          "One 2026 rule is worth knowing here. A landlord can only use the special student ground to take a house back at the end of the academic year if, among other conditions, the tenancy was signed less than six months before the date the tenants could move in.",
        ],
      },
      {
        h2: "What You Can Be Asked to Pay",
        body: [
          "Since 1 May 2026, new private tenancies in England are assured periodic tenancies, and the money rules at the start are tight. A landlord or agent must not accept, ask for or encourage rent before you both sign the tenancy agreement. Between signing and moving in, the most they can usually ask for is one month's rent if you pay monthly, or 28 days' rent if you pay weekly.",
          "Before signing, they can ask for a holding deposit of up to one week's rent to reserve the house, and a tenancy deposit of up to five weeks' rent where the yearly rent is under £50,000. A written advert must give a specific rent, not a range, and a landlord cannot ask or encourage you to offer more.",
        ],
        bullets: [
          "Rent before signing: not allowed.",
          "Rent between signing and moving in: usually up to one month, or 28 days if weekly.",
          "Holding deposit: up to one week's rent.",
          "Tenancy deposit: up to five weeks' rent where the yearly rent is under £50,000.",
          "Rental bidding: banned.",
        ],
        outro: [
          "Manchester Student Homes adds that the ban on rent up front applies even if you do not have a UK guarantor, which matters most for [international students](/student-removals/international-students/) without one.",
        ],
      },
      {
        h2: "Read the Contract Before You Sign",
        body: [
          "Manchester Student Homes says a landlord it accredits should give you at least 24 hours to read the contract in full before you sign, and that you should not feel pressured to sign straight away. Students at its partner institutions can email the contract to it for a free check before signing.",
          "For tenancies from 1 May 2026, GOV.UK requires the landlord to give you written information about the key terms before you sign. Read who is on the tenancy, whether it is joint, and what the rent covers, because a joint tenancy changes how it ends: under the new rules [one tenant's notice](/moving-guides/moving-out-rental-checklist/) can end it for everyone.",
        ],
      },
      {
        h2: "Right to Rent Checks",
        body: [
          "Halls skip this step, because landlords do not need to check tenants in student accommodation. A private house does not. Before a new tenancy starts, the landlord must check every tenant aged 18 and over, even anyone not named on the agreement, and for someone with time-limited permission to be in the UK the check has to happen in the 28 days before the tenancy starts.",
        ],
        outro: [
          "British and Irish students use their passport. Everyone else proves it with a share code from their UKVI account or their original documents. Have it ready before the key day, because a check that is not done is a key that is not handed over.",
        ],
      },
      {
        h2: "Council Tax in a Private House",
        body: [
          "Halls are automatically exempt from council tax. A private house is not, and in Manchester you will usually need to apply for the exemption with your student ID number, your university, your course start and end dates and the address.",
          "Manchester Student Homes points out one gap: a first year student who moves into private accommodation before officially enrolling is liable for council tax for that period. If the house starts in July and you enrol in September, ask how the council will treat the summer before you move.",
        ],
      },
      {
        h2: "Bins in the First Week",
        body: [
          "In halls someone else deals with the rubbish. In a Manchester house it is yours. The blue bin is for paper and card, and bins go out by 7am on collection day, visible from the road; in a terrace they go to the end of the alley nearest the house, outside any gates. Put the wrong things in and the council puts an advice tag on the bin and leaves it unemptied.",
          "Moving in produces a lot of cardboard, and the council's warning to students is that getting rid of items the wrong way can be fly-tipping, with a £400 fine.",
        ],
      },
      {
        h2: "The Move Itself",
        body: [
          "A room in halls is usually one van load, and the run from Fallowfield or the city centre to a house in Withington or Rusholme is short. The awkward part is the dates. The hall contract and the house contract rarely line up, and a [summer retainer](/student-removals/end-of-term/) often holds the house without giving you access.",
          "If there is a gap, the options are home, [storage](/services/student-storage-manchester/) or a friend's spare room. If the dates meet, housemates moving on the same day can share a [student man and van](/services/student-moves/) and split the cost.",
        ],
      },
    ],
    related: [
      { label: "University of Manchester student removals", href: "/student-removals/university-of-manchester/" },
      { label: "Manchester Met student removals", href: "/student-removals/manchester-metropolitan-university/" },
      { label: "End of term student removals", href: "/student-removals/end-of-term/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "Manchester Student Homes: house hunting", href: "https://www.manchesterstudenthomes.com/pages/House%20Hunting" },
      { label: "GOV.UK: assured periodic tenancies, a guide for tenants", href: "https://www.gov.uk/assured-periodic-tenancies-tenants" },
    ],
    faqs: [
      {
        q: "When should I start looking for a student house in Manchester?",
        a: "Manchester Student Homes says the busiest months are October to January and July to August, and advises starting as soon as possible because the market is competitive.",
      },
      {
        q: "How much deposit can a student house landlord ask for?",
        a: "A holding deposit of up to one week's rent, and a tenancy deposit of up to five weeks' rent where the yearly rent is under £50,000.",
      },
      {
        q: "Can a landlord ask for rent up front?",
        a: "Not before you both sign. Between signing and moving in, the most they can usually ask for is one month's rent, or 28 days' rent if you pay weekly. Manchester Student Homes says this applies even without a UK guarantor.",
      },
      {
        q: "Do I need a right to rent check for a student house?",
        a: "Yes. Halls are exempt, but for a private house the landlord must check every tenant aged 18 and over before the tenancy starts.",
      },
      {
        q: "Do students pay council tax in a Manchester house?",
        a: "Not if everyone is a full-time student, but you usually have to apply for the exemption. A first year who moves in before enrolling is liable for that period.",
      },
      {
        q: "Can someone check my contract before I sign?",
        a: "Manchester Student Homes offers free contract checks to students at its partner institutions. Its accredited landlords should give you at least 24 hours to read the contract.",
      },
    ],
  },
  {
    slug: "completion-day-moving-house",
    title: "Completion Day Moving House | Frank's Van and Man Manchester",
    h1: "Completion Day When Moving House | What Happens and When",
    metaDescription:
      "What happens on completion day when you move house in England: the money, keys around lunchtime, timing the van, meter readings, what stays with the house and the Stamp Duty return.",
    updated: "2026-10-30",
    answer:
      "Completion day is when your solicitor sends the rest of the money to the seller's solicitor, the house becomes yours and the keys are released, usually by the estate agent. The date was fixed at exchange, often two to four weeks earlier. The government's home buying guide says keys are often handed over around lunchtime, so a buyer's van is planned for the afternoon and a seller's for the morning. When you arrive, photograph the meters and check that what was sold with the house is there. Your solicitor usually files the Stamp Duty return on the day, and the legal deadline is 14 days.",
    sections: [
      {
        h2: "What Completion Day Is",
        body: [
          "Two dates matter in an English house purchase. Exchange is when buyer and seller swap signed contracts and become legally bound, the buyer pays the deposit, and the completion date is confirmed, often around two to four weeks later. Completion is the day the rest of the money moves and ownership changes hands.",
          "For a [house removal](/services/house-removals/), completion day is the first day you can get into the new home, which is why most people move on it. The government's guide says to tell your removal firm the date between exchange and completion, and to give as much notice as possible.",
        ],
      },
      {
        h2: "The Order of the Day",
        body: [
          "Each step waits for the one before it, and in a chain each sale waits for the money from the sale below it.",
        ],
        bullets: [
          "The buyer's solicitor sends the balance of the price to the seller's solicitor.",
          "The seller moves out and leaves the house empty, unless something else was agreed.",
          "The seller's solicitor confirms the money has arrived and tells the estate agent.",
          "The agent releases the keys, often around lunchtime, and the buyer moves in.",
        ],
        outro: [
          "When the money is late, everything after it slides. [Keys delayed on moving day](/moving-guides/keys-delayed-moving-day/) covers why that happens and who pays for the wait.",
        ],
      },
      {
        h2: "Timing the Van Around the Keys",
        body: [
          "If you are only buying, book the van to load at your old address in the morning and reach the new one after lunch, so it is not parked outside a locked house. If you are only selling, the house has to be empty for your buyer, so the van loads early and the job is finished before the money lands.",
          "Selling and buying on the same day means both at once: the old house is emptied in the morning and the loaded van waits for the new keys. Book the van for the whole day rather than a morning slot, and ask before the day [what waiting time costs](/moving-guides/removal-company-waiting-charges/).",
        ],
        outro: [
          "Manchester parking adds a date of its own. A council bay suspension is booked for a specific day, so have the completion date confirmed at exchange before you apply. [Reserving parking for a move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) explains how the booking works, and around the bank holidays [moving house at Christmas](/moving-guides/moving-house-at-christmas-in-manchester/) sets out which days can still be completion days.",
        ],
      },
      {
        h2: "Meters, Keys and What Was Sold With the House",
        body: [
          "Take meter readings at both homes, when you leave the old one and when you arrive at the new one. The government's guide suggests a date-stamped photograph, which settles any argument with a supplier later.",
          "Then walk round before the van is unloaded. Fixtures are the things fixed to the floor or wall, fittings are the things that are not, and your offer said which were included. If something agreed in the sale is missing, photograph it and tell your conveyancer rather than arguing with the seller on the doorstep.",
        ],
      },
      {
        h2: "The Paperwork That Follows",
        body: [
          "Stamp Duty Land Tax has to be returned and paid within 14 days of completion. In practice your solicitor or conveyancer usually files the return and pays on completion day, then adds it to their bill; missing the deadline brings penalties and interest.",
          "After the move, your legal representative registers the change of ownership with HM Land Registry. The rest is yours to do: [council tax at both ends, the electoral register, and redirecting the post](/moving-guides/who-to-tell-when-you-move-house/).",
        ],
      },
      {
        h2: "What the 2026 Reforms Will Change",
        body: [
          "The government's home buying and selling roadmap, published on 19 June 2026, moves information to the start of a sale: sales packs with searches and a property condition report before a home is listed, required by law when parliamentary time allows. Binding conditional contracts are meant to follow, but only once sales packs are embedded.",
          "None of that changes completion day yet. The nearer change is a non-statutory code of practice for property agents due in 2026, and a sale going through now completes in the order set out above.",
        ],
      },
    ],
    related: [
      { label: "Keys delayed on moving day", href: "/moving-guides/keys-delayed-moving-day/" },
      { label: "How long does moving house take?", href: "/moving-guides/how-long-does-moving-house-take/" },
      { label: "Removal company waiting charges", href: "/moving-guides/removal-company-waiting-charges/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "GOV.UK: how to buy a home", href: "https://www.gov.uk/government/publications/how-to-buy-a-home/how-to-buy" },
      { label: "GOV.UK: how to pay Stamp Duty Land Tax", href: "https://www.gov.uk/stamp-duty-land-tax/how-to-pay" },
    ],
    faqs: [
      {
        q: "What time do you get the keys on completion day?",
        a: "There is no fixed time, but the government's home buying guide says keys are often handed over around lunchtime, once the seller's solicitor confirms the money has arrived.",
      },
      {
        q: "Do I have to be out of my house early on completion day?",
        a: "The house has to be empty for your buyer when completion happens, so plan for the van to be loaded by late morning. Your conveyancer can tell you if your contract sets anything more specific.",
      },
      {
        q: "Who pays the Stamp Duty on completion day?",
        a: "Your solicitor or conveyancer usually files the return and pays it on completion day, then recovers it in their bill. The legal deadline is 14 days after completion.",
      },
      {
        q: "Should I take meter readings on completion day?",
        a: "Yes, at both homes: when you leave the old one and when you arrive at the new one. A date-stamped photo is the easiest record.",
      },
      {
        q: "What if the seller has taken something that was included in the sale?",
        a: "Photograph it and tell your conveyancer before agreeing anything with the seller. Your offer set out which fixtures and fittings were included.",
      },
      {
        q: "Do the 2026 home buying reforms change completion day?",
        a: "Not yet. The June 2026 roadmap plans sales packs before listing and binding conditional contracts after that, but both need legislation, so a sale going through now completes the same way.",
      },
    ],
  },
  {
    slug: "donating-furniture-in-manchester",
    title: "Donating Furniture in Manchester | Frank's Van and Man Manchester",
    h1: "Donating Furniture in Manchester | Collections, Labels and Renew",
    metaDescription:
      "Where to donate furniture in Manchester before a move: free collections from the BHF and Mustard Tree, Renew containers at recycling centres, the fire label rule and the 2026 reform.",
    updated: "2026-11-05",
    answer:
      "Most furniture in good condition can be given away for free in Manchester. The British Heart Foundation and Mustard Tree both collect from your home at no charge, and every Recycle for Greater Manchester recycling centre except Reliance Street has a Renew donation container for items you bring yourself. Anything upholstered needs its permanent fire safety label, or none of them can take it. Book a collection as soon as you know what is staying behind, because the BHF takes up to five working days just to agree a date, and keep the furniture indoors until it goes.",
    sections: [
      {
        h2: "Free Collection From Your Home",
        body: [
          "Two charities will come to you. The British Heart Foundation picks up furniture and electrical items from homes for free, and the local store gets back to you within five working days to agree a date; its furniture and electrical stores in Greater Manchester include one in Harpurhey. Mustard Tree, the charity on Oldham Road in Ancoats, collects large items such as furniture and white goods for free from anywhere in Greater Manchester and aims to reply within two working days.",
          "Both can turn items down. The BHF lists items in poor condition, upholstered items without fire safety labels, used pillows, duvets and quilts, carpet off cuts and furniture painted with lead paint among the things it cannot accept, and Mustard Tree's driver may refuse anything not suitable for reuse. Mustard Tree also will not take anything that has been left outside, so a sofa put out in the rain the night before is no longer a donation.",
        ],
        outro: [
          "On a move the timing matters more than the charity. If you only decide what is staying behind a week before completion, book the collection first, or the furniture is still in the house when the [house removal](/services/house-removals/) van arrives.",
        ],
      },
      {
        h2: "Renew Containers at the Recycling Centres",
        body: [
          "If you can get it there yourself, Recycle for Greater Manchester runs Renew donation containers at its recycling centres, every one except Reliance Street. They take furniture, electricals, white goods, bikes, toys and DIY and garden equipment, and what goes in is taken to the Renew Hub, repaired where it needs it and sold on.",
          "Renew does not collect, so this route needs a car or a van of your own. Reliance Street in Newton Heath is closed for improvement works and is due to reopen in early 2027 with a Renew shop of its own; until then Spring Vale, Arkwright Street and Ash Road are the nearest alternatives.",
        ],
      },
      {
        h2: "The Fire Label Decides",
        body: [
          "Upholstered furniture can only be passed on with its permanent fire safety label, under the Furniture and Furnishings (Fire) (Safety) Regulations 1988, which cover second-hand supply as well as new. Renew says all upholstered furniture must have a fire safety tag attached, and the BHF and Mustard Tree apply the same rule.",
          "The regulations changed on 30 October 2025, when manufacturers stopped having to attach the separate display label to new furniture. The permanent label stayed, and the government's guidance on the 2025 amendment says second-hand supply still requires it. Look under the seat cushions and on the base of the frame before you book anyone, and never cut the label off to tidy a sofa up.",
        ],
      },
      {
        h2: "What Could Change for Second-Hand Sofas",
        body: [
          "A bigger change is being planned. The government consulted from 31 March to 23 June 2026 on a new fire safety regime for upholstered furniture, and it proposes that second-hand furniture will not be in scope of the future regulations, falling under the General Product Safety Regulations instead.",
          "Nothing has changed yet. The consultation has closed and the government has said it will publish its response later in 2026, so for now a sofa without its label still cannot be donated, and the charities will keep checking for it.",
        ],
      },
      {
        h2: "When Nobody Will Take It",
        body: [
          "A sofa, armchair or dining chair that cannot be reused is still not ordinary rubbish. Upholstered seating can contain chemicals that are harmful if released, so in Greater Manchester it is handled separately and sent to an Energy from Waste plant rather than landfill. The rule covers sofas, sofa beds, armchairs, kitchen and dining chairs, stools, futons, bean bags and cushions, but not mattresses, carpets or curtains.",
          "That is where a van comes in. If a charity turns a piece down, or it is not worth reselling, our [rubbish removal](/services/rubbish-removal/) service takes it away as a registered waste carrier and disposes of it through the proper routes. If it is going to a new home instead, [furniture delivery](/services/furniture-delivery/) moves a single piece across town.",
        ],
      },
    ],
    related: [
      { label: "Rubbish removal", href: "/services/rubbish-removal/" },
      { label: "Furniture delivery", href: "/services/furniture-delivery/" },
      { label: "What removal companies won't move", href: "/moving-guides/what-removal-companies-wont-move/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      {
        label: "GOV.UK: Furniture and Furnishings (Fire) (Safety) (Amendment) Regulations 2025",
        href: "https://www.gov.uk/government/publications/furniture-and-furnishings-fire-safety-regulations/furniture-and-furnishings-fire-safety-amendment-regulations-2025-uk",
      },
      { label: "Recycle for Greater Manchester: Renew", href: "https://recycleforgreatermanchester.com/renew/" },
    ],
    faqs: [
      {
        q: "Who collects donated furniture for free in Manchester?",
        a: "The British Heart Foundation collects furniture and electrical items from your home for free, and Mustard Tree collects large items such as furniture and white goods for free from anywhere in Greater Manchester.",
      },
      {
        q: "Can I donate a sofa without a fire label?",
        a: "No. Second-hand upholstered furniture still needs its permanent fire safety label, and the BHF, Mustard Tree and Renew all refuse upholstered items without one.",
      },
      {
        q: "Can I take furniture to a Manchester tip for reuse?",
        a: "Yes. Every Recycle for Greater Manchester recycling centre except Reliance Street has a Renew donation container, and what goes in is repaired where needed and sold on.",
      },
      {
        q: "Did the furniture fire label rules change in 2025?",
        a: "Only the display label. Since 30 October 2025 manufacturers no longer have to attach it to new furniture, but the permanent label is still required, including when furniture is supplied second-hand.",
      },
      {
        q: "Will second-hand sofas still need a fire label in future?",
        a: "Possibly not. A 2026 government consultation proposed taking second-hand furniture out of the future fire safety regulations, but no response has been published yet, so the label is still needed now.",
      },
      {
        q: "When does Reliance Street recycling centre reopen?",
        a: "It is closed for improvement works and due to reopen in early 2027 with a new Renew shop. Spring Vale, Arkwright Street and Ash Road are the nearest alternatives.",
      },
      {
        q: "How do I get rid of a sofa nobody will take in Manchester?",
        a: "Upholstered seating has to be handled separately and sent to an Energy from Waste plant, not landfill. Take it to a recycling centre yourself or use a registered waste carrier, such as our rubbish removal service.",
      },
    ],
  },
  {
    slug: "moving-to-manchester-from-london",
    title: "Moving to Manchester From London | Frank's Van and Man Manchester",
    h1: "Moving to Manchester From London | Costs, Council Tax and Getting About",
    metaDescription:
      "Moving to Manchester from London: ONS rents and house prices, council tax above the London average, the same Stamp Duty, the £2 Bee Network bus fare and no clean air charge.",
    updated: "2026-11-06",
    answer:
      "Housing is the big saving. The ONS put average private rent at £1,380 a month in Manchester in September 2026 against £2,338 in London, and the average house price at £257,000 in Manchester in August 2026 against £554,430 in London. Council tax goes the other way: Manchester's 2026-27 Band D is £2,312.04, above the London average of £2,068. Stamp Duty is the same on both sides because it applies across England. Buses across Greater Manchester run as the Bee Network with a £2 adult single, and there is no clean air charge to drive into the city.",
    sections: [
      {
        h2: "Rents and House Prices",
        body: [
          "More people are making the move than arriving the other way. The ONS says London's population fell by 0.29% in the year to mid-2025, because more people moved out to other parts of the UK than came in, while the North West had the highest population growth of any region.",
          "The ONS figures published on 21 October 2026 put the average private rent in Manchester at £1,380 a month in September 2026, up 4.6% on a year earlier. London's average was £2,338, the highest of any region, with rents there rising 3.5%. Rents in the North West rose 5.7%, faster than in any other English region, so budget for a rise at renewal.",
          "House prices show a wider gap. The average Manchester home cost £257,000 in August 2026, up 2.1% on the year, while the average London home cost £554,430, down 2.2%.",
        ],
      },
      {
        h2: "Council Tax Costs More",
        body: [
          "Council tax is the one bill that usually goes up. Manchester's 2026-27 Band D is £2,312.04: £1,872.79 for the city council, £285.30 for the Mayor's police precept and £153.95 for the Mayor's general precept, which includes fire. The government's figures put the London average Band D at £2,068, and some inner London boroughs charge far less, with Westminster at £1,049.55 and Wandsworth at £1,028.21.",
          "Check the band of the new home before you commit, and register with Manchester City Council when you move in. [Completion day](/moving-guides/completion-day-moving-house/) covers the rest of the paperwork that follows a purchase.",
        ],
      },
      {
        h2: "The Same Stamp Duty on a Smaller Price",
        body: [
          "Stamp Duty Land Tax works the same in Manchester as in London, because it applies across England. Since 1 April 2025 there is nothing to pay on the first £125,000, then 2% up to £250,000 and 5% up to £925,000. First-time buyers pay nothing up to £300,000 on a home costing up to £500,000.",
          "The price is what changes the bill. A first-time buyer paying Manchester's average of £257,000 pays no Stamp Duty at all, while at London's average of £554,430 the first-time buyer relief does not apply.",
        ],
      },
      {
        h2: "Getting About Without a Car",
        body: [
          "Greater Manchester's buses have all been run as the Bee Network since 5 January 2025, when the last services came under local control. An adult single costs £2 and a child's £1, and fares are capped daily and weekly across bus and tram. Metrolink trams serve 99 stops.",
          "Local trains are joining next. Greater Manchester plans to bring eight commuter lines into the Bee Network in three phases to 2028, with all local rail services part of it by 2030. Driving in costs nothing extra either: the government ruled out a charging Clean Air Zone for Greater Manchester in January 2025.",
        ],
      },
      {
        h2: "Booking the Van",
        body: [
          "The move itself is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the load and the mileage, agreed before the day, the same in either direction. At the Manchester end, book a parking bay as soon as you have a date; [reserving parking for a move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) explains how the council's suspensions work.",
        ],
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", href: "/services/long-distance-removals/" },
      { label: "Completion day when moving house", href: "/moving-guides/completion-day-moving-house/" },
      { label: "How to reserve parking for a move", href: "/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      { label: "ONS: housing prices and rents in Manchester", href: "https://www.ons.gov.uk/visualisations/housingpriceslocal/E08000003" },
      {
        label: "GOV.UK: council tax levels set by local authorities in England 2026 to 2027",
        href: "https://www.gov.uk/government/statistics/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027",
      },
    ],
    faqs: [
      {
        q: "Is it cheaper to live in Manchester than London?",
        a: "For housing, yes. The ONS put average rent at £1,380 a month in Manchester against £2,338 in London in September 2026, and the average house price at £257,000 against £554,430 in August 2026. Council tax is the exception, with Manchester's Band D above the London average.",
      },
      {
        q: "How much is council tax in Manchester?",
        a: "Band D is £2,312.04 for 2026-27, including the Mayor's police and general precepts. The London average Band D is £2,068.",
      },
      {
        q: "Do I pay Stamp Duty when I buy in Manchester?",
        a: "Yes, on the same rules as London, because Stamp Duty Land Tax applies across England. A first-time buyer pays none on a home up to £300,000, which covers Manchester's average price of £257,000.",
      },
      {
        q: "How much is a bus fare in Manchester?",
        a: "£2 for an adult single and £1 for a child on the Bee Network, with daily and weekly caps across bus and tram.",
      },
      {
        q: "Is there a clean air charge in Manchester?",
        a: "No. In January 2025 the government approved Greater Manchester's non-charging plan, which rules out a charging Clean Air Zone.",
      },
      {
        q: "Are many people moving from London to Manchester?",
        a: "The ONS says London's population fell by 0.29% in the year to mid-2025 because more people moved to other parts of the UK than arrived, and the North West had the highest population growth of any region.",
      },
    ],
  },
  {
    slug: "moving-into-a-new-build-in-manchester",
    title: "Moving Into a New Build in Manchester | Frank's Van and Man Manchester",
    h1: "Moving Into a New Build Home in Manchester",
    metaDescription:
      "Moving into a new build in Manchester: the pre-completion inspection, two years of snagging under the New Homes Quality Code, NHBC cover, high-rise safety information, council tax banding and moving day.",
    updated: "2026-11-10",
    answer:
      "Inspect the home before completion, report snags in writing during the first two years, and plan moving day around an address the sat nav may not know yet. Homes from developers registered with the New Homes Quality Board come under the New Homes Quality Code, which gives two years of after-sales service and a free route to the New Homes Ombudsman Service, and an NHBC Buildmark warranty, where the home has one, runs for ten years.",
    sections: [
      {
        h2: "Manchester's New Build Boom",
        body: [
          "Manchester completed 4,766 new homes in 2025/26, according to city council figures reported by PBC Today, and 901 of them were affordable, 439 of those for social rent. Some are on large regeneration sites such as Victoria North, a planned 15,000 homes, where the first phase of Victoria Riverside at Red Bank had handed over 341 of its 634 homes by July 2025.",
          "Moving into a home that new is not the same as moving into an older house. The site may still be busy around you, the address may be new to every map, and the first months are when snags turn up.",
        ],
      },
      {
        h2: "Inspect Before Completion",
        body: [
          "If the developer is registered with the New Homes Quality Board, the New Homes Quality Code applies from the day you reserve. For homes reserved from 2 March 2026, version 2 of the Code says the developer must give you the chance of a pre-completion inspection, carried out by you or by a suitably qualified inspector, after the notice to complete has been served and before the completion date.",
          "If you do it yourself, you must use the Board's standard checklist, which explains how to look, for example inspecting internal walls in natural daylight from at least two metres away without shining a light on them. Anything that breaches the warranty's technical standards is the developer's to put right, ideally before completion or within 30 days if that is not possible.",
        ],
      },
      {
        h2: "Snagging in the First Two Years",
        body: [
          "The Code requires an after-sales service for at least two years from completion, and says the developer must be able to settle an issue within 30 days unless there is a significant reason for a delay. Report every snag in writing, with photos and dates, and keep copies of the replies.",
          "You have two years from reservation or completion, whichever is later, to make a complaint, and if it is not settled after 56 days you can take it to the New Homes Ombudsman Service free of charge. Buyers are using it: the service's annual report in September 2026 showed new complaints up from 593 to 1,802 in a year, with defects and snagging the biggest issues.",
        ],
      },
      {
        h2: "The Ten Year Warranty",
        body: [
          "NHBC's Buildmark is a ten year warranty and insurance for newly built homes. The builder warranty period, usually the first two years of the policy, is when the builder must put right problems caused by not meeting NHBC's requirements, and NHBC insures years three to ten. Tell the builder about a problem as soon as you reasonably can, and always within those two years.",
          "If the builder does not deal with it, NHBC may be able to help through its resolution service once the builder's own complaints process is finished. If your home has a different warranty provider, its policy document sets out the cover.",
        ],
      },
      {
        h2: "Finding the Address on Moving Day",
        body: [
          "A new street can be missing from sat navs for months. One council's street naming team puts it plainly: mapping providers only update their data every six months, so new addresses take some time to appear. When you book, give us the plot number and the nearest established road as well as the postcode, or drop a map pin, and tell us if the site has gates, a site office or construction traffic the van needs to work around.",
          "In a new apartment block the goods lift and loading bay usually need booking, as in any block, and [preparing for a flat move](/moving-guides/how-to-prepare-for-a-flat-move/) covers how. For a house on an estate, check whether the road outside is finished, because the van needs somewhere firm to stand while it loads.",
        ],
      },
      {
        h2: "Safety Information in High-Rise Blocks",
        body: [
          "A block of at least 18 metres or seven storeys with two or more homes is a higher-risk building under the Building Safety Act 2022. It must have a principal accountable person, usually the organisation that owns or must repair the structure and exterior, who registers the building with the Building Safety Regulator and makes sure its structural and fire safety risks are managed.",
          "The accountable person has to give residents, without being asked, a summary of the latest fire risk assessment, the location of fire escape routes, fire doors and alarms, how to report a safety risk and the evacuation information for the building. Residents aged 16 or over and flat owners can request further prescribed information, which must be provided as soon as reasonably practicable. It is worth asking for when you collect the keys.",
        ],
      },
      {
        h2: "Council Tax, Meters and Broadband",
        body: [
          "A brand new home needs a council tax band, and the Valuation Office Agency sets it, not the council. In England it values homes as at 1 April 1991, so for a new build it looks at sales of similar homes that were new around then, adds the band to the list and tells the council, which sends the bill.",
          "Read the gas and electricity meters on the day you move in and give the readings to the supplier; until you choose a tariff you are on a deemed contract. Since 26 December 2022 new homes in England have had to be built with gigabit-ready infrastructure and, within a £2,000 cost cap per home, a gigabit-capable connection, but the cable being there is not the same as a live service, so order broadband as soon as you have the postcode.",
        ],
      },
    ],
    related: [
      { label: "Flat and apartment removals", href: "/services/flat-apartment-removals/" },
      { label: "How to prepare for a flat move", href: "/moving-guides/how-to-prepare-for-a-flat-move/" },
      { label: "Completion day when moving house", href: "/moving-guides/completion-day-moving-house/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      {
        label: "New Homes Quality Board: after-sales service, complaints and the New Homes Ombudsman",
        href: "https://www.nhqb.org.uk/the-code/part-3-after-sales-service-complaints-and-the-new-homes-ombudsman/",
      },
      {
        label: "GOV.UK: information accountable persons must provide in high-rise residential buildings",
        href: "https://www.gov.uk/guidance/high-rise-residential-building-information-accountable-persons-must-provide",
      },
    ],
    faqs: [
      {
        q: "Can I do my own snagging inspection on a new build?",
        a: "Yes, if the developer is registered under the New Homes Quality Code. For homes reserved from 2 March 2026 the developer must offer a pre-completion inspection, which you can carry out yourself using the Board's checklist or hand to a suitably qualified inspector.",
      },
      {
        q: "How long does a developer have to fix snags?",
        a: "The New Homes Quality Code says the developer must be able to settle an after-sales issue within 30 days unless there is a significant reason for a delay, and the after-sales service must run for at least two years from completion.",
      },
      {
        q: "When can I go to the New Homes Ombudsman?",
        a: "Once 56 days have passed since your complaint started, as long as you complained within two years of reservation or completion, whichever is later. The service is free for buyers.",
      },
      {
        q: "What does an NHBC warranty cover?",
        a: "Buildmark is a ten year warranty and insurance. The builder must put right defects during the builder warranty period, usually the first two years, and NHBC insures years three to ten.",
      },
      {
        q: "Who sets the council tax band for a new build?",
        a: "The Valuation Office Agency. It values the home as at 1 April 1991 by looking at similar homes that were new around then, adds the band to the list and tells the council, which sends the bill.",
      },
      {
        q: "Why can't the removal van find my new build?",
        a: "New addresses can take months to reach sat navs, because mapping providers only update their data every six months or so. Give us the plot number, the nearest established road and a map pin when you book.",
      },
    ],
  },
  {
    slug: "who-to-tell-when-you-move-house",
    title: "Who to Tell When You Move House | Frank's Van and Man Manchester",
    h1: "Who to Tell When You Move House in Manchester",
    metaDescription:
      "Who to tell when you move house in Manchester: DVLA and the £1,000 fine, council tax, the electoral register and the 2026 voting bill, HMRC, benefits, your GP and post redirection prices.",
    updated: "2026-11-23",
    answer:
      "Set up post redirection before moving day, then tell DVLA, the council, the electoral register, HMRC and any benefit office once you have moved, and register with a GP near the new address if you change surgery. Changing the address on a driving licence is free, and not doing it can bring a fine of up to £1,000.",
    sections: [
      {
        h2: "Before Moving Day",
        body: [
          "Post redirection is the one job to set up before the van arrives. Royal Mail redirects mail to a new UK or overseas address for 3, 6 or 12 months, and the Post Office lists the price for the lead applicant at £45, £66.50 and £95, with £11 to £13.50 for each extra person. People receiving Universal Credit or Pension Credit can get a concession price, and there is no fee for under 16s.",
          "Council tax is billed by the council for each address, so tell the council you are leaving which date you move out, and register at the new address when you arrive. For a move within Manchester it is the same council, but it still needs the date. Our [completion day guide](/moving-guides/completion-day-moving-house/) covers what else happens on the day itself.",
        ],
      },
      {
        h2: "Your Licence, Log Book and Vehicle Tax",
        body: [
          "Changing the address on a driving licence costs nothing. Apply online and the new licence should arrive within a week, and you can keep driving while you wait. Changing the photo at the same time costs £14. You can be fined up to £1,000 if you do not tell DVLA when your address changes.",
          "The vehicle log book, the V5C, has to be updated too, and that is usually free online. If the car needs taxing in the next four weeks, tax it on the current V5C before changing the address. Contact DVLA if the new log book has not arrived after four weeks; after six weeks without telling DVLA, a replacement costs £25. If you pay vehicle tax by Direct Debit, tell DVLA about that separately, and update a personalised registration document, the V750 or V778, if you have one.",
        ],
      },
      {
        h2: "The Electoral Register and the 2026 Voting Bill",
        body: [
          "You have to register to vote again after you move. It takes about five minutes online and asks for your National Insurance number. If an electoral registration officer asks you to register and you do not, GOV.UK says you could be fined up to £1,000.",
          "That could change. The Representation of the People Bill, introduced on 12 February 2026 and reintroduced on 14 May 2026, would lower the voting age to 16 for all UK elections and let electoral registration officers update a register entry without an application once they know someone has moved, for example from a council tax change of address. In late November 2026 the Bill was at committee stage in the House of Lords and not yet law, so for now you still re-register yourself.",
        ],
      },
      {
        h2: "HMRC, Benefits and Pensions",
        body: [
          "HMRC has one online service that updates your address for Child Benefit, Income Tax, National Insurance and State Pension. You sign in to your personal tax account, and you can only use it once you have moved. Our guide to [moving house with children](/moving-guides/moving-house-with-children/) explains why the Child Benefit part matters.",
          "Moving house is one of the changes you must report if you get benefits, and each benefit is reported separately: Universal Credit through your online account, Housing Benefit to your local council, Pension Credit to the Pension Service, and other benefits to Jobcentre Plus. If you do not report it, you might be paid too much, have to pay some back and face a £50 penalty. Tell Us Once is only for when someone dies, so it does not cover a move.",
        ],
      },
      {
        h2: "Registering With a GP",
        body: [
          "If you are moving out of your surgery's area, register with a GP near the new address. The NHS says you do not need ID, proof of address or proof of immigration status, the online form takes about 15 minutes for each person, and you usually hear within five days of the surgery getting your details.",
          "A surgery can refuse you if you live outside its area, and it must write to you within 14 days to explain why. If you are staying with the same surgery, tell it your new address directly.",
        ],
      },
      {
        h2: "Everything Else on the List",
        body: [
          "The rest are organisations only you know about: your bank and card providers, insurers for the home, contents and car, mobile and broadband, energy and water, any pension schemes, your employer, and TV Licensing, whose website lets you update the address online. Take meter readings at both addresses on moving day.",
          "If you are still planning the move itself, our [house removals](/services/house-removals/) page explains how we price it, and the guide to [reserving parking for a move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) covers the van at a Manchester address.",
        ],
      },
    ],
    related: [
      { label: "House removals", href: "/services/house-removals/" },
      { label: "Completion day when moving house", href: "/moving-guides/completion-day-moving-house/" },
      { label: "Moving house with children", href: "/moving-guides/moving-house-with-children/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      {
        label: "GOV.UK: change the address on your driving licence",
        href: "https://www.gov.uk/change-address-driving-licence",
      },
      {
        label: "NHS: how to register with a GP surgery",
        href: "https://www.nhs.uk/nhs-services/gps/how-to-register-with-a-gp-surgery/",
      },
    ],
    faqs: [
      {
        q: "Who should I tell when I move house?",
        a: "DVLA, the council, the electoral register, HMRC and any benefit office, your GP if you change surgery, and your bank, insurers, employer, utilities and TV Licensing. Set up post redirection before moving day.",
      },
      {
        q: "Is it free to change the address on my driving licence?",
        a: "Yes. It costs nothing, the new licence should arrive within a week if you apply online, and you can drive while you wait. Not telling DVLA can bring a fine of up to £1,000.",
      },
      {
        q: "Do I need to register to vote again after moving?",
        a: "Yes, and it takes about five minutes online. The Representation of the People Bill would let registration officers update the register when they know you have moved, but it is not yet law.",
      },
      {
        q: "How much is Royal Mail redirection?",
        a: "The Post Office lists £45 for 3 months, £66.50 for 6 months and £95 for 12 months for the lead applicant, and there is a concession price for people receiving Universal Credit or Pension Credit.",
      },
      {
        q: "Do I need proof of address to register with a GP?",
        a: "No. The NHS says you do not need ID, proof of address or proof of immigration status to register with a GP surgery.",
      },
      {
        q: "Does Tell Us Once work when you move house?",
        a: "No. Tell Us Once is for reporting a death. When you move, you tell each organisation yourself.",
      },
    ],
  },
  {
    slug: "moving-a-parent-into-a-care-home-in-manchester",
    title: "Moving a Parent Into a Care Home | Frank's Van and Man Manchester",
    h1: "Moving a Parent Into a Care Home in Manchester",
    metaDescription:
      "Moving a parent into a care home in Manchester: the free needs assessment, the £23,250 means test, the 12 week property disregard, benefits, council tax on the empty house, fire-safe furniture and clearing the rest.",
    updated: "2026-11-25",
    answer:
      "Ask for a care needs assessment and a financial assessment before choosing a home, because in England a parent with more than £23,250 in capital usually pays the full fee. The value of their home is ignored for the first 12 weeks of a permanent stay, the empty house gets no council tax bill while it stays empty, and only furniture that meets a fire standard should go into the room.",
    sections: [
      {
        h2: "Who Arranges Care in Manchester",
        body: [
          "In Manchester, adult social care is run by Manchester Local Care Organisation, which is part NHS and part city council and has worked as one organisation since 1 April 2018. It is the way in to a care needs assessment, which the NHS says is free and which anyone can ask for, including a parent who expects to pay for their own care.",
          "A financial assessment, the means test, usually follows and decides whether the council pays towards the fees, pays part of them or pays nothing. Ask for both before you settle on a home, because the answer shapes the budget, the timing and what happens to the house.",
        ],
      },
      {
        h2: "The Means Test in England",
        body: [
          "For 2026/27 the capital limits in England stay at £14,250 and £23,250. A parent with capital above the upper limit usually pays the full cost of the care home, and below it the council works out what they can afford to contribute. If the council supports the placement, your parent keeps a personal expenses allowance of £31.80 a week.",
          "The lifetime cap on care costs that the previous government planned will not happen, because the Chancellor cancelled the adult social care charging reforms in July 2024. The £23,250 means test is the one that applies to a move this winter.",
        ],
        outro: [
          "If your parent needs care from a registered nurse and moves into a nursing home, the NHS pays £267.68 a week towards the nursing care from 1 April 2026, straight to the home. People with long-term complex health needs may qualify for NHS continuing healthcare instead, which the NHS arranges and funds in full, so ask for that assessment too if their needs are mainly medical.",
        ],
      },
      {
        h2: "What Happens to the House",
        body: [
          "The value of your parent's home is ignored for the first 12 weeks of a permanent stay. It is not counted at all while their partner, a relative aged 60 or over or incapacitated, or a child under 18 still lives there as their main or only home.",
          "If their savings, not counting the house, are under £23,250 and all their money is tied up in the property, the council can pay the fees under a deferred payment agreement and be repaid when the house is sold or after their death. Councils in England agreed 3,320 new deferred payment agreements worth £94.9 million in 2025/26, according to government figures published on 19 November 2026.",
          "Whoever sells or clears the house needs the legal authority to do it. If your parent has not made a lasting power of attorney, it is worth doing while they still can: registering one costs £92 and takes 8 to 10 weeks if there are no mistakes in the application.",
        ],
      },
      {
        h2: "Benefits and Council Tax",
        body: [
          "Tell the office that pays your parent's benefits as soon as they go into a care home, even for one night. If the council or the NHS pays for the stay, most benefits usually stop within 28 days. A parent who pays for the care home themselves may keep Attendance Allowance, the daily living and mobility parts of Personal Independence Payment and the extra amount for severe disability in Pension Credit.",
          "Council tax is simpler. In England a home left empty because its owner has moved into a care home gets no council tax bill for as long as it stays empty, so tell Manchester City Council the date the house became empty, along with the rest of the [list of who to tell](/moving-guides/who-to-tell-when-you-move-house/).",
        ],
      },
      {
        h2: "Furniture That Can Go Into the Room",
        body: [
          "Fire safety decides more than space does. The government's fire safety guide for residential care homes says residents should only bring their own furniture or textiles into their bedroom if the item meets a fire performance standard. Before moving day, look for a permanent fire label on armchairs, sofas and mattresses, because the home may not accept an old chair without one.",
          "Many homes also want residents' electrical items, such as a lamp, radio or television, checked before they are used. Measure the room, ask the home what it already provides and what it needs from you, and send us the short list so we bring only what fits.",
        ],
      },
      {
        h2: "Clearing the Rest of the House",
        body: [
          "The 12 weeks before the house counts in the means test give the family time to decide whether to sell, let it or keep it under a deferred payment agreement, and to empty it. Agree first who is keeping what, then sort the rest into the care home, storage, [donations](/moving-guides/donating-furniture-in-manchester/) and what is cleared.",
          "We move the chosen furniture into the care home first, then the pieces family members are keeping, so nothing wanted ends up in the [house clearance](/services/rubbish-removal/). A furniture bank or charity collection needs booking ahead, so arrange it before the clearance date.",
        ],
      },
    ],
    related: [
      { label: "House clearance and rubbish removal", href: "/services/rubbish-removal/" },
      { label: "Donating furniture in Manchester", href: "/moving-guides/donating-furniture-in-manchester/" },
      { label: "Who to tell when you move house", href: "/moving-guides/who-to-tell-when-you-move-house/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      {
        label: "GOV.UK: social care charging for care and support, 2026 to 2027",
        href: "https://www.gov.uk/government/publications/social-care-charging-for-local-authorities-2026-to-2027/social-care-charging-for-care-and-support-2026-to-2027-local-authority-circular",
      },
      {
        label: "GOV.UK: fire safety risk assessment for residential care premises",
        href: "https://www.gov.uk/government/publications/fire-safety-risk-assessment-residential-care-premises",
      },
    ],
    faqs: [
      {
        q: "How much money can my parent have before paying for a care home in England?",
        a: "In 2026/27 a parent with capital over £23,250 usually pays the full fee. Below that the council works out what they can contribute, and a parent supported by the council keeps £31.80 a week for personal expenses.",
      },
      {
        q: "Do I have to sell my parent's house to pay for a care home?",
        a: "Not straight away. The house is ignored for the first 12 weeks of a permanent stay, it is not counted while a partner or a relative aged 60 or over still lives there, and a deferred payment agreement can let the council pay the fees until it is sold.",
      },
      {
        q: "Does my parent's empty house pay council tax?",
        a: "Not in England while it stays empty. A home left empty because its owner has moved into a care home gets no council tax bill for as long as it stays empty.",
      },
      {
        q: "Does Attendance Allowance stop in a care home?",
        a: "If the council or the NHS pays for the care home, most benefits usually stop within 28 days. If your parent pays for the care home themselves, they may keep Attendance Allowance.",
      },
      {
        q: "Can my parent take their own armchair into a care home?",
        a: "Only if the home agrees. Government fire safety guidance says residents' own furniture should meet a fire performance standard, so look for a permanent fire label before moving day.",
      },
      {
        q: "Is there still a cap on care costs in England?",
        a: "No. The planned lifetime cap was cancelled with the rest of the charging reforms in July 2024, so the £23,250 means test still applies.",
      },
    ],
  },
  {
    slug: "moving-house-at-christmas-in-manchester",
    title: "Moving House at Christmas | Frank's Van and Man Manchester",
    h1: "Moving House at Christmas in Manchester",
    metaDescription:
      "Moving house at Christmas in Manchester: the 2026 bank holidays and completion dates, the Christmas Markets in the city centre, changed bin days, recycling moving boxes and the tree, and driving a van in winter.",
    updated: "2026-11-27",
    answer:
      "Over Christmas 2026 the bank holidays are Friday 25 December, Monday 28 December and Friday 1 January, and completion money does not move on those days or at weekends. In Manchester the city centre is at its busiest until 22 December while the Christmas Markets run, and the council moves the bin collections due on Christmas Day and New Year's Day to the weekend.",
    sections: [
      {
        h2: "Bank Holidays and Completion Dates",
        body: [
          "In England the Christmas bank holidays for 2026 fall on Friday 25 December, Monday 28 December, which is the substitute day for Boxing Day because 26 December is a Saturday, and Friday 1 January 2027.",
          "Completion money usually moves by CHAPS, which the Bank of England says is open from 6am to 6pm, Monday to Friday, except on bank holidays. A purchase that relies on it cannot complete from Christmas Day to Monday 28 December, which leaves Thursday 24 December and Tuesday 29 to Thursday 31 December as the working days around the break. A completion on one of those days has little room if the money is late, as our guide to [keys arriving late](/moving-guides/keys-delayed-moving-day/) explains.",
        ],
        outro: [
          "Agree the completion date at exchange and book the van for it as soon as it is fixed. [Completion day](/moving-guides/completion-day-moving-house/) covers how the day itself runs, from the money arriving to the keys being released.",
        ],
      },
      {
        h2: "The Christmas Markets and the City Centre",
        body: [
          "Manchester's Christmas Markets run from Friday 6 November to Tuesday 22 December 2026 at ten sites across the city centre: Albert Square, Lincoln Square, King Street, St Ann's Square, the Corn Exchange, Exchange Street, New Cathedral Street, Market Street, Exchange Square and Cathedral Gardens. Albert Square and Cathedral Gardens stay open until Sunday 3 January 2027, and Lincoln Square has a market for the first time this year.",
          "The council calls the festive period a busy time for the city and recommends the Bee Network's trams and buses for getting around. For a move into or out of a city centre flat while the markets are on, we plan the loading for early in the day and check where the van can stand, and [reserving parking for a move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) explains how to book a bay if the street needs one.",
        ],
      },
      {
        h2: "Bin Days and Moving Boxes",
        body: [
          "Manchester City Council moves two collections this Christmas. Bins due on Friday 25 December 2026 are emptied on Sunday 27 December instead, and bins due on Friday 1 January 2027 on Saturday 2 January. Every other collection day stays the same.",
          "Flattened moving boxes go in the blue paper and card bin, crushed down so more of them fit. Take out any plastic packaging, bubble wrap and polystyrene first, because those go in the grey general waste bin. What will not fit can go to the tip, or we can take it away as a [rubbish removal](/services/rubbish-removal/) on the day of the move.",
        ],
      },
      {
        h2: "Trees, Lights and Electricals",
        body: [
          "A real Christmas tree can be recycled in January once the lights, decorations, stand and any wooden base are off. From 30 December to 30 January the council takes trees at drop-off points including Heaton Park, Wythenshawe Park, Castlefield Bowl and Sackville Gardens, and Just Helping collects them between 14 and 19 January 2027 if you book by 10 January. Artificial trees cannot be recycled.",
          "Christmas lights, cables and other electrical items go to a tip, not a bin, and batteries should not go in any of your bins. The same applies to an old lamp or kettle that is not making the move, while furniture in good condition can be [donated](/moving-guides/donating-furniture-in-manchester/) instead of thrown away.",
        ],
      },
      {
        h2: "Driving the Van in Winter",
        body: [
          "The Highway Code warns that in icy or snowy weather stopping distances can be ten times greater than on dry roads, even where the roads have been treated. A loaded van needs that room, so on a frosty morning we allow more time between the two addresses, not less.",
          "Clear the path to the front door before we arrive if you can, so nobody carries a wardrobe across ice. Wet weather brings its own work, which [moving house in the rain](/moving-guides/moving-house-in-the-rain/) covers.",
        ],
      },
    ],
    related: [
      { label: "Completion day", href: "/moving-guides/completion-day-moving-house/" },
      { label: "Keys arriving late on moving day", href: "/moving-guides/keys-delayed-moving-day/" },
      { label: "Reserving parking for a move in Manchester", href: "/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/" },
      { label: "Rubbish removal", href: "/services/rubbish-removal/" },
      { label: "Get a quote", href: "/quote/" },
    ],
    sources: [
      {
        label: "Bank of England: CHAPS",
        href: "https://www.bankofengland.co.uk/payments/chaps",
      },
      {
        label: "Manchester City Council: Christmas bin days and recycling",
        href: "https://www.manchester.gov.uk/bins-rubbish-and-recycling/recycling-christmas-trees-wrapping-and-more",
      },
    ],
    faqs: [
      {
        q: "Can you complete on a house over Christmas?",
        a: "Not on a bank holiday or at a weekend, because CHAPS, which usually carries the completion money, is closed. Around Christmas 2026 the working days are Thursday 24 December and Tuesday 29 to Thursday 31 December.",
      },
      {
        q: "What are the bank holidays over Christmas 2026?",
        a: "Friday 25 December, Monday 28 December, which is the substitute day for Boxing Day, and Friday 1 January 2027.",
      },
      {
        q: "When are the Manchester Christmas Markets in 2026?",
        a: "From Friday 6 November to Tuesday 22 December 2026, with Albert Square and Cathedral Gardens open until Sunday 3 January 2027.",
      },
      {
        q: "Do Manchester bin collections change at Christmas?",
        a: "Two do. Bins due on Friday 25 December are emptied on Sunday 27 December, and bins due on Friday 1 January on Saturday 2 January. All other days stay the same.",
      },
      {
        q: "Can moving boxes go in the recycling in Manchester?",
        a: "Yes. Flatten them and put them in the blue paper and card bin, after taking out any plastic packaging, bubble wrap and polystyrene, which go in the grey bin.",
      },
      {
        q: "Where can I recycle a Christmas tree in Manchester?",
        a: "From 30 December to 30 January at council drop-off points including Heaton Park, Wythenshawe Park and Castlefield Bowl, or through a Just Helping collection between 14 and 19 January 2027.",
      },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
