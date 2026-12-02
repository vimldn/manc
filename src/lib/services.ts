import { priceRows } from "./pricing";

export type Faq = { q: string; a: string };

/** Figures come from pricing.ts so page copy never drifts from the rate card. */
const rate = (key: string) =>
  (priceRows.find((r) => r.key === key)?.from ?? "price on quote").replace(/^From /, "");

// `bullets` renders as a list under the paragraph; `outro` is a closing
// paragraph after it. Both optional, so existing prose-only sections are
// unaffected.
export type Section = {
  h2: string;
  body: string;
  bullets?: string[];
  outro?: string;
  // An H3 block nested under this section. Body text may carry inline
  // [label](/path/) links, resolved by RichText.
  sub?: { h3: string; body: string };
};

export type Service = {
  slug: string;
  navLabel: string;
  h1: string;
  title: string;
  metaDescription: string;
  intro: string;
  sections: Section[];
  faqs: Faq[];
  related: string[]; // slugs
  // Schema overrides. serviceType defaults to the H1 and areaServedSchema to
  // Manchester; set these only where the real coverage differs.
  serviceType?: string;
  areaServedSchema?: { "@type": string; name: string };
  // Heading for the genuine-jobs block near the FAQs. Defaults to
  // "Recent <navLabel> Moves" when not set.
  recentMovesHeading?: string;
};

export const services: Service[] = [
  {
    slug: "house-removals",
    navLabel: "House Removals",
    h1: "Man and Van House Removals in Manchester",
    title: "Man and Van House Removals in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van house removals in Manchester. Careful loading, wrapped furniture and fair prices across Didsbury, Chorlton, Salford and all of Greater Manchester. Call for a quote.",
    intro:
      "Moving house in Manchester is stressful enough without worrying about the van. Frank's Van and Man Manchester handles full house removals across the city, from a one bedroom terrace in Chorlton to a family home in Didsbury. We turn up on time, wrap your furniture properly and get everything to the new place without the drama. If you want a straight answer on price, call for a quote and we will talk you through it clearly.",
    sections: [
      {
        h2: "House Removals Done Properly",
        body:
          "A house move is more than shifting boxes. We protect doorframes, wrap sofas and mattresses, and stack the van so nothing shifts on the way. Whether you are moving within Manchester or heading out to nearby areas like Sale or Stretford, we plan the job around your day, not ours. Most local house moves are done in a single trip, and we will tell you honestly if you need a bigger van or a second run.",
      },
      {
        h2: "What We Move and What We Handle",
        body:
          "We move beds, wardrobes, sofas, white goods, boxes, garden furniture and the awkward items that never fit anywhere. We dismantle and reassemble flat pack furniture when needed and bring straps, blankets and trolleys as standard. If you have a piano, a large American fridge or anything unusually heavy, mention it when you book so we send the right van and the right number of hands.",
      },
      {
        h2: "Parking, Access and Manchester Streets",
        body:
          "Manchester terraces, tight back streets and permit zones can slow a move down if nobody plans for them. We know the parking realities in areas like Fallowfield, Withington and the city centre, and we will ask about access at both ends before the day so there are no surprises. If a permit or a bay suspension is needed, we will flag it early.",
      },
      {
        h2: "Clear Pricing, No Hidden Extras",
        body:
          "We quote on the size of the move, the distance and how many hours it is likely to take. No vague hourly traps and no fuel surprises added at the end. Ask for a quote and you get a figure you can plan around. If your move is smaller, our man and van hire option may work out cheaper, and we will tell you if that is the better fit.",
      },
    ],
    faqs: [
      {
        q: "How much does a house removal in Manchester cost?",
        a: "It depends on the size of your home, the distance and access at both ends. Give us a quick description of what you are moving and we will give you a clear quote with no hidden extras.",
      },
      {
        q: "Do you provide packing materials?",
        a: "We bring blankets, straps and trolleys as standard to protect your furniture. If you need boxes or full packing help, ask when you book and we will sort it.",
      },
      {
        q: "Can you move me on a weekend?",
        a: "Yes. We cover Manchester seven days a week, including weekends and evenings. Weekend slots book up fast, so get in touch early.",
      },
    ],
    related: ["flat-apartment-removals", "man-and-van-hire", "long-distance-removals"],
  },
  {
    slug: "flat-apartment-removals",
    navLabel: "Flat & Apartment Removals",
    h1: "Flat and Apartment Removals in Manchester",
    title: "Flat & Apartment Removals in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van flat and apartment removals in Manchester. Stairs, lifts, city centre high rises and tight parking sorted. Serving Manchester and nearby areas. Call for a quote.",
    intro:
      "Flat moves have their own headaches, and most of them involve stairs, lifts and nowhere to park. Frank's Van and Man Manchester moves flats and apartments across the city, from city centre high rises to converted terraces in Hulme and Old Trafford. We are used to narrow staircases, booked lift slots and loading bays, so your move goes smoothly instead of turning into an afternoon of hauling boxes.",
    sections: [
      {
        h2: "Built for Stairs, Lifts and High Rises",
        body:
          "City centre apartment blocks often have goods lifts you need to book and loading bays with time limits. We plan around them so we are not stuck circling the block. For walk up flats in areas like Fallowfield and Rusholme, we bring the manpower to carry safely down tight stairs without scuffing walls or dropping your telly.",
      },
      {
        h2: "One Bedroom Flats and Studios",
        body:
          "Most studio and one bedroom flat moves fit in a single van load. That keeps the cost down and the day short. We wrap the mattress, box up the loose bits if you have not already, and get you into the new place the same day. This is one of our most requested and most affordable jobs.",
      },
      {
        h2: "City Centre Parking and Access",
        body:
          "Parking in Manchester city centre is the number one thing that trips up a flat move. We know which bays and bus lanes to avoid and how to work around a timed loading bay. Tell us the block and the floor when you book and we will plan the run so you are not paying for wasted time.",
      },
      {
        h2: "Fair Prices for Smaller Moves",
        body:
          "Because flat moves are usually smaller, they are usually cheaper. We quote on what you are actually moving rather than a one size fits all figure. If it is only a few large items, our furniture and single item delivery service may be the better call, and we will point you to it.",
      },
    ],
    faqs: [
      {
        q: "Do you charge extra for stairs or no lift?",
        a: "We factor stairs and access into the quote up front so there are no surprises on the day. Just tell us the floor and whether there is a lift when you get in touch.",
      },
      {
        q: "Can you move a studio flat in one trip?",
        a: "Most studios and one bedroom flats go in a single van load, which keeps the price down. We will confirm when we hear what you are moving.",
      },
      {
        q: "Do I need to book a lift or loading bay?",
        a: "If your building has a bookable goods lift or a timed loading bay, book it if you can and let us know the slot. If you are not sure, we will help you work it out.",
      },
    ],
    related: ["house-removals", "furniture-delivery", "student-moves"],
  },
  {
    slug: "man-and-van-hire",
    navLabel: "Man and Van Hire",
    h1: "Hourly Man and Van Hire in Manchester",
    title: "Hourly Man and Van Hire Manchester | Frank’s",
    metaDescription:
      "Flexible man and van hire in Manchester by the hour or the job. One or two movers, a clean van and fair rates across Greater Manchester. Call for a quote today.",
    intro:
      "Sometimes you do not need a full removals firm, you just need a van and a pair of hands for a couple of hours. That is exactly what man and van hire in Manchester is for. Book us by the hour or by the job, add a second mover if the load is heavy, and get your stuff shifted without paying for services you do not need. It is the flexible, cheap man and van option locals in Manchester ask for most.",
    sections: [
      {
        h2: "Hire by the Hour or by the Job",
        body:
          "For a quick job, hourly hire keeps the cost down and gives you full flexibility. For a bigger or longer move, a fixed job price gives you certainty. We will tell you which one works out cheaper for what you are doing rather than pushing the more expensive option.",
      },
      {
        h2: "One Mover or Two",
        body:
          "One man and a van is plenty for boxes, small furniture and single item runs. Add a second mover when there are heavy wardrobes, sofa beds or a lot to carry up stairs. Getting the crew size right first time is the difference between a smooth job and a slow one, so tell us what you are moving.",
      },
      {
        h2: "Clean, Well Kept Vans",
        body:
          "Our vans are clean, insured and properly equipped with blankets, straps and a trolley. Nobody wants their sofa loaded into a filthy van, and we would not do that to you. We serve all of Manchester and nearby areas including Salford, Prestwich and Stretford.",
      },
      {
        h2: "Cheap Man and Van Without the Catch",
        body:
          "Cheap should not mean unreliable. We keep our rates competitive by being efficient, not by cutting corners or hiding fees. Ask for a quote and you get a clear rate before we start. That is why so many Manchester customers come back to us and send their friends.",
      },
    ],
    faqs: [
      {
        q: "How much is man and van hire per hour in Manchester?",
        a: "Our hourly rate depends on whether you need one or two movers and when you book. Tell us the job and we will give you a clear rate before anything starts.",
      },
      {
        q: "Is there a minimum booking?",
        a: "Most jobs have a short minimum so it is worth our while to turn out. We will be upfront about it when you call so there are no surprises.",
      },
      {
        q: "Can I help load to save money?",
        a: "Of course. Plenty of customers muck in to keep the time down. Just leave the heavy and awkward items to us so nothing gets damaged.",
      },
    ],
    related: ["house-removals", "furniture-delivery", "rubbish-removal"],
  },
  {
    slug: "rubbish-removal",
    navLabel: "Rubbish Removal",
    h1: "Man and Van Rubbish Removal in Manchester",
    title: "Man and Van Rubbish Removal in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van rubbish removal and house clearance in Manchester. Responsible waste clearance for furniture, junk and garden waste. Serving Manchester. Call for a quote.",
    intro:
      "Got a pile of junk, an old sofa or a full house to clear? Our man and van rubbish removal service in Manchester loads it, takes it away and disposes of it responsibly, so you are not stuck making trips to the tip. We clear single items, garages, gardens and full properties across Manchester and nearby areas like Cheetham Hill and Wythenshawe. Point at it, and we will get rid of it.",
    sections: [
      {
        h2: "We Load It, You Relax",
        body:
          "Unlike a skip, you do not lift a thing. We carry the rubbish out of the house, garage or garden ourselves and load it into the van. That makes it ideal for heavy items like sofas, mattresses, fridges and broken furniture that you simply cannot shift on your own.",
      },
      {
        h2: "Responsible Disposal",
        body:
          "Household waste has to be passed to a registered waste carrier, and fly tipping carries heavy fines that trace back to the householder. We dispose of what we collect through the proper routes and recycle where we can. If you would like to see our waste carrier registration before we take anything away, just ask.",
      },
      {
        h2: "House and Garage Clearances",
        body:
          "Clearing a full house after a move, a tenancy, a bereavement or [a parent's move into a care home](/moving-guides/moving-a-parent-into-a-care-home-in-manchester/) is a big job, and we handle it with care. We can clear one room or the whole property, including lofts and garages. Tell us roughly how much there is and we will bring the right van and enough hands.",
      },
      {
        h2: "Only Pay for What We Take",
        body:
          "We price on volume, so you only pay for the space your rubbish takes up in the van. That is usually far cheaper than hiring a skip and a lot less hassle. Ask for a quote and we will give you a clear figure for the clearance.",
      },
    ],
    faqs: [
      {
        q: "How do you dispose of the waste?",
        a: "Household waste must be handled by a registered waste carrier. We dispose of what we collect through the proper routes and recycle where we can. Ask us for our waste carrier registration details before booking a clearance.",
      },
      {
        q: "How is rubbish removal priced?",
        a: "We price on how much space your waste takes up in the van, so you only pay for what we actually take. Tell us what you have and we will quote it.",
      },
      {
        q: "Can you clear a full house?",
        a: "Yes. We handle single items right up to full house and garage clearances across Manchester. Let us know the size and we will bring the right van and crew.",
      },
    ],
    related: ["man-and-van-hire", "furniture-delivery", "house-removals"],
  },
  {
    slug: "furniture-delivery",
    navLabel: "Furniture & Single Items",
    h1: "Furniture and Single Item Delivery in Manchester",
    title: "Furniture & Single Item Delivery in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van furniture delivery and single item collection in Manchester. Marketplace pickups, sofas, beds and white goods moved same day. Call for a quote.",
    intro:
      "Bought a sofa on Facebook Marketplace? Picking up a wardrobe from IKEA or a bed from across town? Our furniture and single item delivery service in Manchester collects and delivers large items quickly and carefully. It is the cheap man and van answer for those jobs that are too big for the car but too small for a full removal. We cover Manchester and nearby areas including Chorlton, Salford and Old Trafford.",
    sections: [
      {
        h2: "Marketplace and Shop Collections",
        body:
          "We collect from Facebook Marketplace, Gumtree, eBay and the big furniture shops around Manchester. Send us the pickup and drop off postcodes and a photo of the item, and we will sort the collection so you do not have to borrow a van or bribe a mate.",
      },
      {
        h2: "One Item or a Few",
        body:
          "A single sofa, a fridge, a bed frame or a couple of large boxes, we handle them all. Because it is a small job it stays cheap, and we can often fit you in the same day or next day depending on the run.",
      },
      {
        h2: "Careful Handling and Quick Turnaround",
        body:
          "We wrap and strap items so they arrive in the same condition they left in. We know how to get a two seater up a Manchester staircase without taking a chunk out of the wall. If the item needs dismantling to get it out, we can usually help with that too.",
      },
      {
        h2: "Simple, Fair Pricing",
        body:
          "Single item runs are priced on the distance and how awkward the item is to handle. Give us the two postcodes and a rough description and we will give you a quick quote. No need to book a full removal for one settee.",
        sub: {
          h3: "Single Item Delivery Prices",
          body:
            "Single-item deliveries currently [start from £40](/prices/). The final price depends on the collection and delivery distance, the size and weight of the item, stairs or difficult access and how urgently the collection is needed. For the quickest quote, send us both postcodes and a photo of the item.",
        },
      },
    ],
    faqs: [
      {
        q: "Can you collect a Marketplace purchase for me?",
        a: "Yes, that is one of our most common jobs. Send the collection and delivery postcodes and a photo of the item and we will quote it.",
      },
      {
        q: "Do you deliver same day?",
        a: "Often yes, depending on where the item is and how the day is running. Get in touch and we will tell you the soonest slot.",
      },
      {
        q: "Will you help carry it upstairs?",
        a: "Yes. We carry the item to the room you want it in, not just to the front door. Let us know if there are stairs so we bring enough hands.",
      },
    ],
    related: ["man-and-van-hire", "flat-apartment-removals", "student-moves"],
  },
  {
    slug: "student-moves",
    navLabel: "Student Moves",
    h1: "Student Man and Van in Manchester",
    title: "Student Man and Van in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Cheap student man and van in Manchester. Halls, house shares and end of tenancy moves around Fallowfield, Withington and the universities. Call for a quote.",
    intro:
      "Manchester is a student city, and student moves have their own rhythm: halls to a house share, room to room, or the great August scramble when everyone changes address at once. Our student man and van service is the cheap, no fuss way to shift your stuff around Fallowfield, Withington, Rusholme and the city centre without roping in your flatmates and a hired estate car.",
    sections: [
      {
        h2: "Halls, House Shares and Room Swaps",
        body:
          "Whether you are leaving halls, moving into a shared house or just swapping rooms, we handle the boxes, the bed and the inevitable mountain of clothes. We know the student areas well, so we plan around the tight terraced streets of Fallowfield and the parking around the universities.",
      },
      {
        h2: "Split the Cost With Housemates",
        body:
          "Moving on the same day as your housemates? Share the van and split the cost. It is often the cheapest way for a whole house to move at once, and we can do several drops on one run if the addresses are close together.",
      },
      {
        h2: "End of Tenancy Timing",
        body:
          "Student tenancies tend to end on the same few days in the summer, and those slots fill up fast. Book early for late June through September and you will not be left scrambling. We will work around your checkout time so you are out before the deposit is at risk.",
      },
      {
        h2: "Cheap and Simple",
        body:
          "Students want cheap and reliable, and that is exactly what we aim for. Clear price, on time, sorted. Ask for a quote and we will keep it as low as we sensibly can for the job.",
      },
    ],
    faqs: [
      {
        q: "How much is a student move in Manchester?",
        a: "Student moves are usually small and cheap. Tell us where you are moving from and to and roughly what you have, and we will give you a low, clear quote.",
      },
      {
        q: "Can several of us share one booking?",
        a: "Yes, and it usually works out cheapest that way. We can do multiple drops on one run if the addresses are close by.",
      },
      {
        q: "Do you get busy at the end of tenancy?",
        a: "Very. Late June to September is the peak, so book as early as you can to get the slot you want.",
      },
    ],
    related: ["flat-apartment-removals", "furniture-delivery", "man-and-van-hire"],
  },
  {
    slug: "office-removals",
    navLabel: "Office & Business",
    h1: "Office and Business Removals in Manchester",
    title: "Office & Business Removals in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van office and business removals in Manchester. Desks, IT, stock and small office moves handled with minimal downtime across Greater Manchester. Call for a quote.",
    intro:
      "Moving an office is not just a bigger house move, it is a move where downtime costs money. Our office and business removals service in Manchester shifts desks, chairs, IT kit and stock quickly and carefully, often out of hours, so your business is back up and running fast. We cover the city centre, Salford Quays and business parks across Greater Manchester.",
    sections: [
      {
        h2: "Small Office and Studio Moves",
        body:
          "We are ideal for small offices, studios, salons and shops that do not need a huge corporate removals contract. A man and van, or two, gets you moved without the enterprise price tag. We handle desks, filing, stock and the awkward bits that always get left to the end.",
      },
      {
        h2: "Out of Hours to Cut Downtime",
        body:
          "The best time to move a business is when it is closed. We can work evenings or weekends so you lose as little trading time as possible. Tell us your quiet window and we will plan the move around it.",
      },
      {
        h2: "IT, Stock and Equipment",
        body:
          "Screens, servers and equipment need proper handling. We wrap and secure IT kit and keep everything labelled so it goes back where it belongs at the other end. If you need items dismantled and rebuilt, we can help with that as part of the job.",
      },
      {
        h2: "Priced for Small Business",
        body:
          "We quote clearly on the size of the move and the hours involved, so you can budget it properly. No corporate padding. Ask for a quote and we will give you a straight figure for your office move in Manchester.",
      },
    ],
    faqs: [
      {
        q: "Can you move our office at the weekend?",
        a: "Yes. Out of hours and weekend moves are exactly what we recommend for businesses, to keep downtime to a minimum.",
      },
      {
        q: "Do you handle IT equipment?",
        a: "We wrap and secure screens, servers and equipment and keep everything labelled so reinstallation is quick at the new site.",
      },
      {
        q: "Is this suitable for a small shop or studio?",
        a: "Definitely. Small offices, shops, salons and studios are our sweet spot. Tell us what you have and we will quote it.",
      },
    ],
    related: ["house-removals", "man-and-van-hire", "long-distance-removals"],
  },
  {
    slug: "long-distance-removals",
    navLabel: "Long Distance",
    h1: "Long Distance Man and Van from Manchester",
    title: "Long Distance Man and Van from Manchester to London & UK | Frank's Van and Man Manchester",
    metaDescription:
      "Long distance man and van from Manchester to London and anywhere in the UK. Fixed prices, careful handling and one clear point of contact. Call for a quote.",
    intro:
      "Moving further than across town? We run long distance man and van jobs from Manchester to London and anywhere else in the UK. It is one of our most requested routes, whether you are a student heading south, a professional relocating, or someone who bought furniture at the other end of the country. One driver, one van, one clear price, door to door.",
    sections: [
      {
        h2: "Manchester to London Man and Van: Quick Answer",
        body:
          "Need a man and van from Manchester to London? We provide fixed-price, door-to-door long-distance moves from Manchester to London and across the UK. Your belongings stay in the same van from collection to delivery rather than being transferred between depots. To get a firm quote, send us both postcodes, your preferred moving date, details of stairs or lifts and a rough list or photos of what you are moving.",
      },
      {
        h2: "Manchester to London and Back",
        body:
          "The Manchester to London run is our most popular long distance route, and we do it both ways: man and van [London to Manchester](/moving-guides/moving-to-manchester-from-london/) and Manchester to London. Because it is a single driver and van doing the whole journey, your belongings are not passed between depots or left sitting on a pallet. They go straight from your old door to your new one.",
      },
      {
        h2: "Fixed Prices for Long Journeys",
        body:
          "Long distance jobs are priced as a fixed figure based on the route, the load and the mileage, so you know the cost before we set off. That is far clearer than an hourly rate that balloons in motorway traffic. Ask for a quote with both postcodes and what you are moving and we will give you a firm price.",
      },
      {
        h2: "What We Need to Price a Long-Distance Move",
        body: "We can price most long-distance moves without a home visit. Send us:",
        bullets: [
          "Collection postcode",
          "Delivery postcode",
          "Preferred moving date",
          "Rough list of furniture, boxes and other items",
          "Photos or a short video if the load is difficult to describe",
          "Floor number at both properties",
          "Whether there is a lift",
          "Parking or loading restrictions",
          "Any unusually heavy or awkward items",
          "Any extra collection or delivery stops",
        ],
        outro:
          "We then match the van and number of movers to the job and give you a clear price before the move is booked.",
      },
      {
        h2: "Anywhere in the UK",
        body:
          "It is not just London. We take jobs from Manchester to [Birmingham](/routes/manchester-to-birmingham/), [Coventry](/routes/manchester-to-coventry/), [Leeds](/routes/manchester-to-leeds/), [Liverpool](/routes/manchester-to-liverpool/), [Sheffield](/routes/manchester-to-sheffield/), [Edinburgh](/routes/manchester-to-edinburgh/), [Glasgow](/routes/manchester-to-glasgow/), [Bradford](/routes/manchester-to-bradford/), [York](/routes/manchester-to-york/), [Nottingham](/routes/manchester-to-nottingham/), [Hull](/routes/manchester-to-hull/), [Leicester](/routes/manchester-to-leicester/), [Cambridge](/routes/manchester-to-cambridge/), [Oxford](/routes/manchester-to-oxford/), [Norwich](/routes/manchester-to-norwich/), [Newcastle](/routes/manchester-to-newcastle/), [Bristol](/routes/manchester-to-bristol/), the South Coast and beyond. If you can name the two postcodes, we can price the run. Longer jobs may be best booked a little in advance to lock in the day.",
      },
      {
        h2: "One Point of Contact",
        body:
          "With a big national firm you get a call centre. With us you get the person doing the move. That means fewer crossed wires and someone who actually knows where your stuff is. It is why customers trust us with the longer, higher stakes jobs.",
      },
    ],
    faqs: [
      {
        q: "How much is a man and van from Manchester to London?",
        a: "It is a fixed price based on your load and the exact route. Send both postcodes and a description of what you are moving and we will give you a firm quote.",
      },
      {
        q: "Do you do the London to Manchester direction too?",
        a: "Yes, we run the route both ways. Whether you are moving down to London or up to Manchester, we can price it.",
      },
      {
        q: "Do I need to book long distance moves in advance?",
        a: "It helps. Long journeys take up a full day, so booking ahead means you get the date you want at the best price.",
      },
    ],
    related: ["house-removals", "office-removals", "furniture-delivery"],
    serviceType: "Long-distance removals and man and van",
    areaServedSchema: { "@type": "Country", name: "United Kingdom" },
    recentMovesHeading: "Recent Manchester to London Moves",
  },
  {
    // Transport to and from storage only. The business does not run a storage
    // facility, so this page must never say or imply that it stores anything.
    slug: "student-storage-manchester",
    navLabel: "Student Storage Moves",
    h1: "Student Storage Moves in Manchester",
    title: "Student Storage Moves in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Student storage moves in Manchester: we move your room out of halls or a house share into the storage unit you book, then back again for the new contract. Call for a quote.",
    intro:
      "Student storage in Manchester is two van runs with a gap in the middle: out of halls or a house share when the contract ends, into a storage unit or somewhere safe, and back out again when the next place is ready. We do both runs. We do not run a storage facility ourselves, so you book the unit and we handle the loading, the lifting and the driving at each end. The gap between contracts is wider than most students expect, and in 2026 it changed shape for anyone in a shared house.",
    sections: [
      {
        h2: "Why Manchester Students End Up Needing Storage",
        body:
          "Hall contracts finish in early summer and the next tenancy rarely starts the day after. At the University of Manchester, most 41 week halls end on 1 July 2027 and most 42 week halls end between 3 and 11 July 2027, while the new year's rooms are not handed over until mid September. Manchester Met's 2025/26 halls ran for 44 weeks and ended on 18 July 2026. At Salford's Peel Park Quarter the 42 week contract ends on 22 June 2027. Anyone going home for the summer, or starting a house share in September, has around two months with belongings and nowhere to put them.",
        bullets: [
          "University of Manchester: most 41 week halls end on 1 July 2027 and most 42 week halls between 3 and 11 July.",
          "Manchester Met: 44 week contracts, with 2025/26 rooms cleared by 10am on 18 July 2026.",
          "University of Salford: Peel Park Quarter's 42 week contract ends on 22 June 2027.",
        ],
        outro:
          "Each campus page has the hall by hall detail, for the [University of Manchester](/student-removals/university-of-manchester/), [Manchester Met](/student-removals/manchester-metropolitan-university/) and the [University of Salford](/student-removals/university-of-salford/).",
      },
      {
        h2: "What Happens to Things Left in Halls",
        body:
          "Leaving boxes behind is not a plan. University of Manchester halls do not have storage areas, belongings are not insured outside the dates of your licence agreement, and if anything is left behind the university charges daily until the room is cleared and may dispose of what is not collected. Manchester Met gives you seven days' notice to collect anything left, after which it can dispose of it, and a room booked for the summer can be cleared without notice. Its rooms have to be empty by 10am on the last day of the contract.",
        outro:
          "So the storage run needs booking for the final day of the contract or earlier, not the day after. The University of Manchester sets this out on its [moving out guidance](https://www.residents.manchester.ac.uk/moving-out/moving-guidance/), which is worth reading before you pick a date.",
      },
      {
        h2: "House Shares Changed on 1 May 2026",
        body:
          "Since 1 May 2026, all assured shorthold tenancies in England have become assured periodic tenancies, and landlords can no longer use section 21. For students in shared houses that removes the neat twelve month contract with a fixed end date. Tenants can give notice to leave, and landlords need a legal ground to take the property back.",
        sub: {
          h3: "The Student Possession Ground",
          body:
            "One of those grounds is written for student houses. A landlord can recover a house in multiple occupation let to full time students so it can be relet to students for the next academic year, provided the landlord gave written notice of this at the start of the tenancy, and the possession date falls between 1 June and 30 September. It does not apply to purpose built student accommodation. In practice it means some Manchester house shares will be handed back in the summer, which is exactly the gap a storage run fills. The government summarises the rules in its [Renters' Rights Act overview](https://www.gov.uk/guidance/renters-rights-act-an-overview-for-landlords).",
        },
      },
      {
        h2: "A Storage Unit or a Box Service",
        body:
          "There are two ways to store a student room. A box service collects packed boxes from your room and charges by the week, which suits someone with a suitcase and a few boxes going home for the summer. A self storage unit plus a van suits anyone with furniture, a desk, a bike or a whole house of housemates sharing one unit, because the cost of the unit is split and everything goes in one run.",
        bullets: [
          "Choose a box service for a handful of boxes and no furniture.",
          "Choose a unit and a van for furniture, bikes, or three or four housemates sharing.",
          "Split one unit between housemates and book one van run to collect from each room.",
        ],
        outro:
          "Self storage branches close to the student areas include sites in Hulme, Old Trafford, Salford and the city centre. Pick one close to where you will be living in September rather than where you are leaving, because the return run is the one that happens during the busiest week of the year.",
      },
      {
        h2: "What to Ask the Storage Site Before You Book",
        body:
          "Storage sites have their own rules, and the van has to fit around them. A unit that looked cheap online can add an hour to the job if the loading bay is round the back and the lift is booked out.",
        bullets: [
          "What are the access hours, and are they the same at weekends?",
          "Is there a covered loading bay, and how close is it to the unit?",
          "Does the site provide trolleys, and do upper floor units need a lift booking?",
          "What size unit fits a single room, and what fits a four person house?",
          "Can someone else collect on your behalf if you have already gone home?",
        ],
        outro:
          "Send us the answers with your quote request and we will plan the timing so the van arrives inside the access hours with the load packed in the order it goes in.",
      },
      {
        h2: "What a Student Storage Move Costs",
        body:
          "Storage moves are priced on time, like any local job. One mover with a small van starts from " +
          rate("one-small") +
          ", one mover with a large van from " +
          rate("one-large") +
          ", and two movers with a large van from " +
          rate("two-large") +
          ". A handful of boxes or a single item into a unit can be done as a single item job from " +
          rate("single-item") +
          ".",
        outro:
          "Remember to budget for two runs, one into storage and one back out, plus the storage site's own charge, which is separate from ours. Sharing a van with housemates on both runs is the cheapest way to do it. The full breakdown is on our [prices page](/prices/), and the [van size guide](/our-vans/) helps work out which van a room needs.",
      },
    ],
    faqs: [
      {
        q: "Do you store belongings yourselves?",
        a: "No. We do not run a storage facility. You book the storage unit or box service, and we move your things into it at the end of your contract and back out when the new one starts.",
      },
      {
        q: "Can I leave my things in University of Manchester halls over the summer?",
        a: "No. The university says halls do not have storage areas and belongings are not insured outside your licence dates. Anything left behind is charged daily until cleared and may be disposed of.",
      },
      {
        q: "When do I have to be out of Manchester Met halls?",
        a: "By 10am on the last day of your contract. In 2025/26 that was 18 July 2026. Belongings left behind can be disposed of after seven days' notice.",
      },
      {
        q: "Has the Renters' Rights Act changed student house moves?",
        a: "Yes. Since 1 May 2026, tenancies in England are periodic rather than fixed term. A landlord of a student house in multiple occupation who gave written notice at the start can take it back for new students between 1 June and 30 September.",
      },
      {
        q: "Can housemates share one storage unit and one van?",
        a: "Yes, and it is usually the cheapest way to do it. We collect from each room on one run and load everything into the shared unit.",
      },
      {
        q: "When should I book the return run in September?",
        a: "As early as possible. Mid September is the busiest moving week in Manchester because the halls hand over rooms across the same few days.",
      },
      {
        q: "What does a storage move cost?",
        a:
          "One mover with a large van starts from " +
          rate("one-large") +
          " and a single item job from " +
          rate("single-item") +
          ". Budget for two runs and for the storage site's own charge, which is separate from ours.",
      },
    ],
    related: ["student-moves", "man-and-van-hire", "furniture-delivery"],
    serviceType: "Student storage moves",
    recentMovesHeading: "Recent Student Storage Moves",
  },
  {
    // Same-day availability is never guaranteed (see serviceDetails). This page
    // must say availability is confirmed when you call, not promise a van.
    slug: "same-day-man-and-van",
    navLabel: "Same-Day Man and Van",
    h1: "Same-Day Man and Van in Manchester",
    title: "Same-Day Man and Van in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Same-day man and van in Manchester when a van and crew are free. Loading rules, kerb blips and late completions explained, with prices from our rate card. Call to check today.",
    intro:
      "A same-day man and van in Manchester comes down to two questions: is a van and crew free today, and is there somewhere legal to stop at both ends. We answer the first as soon as you call, and we plan the second before we set off. Same-day slots depend on how the day's runs fall, so we never promise one before we have checked, but a single item, a flat or a room is often something we can fit in.",
    sections: [
      {
        h2: "How a Same-Day Booking Works",
        body:
          "Call or send a quote request with both postcodes, what needs moving and the floor at each end. We check the day's runs and tell you straight away whether a van is free and roughly when. Small jobs fit into gaps more easily than a full house, so the more precisely you describe the load, the better the chance of a slot today.",
        bullets: [
          "Both postcodes, and whether either end is a flat with a lift.",
          "A list or a photo of the items, including anything heavy or awkward.",
          "Any time you have to be out of, or into, the property by.",
          "Whether keys are in hand or still waiting on a solicitor.",
        ],
        outro:
          "If today is already full, we will tell you that rather than keep you waiting, and offer the earliest slot we do have.",
      },
      {
        h2: "Parking When There Is No Time to Book a Bay",
        body:
          "The usual way to guarantee a space for a removal van is not available on the day. Manchester City Council will suspend a pay and display bay for domestic removals, or issue a dispensation to park on yellow lines, but both cost £30 a day and need a minimum of five working days' notice. A same-day move has to work within the ordinary loading rules instead.",
        outro:
          "Those rules are more generous than most people think. Many traffic orders let a vehicle stop on single or double yellow lines to load or unload, and the council says you can load for as long as it takes, provided the vehicle is moved immediately afterwards. Loading is observed, so a civil enforcement officer can issue a ticket if it is not genuine. The council sets this out on its [loading and unloading page](https://www.manchester.gov.uk/parking/tickets-and-fines/parking-restrictions/loading-and-unloading), and our guide to [reserving parking for a move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) covers the bookable options for when you do have notice.",
      },
      {
        h2: "Where a Van Cannot Stop at All",
        body:
          "Some kerbs are off limits even for loading, and a same-day move has no time to find out the hard way. Rule 247 of the Highway Code says not to load or unload where there are yellow markings on the kerb and upright signs showing restrictions. The council adds pedestrian crossing zigzags and anywhere signed no stopping, such as bus stops, taxi ranks, school markings and disabled bays, and a breach can mean a fine of up to £70.",
        bullets: [
          "Kerb blips: short yellow marks on the kerb mean a loading ban at the times on the nearby sign.",
          "Bus lanes: their hours differ from place to place and are signed, and a lane with no times shown applies around the clock.",
          "Bus gates: the council warns they may not show up on a satnav, so a route planned on a phone can still drive straight through one.",
        ],
        outro:
          "Around the universities the biggest one is Oxford Road, which is closed to general traffic from 6am to 9pm every day. Our [University of Manchester](/student-removals/university-of-manchester/) page covers the approach to the halls on that corridor.",
      },
      {
        h2: "No Clean Air Charge for the Van",
        body:
          "A same-day van can come from anywhere in the region without a daily charge. There are no clean air charges to drive anywhere in Greater Manchester. On 23 January 2025 the government approved an investment-led clean air plan with no charging zone, the local authorities have since removed the signs, and Greater Manchester Police has taken over the cameras for its own use.",
        outro:
          "The detail of the plan is on the [Clean Air Greater Manchester](https://cleanairgm.com/clean-air-plan/) site. For you it simply means the price of a same-day job is the van, the crew and the time, with no zone charge on top.",
      },
      {
        h2: "When Completion Day Runs Late",
        body:
          "House sales are one of the reasons plans change on the day. Under the Law Society's Standard Conditions of Sale, money that reaches the seller after 2pm is treated as arriving on the next working day, so a chain that runs late can push the keys into the afternoon or beyond. A van booked for the morning may not be able to wait that long.",
        outro:
          "If that happens, call us with the time the solicitor expects the keys and we will tell you whether an afternoon slot is free. Keep the van waiting as short as possible by having everything boxed and by the door before it arrives.",
      },
      {
        h2: "Jobs That Suit a Same-Day Van",
        body:
          "Same-day works best for jobs that fit one van and a few hours. A sofa or a bed from a seller across town, a room out of halls, a studio flat or a load into a storage unit are all the kind of job that can slot into a gap in the day.",
        bullets: [
          "Single items and Marketplace pickups from a seller across town.",
          "Studio and one bedroom flat moves that fit a single van load.",
          "Student room moves and runs into or out of a storage unit.",
        ],
        outro:
          "Single items have their own page on [furniture delivery](/services/furniture-delivery/), and storage runs are covered on [student storage moves](/services/student-storage-manchester/). A full house on the same day is possible occasionally, but it needs two movers and most of a day, so the chance of a slot is much lower. Ask anyway, and we will tell you honestly.",
      },
      {
        h2: "What a Same-Day Move Costs",
        body:
          "A same-day job is priced the same way as any other local move, on time. One mover with a small van starts from " +
          rate("one-small") +
          ", one mover with a large van from " +
          rate("one-large") +
          ", two movers with a large van from " +
          rate("two-large") +
          ", and a single item collection and drop from " +
          rate("single-item") +
          ". Minimum bookings are typically two to three hours.",
        outro:
          "Access at both ends is what moves the price, especially a long carry from the nearest legal stopping point or stairs with no lift. The full breakdown is on our [prices page](/prices/).",
      },
    ],
    faqs: [
      {
        q: "Can you guarantee a same-day van?",
        a: "No, and nobody honest can. Same-day slots depend on how the day's runs fall. Call with the details and we will tell you straight away whether a van is free and roughly when.",
      },
      {
        q: "Can I get a parking suspension for a same-day move?",
        a: "No. Manchester City Council needs a minimum of five working days' notice for a bay suspension or a yellow line dispensation, both at £30 a day. A same-day move uses the normal loading rules instead.",
      },
      {
        q: "Can a van load on double yellow lines in Manchester?",
        a: "Often, yes. Many traffic orders allow loading on single and double yellow lines for as long as it takes, as long as the van moves straight afterwards. You cannot load where kerb blips and signs show a loading ban, on crossing zigzags or where signs say no stopping.",
      },
      {
        q: "Is there a Clean Air Zone charge for vans in Manchester?",
        a: "No. There are no clean air charges anywhere in Greater Manchester. The government approved a non-charging clean air plan on 23 January 2025.",
      },
      {
        q: "My keys are late on completion day. Can you help?",
        a: "Call us with the time your solicitor expects the keys. Money that arrives after 2pm is treated as arriving the next working day under the standard conditions, so we will check whether an afternoon slot is free.",
      },
      {
        q: "What jobs are easiest to fit in on the same day?",
        a: "Single items, Marketplace pickups, studio and one bedroom flats, student rooms and storage runs. A full house is possible occasionally but much harder to fit in at short notice.",
      },
      {
        q: "How much is a same-day man and van?",
        a:
          "The same as any local job. One mover with a large van starts from " +
          rate("one-large") +
          " and a single item from " +
          rate("single-item") +
          ", with minimum bookings typically two to three hours.",
      },
    ],
    related: ["man-and-van-hire", "furniture-delivery", "flat-apartment-removals"],
    serviceType: "Same-day man and van",
  },
  {
    slug: "packing-services",
    navLabel: "Packing Services",
    h1: "Packing Services in Manchester",
    title: "Packing Services in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Packing services in Manchester: a full pack, a part pack or just the fragile things, added to your move. Why who packed the box matters, and what to do with the cardboard. Call for a quote.",
    intro:
      "Packing services in Manchester are an optional extra on any move, added only if you want them. Some people want every room boxed before the van arrives, some want only the kitchen and the glassware, and some just want to know how to pack so the move goes quickly. We do all three, and we are honest about the one thing that matters most: who packed a box changes who is responsible if something inside it breaks.",
    sections: [
      {
        h2: "Full Pack, Part Pack or the Fragile Things",
        body:
          "Packing adds time to the job rather than a fixed fee, so you choose how much of it you want. A full pack suits anyone short of time or moving a whole house. A part pack covers the rooms that take longest, usually the kitchen, the loft and anywhere with glass. A fragile-only pack leaves the books and clothes to you and puts the breakables in our hands.",
        bullets: [
          "Full pack: every room boxed, wrapped and labelled before loading.",
          "Part pack: the kitchen, glassware, pictures and mirrors, or whichever rooms you choose.",
          "Fragile only: plates, glasses, lamps, screens and ornaments wrapped and boxed properly.",
        ],
        outro:
          "Tell us which you want when you ask for a quote, along with roughly how many rooms, so we allow the right time and bring enough materials.",
      },
      {
        h2: "Why Who Packed the Box Matters",
        body:
          "This is the part most people only find out after something breaks. The British Association of Removers says that under most removal company insurances, the company can only accept liability for damage to items it packed itself. A box of glasses you packed and taped up is, in most cases, your responsibility even if it travels in our van.",
        outro:
          "So if there is anything valuable or fragile, it is worth having it packed professionally even when you box everything else yourself. The association's [packing tips](https://bar.co.uk/top-ten-packing-tips/) explain the point in more detail, and what our own cover includes is set out on our [insurance and compliance page](/insurance-and-compliance/).",
      },
      {
        h2: "Appliances and Items to Sort Before Packing Day",
        body:
          "Some things need dealing with before anyone starts boxing. The British Association of Removers notes that, unless agreed in advance, a removal company will not disconnect gas or electric appliances such as cookers, nor white goods with water hoses such as dishwashers and washing machines. Gas appliances need a Gas Safe registered engineer, and anything with water in it needs draining or defrosting first.",
        bullets: [
          "Book a Gas Safe engineer for a gas cooker well before moving day.",
          "Defrost the freezer the day before and drain the washing machine.",
          "Keep gas bottles, fuel, paint and other flammable items out of packed boxes and tell us if you have any.",
          "Keep passports, keys, medication and chargers in a bag that travels with you, not in the van.",
        ],
      },
      {
        h2: "Packing for a Manchester Flat or Terrace",
        body:
          "How a house is packed changes how fast it can be carried. A Victorian terrace in Levenshulme or Chorlton often has a narrow staircase, and a city centre apartment has a goods lift with a booked slot and other residents waiting. Both reward small, heavy boxes and large, light ones rather than a few enormous boxes nobody can lift down a stairwell.",
        bullets: [
          "Books and tins go in small boxes, bedding and cushions in large ones.",
          "Every box is labelled with the room it is going to, not the room it came from.",
          "Boxes are stacked by the door in the order they will be loaded, so the van fills without a second trip.",
        ],
        outro:
          "In a building with a booked lift, a well packed flat can be the difference between finishing inside the slot and having to book another. Our [flat and apartment removals](/services/flat-apartment-removals/) page covers the lift and loading bay side of the job.",
      },
      {
        h2: "Getting Rid of the Cardboard Afterwards",
        body:
          "A packed house leaves a lot of cardboard behind. In Manchester the blue bin is for paper and card, and the council asks you to crush down boxes and large pieces of cardboard so as much as possible fits. Recycle for Greater Manchester adds that boxes should be flattened and cleared of bubble wrap, plastic and polystyrene first, and that cardboard can also go to a recycling centre.",
        outro:
          "If you are taking it to a recycling centre in a van or a hire van yourself, you need a free van permit. You apply two working days before your first visit, the van must be registered to a home address in one of the nine Greater Manchester councils, and the permit covers 18 visits a year, resetting on 1 April. Vans over 5.3 metres or 3.5 tonnes are not allowed, and trade waste is not accepted. The rules are on the [van permit page](https://recycleforgreatermanchester.com/van-permit/).",
      },
      {
        h2: "Materials and What Packing Costs",
        body:
          "Packing adds time to the job, and our rate card charges for time. One mover with a small van starts from " +
          rate("one-small") +
          ", one mover with a large van from " +
          rate("one-large") +
          ", and two movers with a large van from " +
          rate("two-large") +
          ". Boxes, tape and wrapping materials are priced on the quote, depending on how much of the house you want packed.",
        outro:
          "A part pack of the kitchen and the fragile items is usually the best value, because those are the rooms that take longest to do yourself and the ones most likely to break. The full pricing breakdown is on our [prices page](/prices/).",
      },
    ],
    faqs: [
      {
        q: "Do I have to use your packing service?",
        a: "No. Packing is an optional extra, added only if you want it. Plenty of people pack themselves and ask us to do only the fragile items.",
      },
      {
        q: "Are boxes I pack myself covered if something breaks?",
        a: "Usually not. The British Association of Removers says most removal company insurances only accept liability for damage to items the company packed. Have fragile and valuable items packed professionally if you want them covered.",
      },
      {
        q: "Will you disconnect my washing machine or cooker?",
        a: "Not unless it is agreed in advance. Gas appliances need a Gas Safe registered engineer, and washing machines and dishwashers need disconnecting and draining before moving day.",
      },
      {
        q: "Can you pack just the kitchen?",
        a: "Yes. The kitchen and the glassware are the most common part pack, because they take longest and break most easily.",
      },
      {
        q: "What should I not put in a packed box?",
        a: "Gas bottles, fuel, paint and other flammable items should stay out of packed boxes, and passports, keys, medication and chargers should travel with you rather than in the van.",
      },
      {
        q: "What do I do with the empty boxes in Manchester?",
        a: "Flatten them for the blue bin, which takes paper and card, or take them to a recycling centre. A van at a recycling centre needs a free Recycle for Greater Manchester permit, applied for two working days before your first visit.",
      },
      {
        q: "How much does packing cost?",
        a:
          "Packing adds time to the job, and our rate card starts from " +
          rate("one-small") +
          " for one mover, with materials priced on the quote. A part pack of the kitchen and fragile items is usually the best value.",
      },
    ],
    related: ["house-removals", "flat-apartment-removals", "long-distance-removals"],
    serviceType: "Packing services",
  },
  {
    // Transport to and from storage only. The business does not run a storage
    // facility. Student contract gaps live on student-storage-manchester, so
    // this page covers households: house sales, completion gaps, decluttering.
    slug: "self-storage-removals",
    navLabel: "Self-Storage Removals",
    h1: "Self-Storage Removals in Manchester",
    title: "Self-Storage Removals in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Self-storage removals in Manchester: your home moved into the storage unit you book and back out again when the next house is ready. Completion gaps, drive-up units and insurance explained.",
    intro:
      "Self-storage removals in Manchester are two moves with a gap between them: your belongings go into a storage unit, and later they come out again to a new address. We do both legs. We do not run a storage facility, so you choose and book the unit, and we handle the loading, the driving and the unloading at each end. Most of the jobs are households caught between one home and the next.",
    sections: [
      {
        h2: "Why Households Use Self Storage",
        body:
          "Self storage is a bigger part of moving house than most people realise. The Self Storage Association UK's 2026 industry report counts 3,143 stores across the country at 74.5% occupancy, and says 76% of use is by domestic customers, with lack of space at home the main reason given. In Manchester that usually means a house sale, a rental that ends before the next one starts, or a home being emptied so it can be decorated or sold.",
        outro:
          "Whatever the reason, the van work is the same shape: a load in, a gap, and a load out. Planning both legs together is what keeps the cost down. The association publishes its figures in its [annual industry report](https://ssauk.com/publications/uk-annual-industry-report-2026.html).",
      },
      {
        h2: "When Completion Dates Do Not Line Up",
        body:
          "The most common household storage job starts with a house sale. The government's home buying guide explains that the completion date is confirmed at exchange of contracts, often around two to four weeks later, and that keys are often handed over around lunchtime on completion day. It also notes that delays in moving money, which are more common in long chains, can stop you getting into a property when you expected to.",
        outro:
          "If the sale of your old home completes before the purchase of the new one, everything has to go somewhere in between. Storage fills that gap. Book the first leg for your sale completion date and leave the second leg flexible until the new completion date is fixed. The steps are set out in the government's [how to buy a home guide](https://www.gov.uk/government/publications/how-to-buy-a-home/how-to-buy).",
      },
      {
        h2: "Drive-Up Units and Indoor Units",
        body:
          "The type of unit changes how long the van spends at the storage site. A drive-up unit is a garage style unit the van can reverse up to, so the load goes straight in. An indoor unit sits inside a building, which means trolleys, corridors and sometimes a lift between the van and the door. Both work, but an indoor unit on an upper floor adds time at each end.",
        bullets: [
          "Apex Self Storage in Hulme, 130/140 Princess Road, M16 7BY, has external drive-up units with 24-hour access. Its reception is open weekdays 8.30am to 5.30pm and Saturday mornings.",
          "Safestore Old Trafford is at City Park, 34 Brindley Road, M16 9HQ.",
          "Shurgard Salford, on North Phoebe Street, M5 4EA, offers access seven days a week from 7am.",
        ],
        outro:
          "Access hours differ from site to site, and a unit whose gate shuts before the van arrives turns a one visit job into two. Check the hours for the day of your move, and tell us whether the unit is drive-up or indoor when you ask for a quote.",
      },
      {
        h2: "Loading a Unit You Will Need to Get Into",
        body:
          "A house going into storage for a few weeks is not the same as a house going into storage for a year. If there is any chance you will need something before the move out, the order the unit is loaded in matters more than how neatly it is packed.",
        bullets: [
          "Furniture and boxes you will not need go in first, at the back.",
          "Seasonal clothes, paperwork and anything you might need go in last, at the front.",
          "A clear walkway down one side lets you reach the middle without unloading the lot.",
          "Every box is labelled on two sides with its room and a short list of what is inside.",
        ],
        outro:
          "The same thinking applies to the return leg. We unload into the new home room by room, so the labels written on the way in save time on the way out. Our [packing services](/services/packing-services/) cover the boxing if you would rather not do it yourself.",
      },
      {
        h2: "Insurance and What a Unit Can Hold",
        body:
          "Goods in a storage unit remain your responsibility. The Self Storage Association UK says customers will be required to have insurance cover against loss or damage for the period of storage, and some operators, including Apex, price their units with insurance not included. Check whether the site's own cover suits you before the first leg, not after.",
        outro:
          "Some things cannot go into storage at all. The association lists firearms, illegal substances, explosives, dangerous weapons and anything harmful to public health. Operators set their own rules on items such as food, so ask the site before packing anything perishable.",
      },
      {
        h2: "Storing Things to Sell a House",
        body:
          "Not every storage job is a gap between homes. Some people put part of a house into storage while it is on the market, so rooms look bigger and viewings go more smoothly, and some clear a house before decorating. These jobs are usually smaller, a room or two of furniture and boxes, and they often need a second trip later when the house sells.",
        outro:
          "If you are clearing a room for good rather than storing it, that is a different job, and anything heading to the tip can go at the same time. Students between hall and house contracts have their own page on [student storage moves](/services/student-storage-manchester/).",
      },
      {
        h2: "What a Self-Storage Move Costs",
        body:
          "Each leg is priced on time like any local move. One mover with a large van starts from " +
          rate("one-large") +
          ", two movers with a large van from " +
          rate("two-large") +
          ", and two movers with a Luton van from " +
          rate("two-luton") +
          ". Minimum bookings are typically two to three hours.",
        outro:
          "Budget for two legs and for the storage site's own charge, which is separate from ours. A drive-up unit close to where you are moving from or to keeps both legs shorter. The full breakdown is on our [prices page](/prices/).",
      },
    ],
    faqs: [
      {
        q: "Do you provide the storage?",
        a: "No. We do not run a storage facility. You book the unit with a storage operator, and we move your belongings into it and back out again.",
      },
      {
        q: "How long is the gap between exchange and completion?",
        a: "The government's home buying guide says the completion date is confirmed at exchange, often around two to four weeks later, though the two can happen on the same day.",
      },
      {
        q: "Is a drive-up unit better for a removal?",
        a: "It is usually quicker, because the van reverses up to the unit and the load goes straight in. An indoor unit on an upper floor adds trolley and lift time at both ends.",
      },
      {
        q: "Do I need insurance for a storage unit?",
        a: "Usually, yes. The Self Storage Association UK says customers will be required to have insurance cover for loss or damage during storage, and goods in the unit remain your responsibility.",
      },
      {
        q: "What can't I put in a storage unit?",
        a: "Firearms, illegal substances, explosives, dangerous weapons and anything harmful to public health. Operators set their own rules on items such as food.",
      },
      {
        q: "Can you move everything out of storage when my new house completes?",
        a: "Yes. Tell us the new completion date as soon as it is fixed, and we will book the second leg around when the keys are released.",
      },
      {
        q: "How much does a self-storage removal cost?",
        a:
          "Each leg is priced on time. Two movers with a large van start from " +
          rate("two-large") +
          ", with minimum bookings typically two to three hours. The storage site's charge is separate.",
      },
    ],
    related: ["house-removals", "packing-services", "student-storage-manchester"],
    serviceType: "Self-storage removals",
  },
  {
    slug: "furniture-dismantling",
    navLabel: "Furniture Dismantling",
    h1: "Furniture Dismantling and Assembly in Manchester",
    title: "Furniture Dismantling and Assembly in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Furniture dismantling and reassembly in Manchester. What IKEA's own service will not take apart, what charities and the council need, and how it is priced.",
    intro:
      "We take furniture apart so it gets out of one door and into another, and we put it back together at the other end. Beds, wardrobes, desks and dining tables are the usual jobs, flat pack or solid. It is often the part of a Manchester move nobody else will do: the shop that built it will not dismantle it, the charity wants it whole, and the council wants it on the pavement by seven in the morning.",
    sections: [
      {
        h2: "Taking It Apart So It Fits",
        body:
          "Most dismantling happens because something will not turn a corner. A king size bed frame, a double wardrobe or a corner desk that went up in a room will not always come back down a staircase or into a lift in one piece. We take it down to the parts that travel, keep every fixing with the piece it came from, and rebuild it in the room where it is going rather than in the hallway.",
        outro:
          "On a [house removal](/services/house-removals/) it is part of the same booking and the same crew. It can also be a job on its own, when you are keeping the furniture but changing rooms, or clearing a room for a decorator.",
      },
      {
        h2: "IKEA Will Build It but Will Not Take It Apart",
        body:
          "IKEA's assembly service is carried out by independent contractors on the TaskRabbit platform, and its terms list what is out of scope. The first item on that list is removal, dismantling or dismounting furniture or fixtures. The same terms exclude non-IKEA products and anything bought from IKEA's RE-shop or re-use range.",
        bullets: [
          "IKEA's service will assemble new IKEA furniture.",
          "It will not take any furniture apart, IKEA or otherwise.",
          "It will not rebuild second-hand IKEA furniture or anything from another shop.",
        ],
        outro:
          "So when a PAX or a MALM has to come out of a flat in Ancoats and go back up in a house in Levenshulme, that half of the job falls to whoever is moving it. If you are collecting new flat pack from the Manchester store in Ashton-under-Lyne or the Warrington store, our [furniture delivery](/services/furniture-delivery/) service brings it home and we can build it on the same visit. IKEA sets out the exclusions in its [services terms and conditions](https://www.ikea.com/gb/en/customer-service/terms-conditions/services-terms-and-conditions-pub8c206171/).",
      },
      {
        h2: "Selling It Back to IKEA Means Building It First",
        body:
          "If the furniture is not coming with you, IKEA's Buy Back scheme will make an offer on some used IKEA pieces, but only built. Its terms say that if a product is returned not fully and correctly assembled, it will not be able to provide an offer, and the scheme only handles complete, assembled and fully functional pieces. System wardrobes, including PAX and its interiors, are not accepted at all.",
        bullets: [
          "As new, with no scratches: 45% of the original price.",
          "Very good, with minor scratches: 35%.",
          "Well used, with several scratches: 25%.",
        ],
        outro:
          "A wardrobe that has already been taken down for a move has to go back up before it can go back to IKEA. If that is the plan, tell us when you book and we will rebuild it rather than leave it flat.",
      },
      {
        h2: "Charities Want It Whole",
        body:
          "Giving furniture away is the other common ending, and the rules are about completeness. The British Heart Foundation will not accept items with missing parts that affect their use, and gives a wardrobe with missing doors and a chest of drawers with a drawer missing as examples. A missing handle is fine. Upholstered items need their fire safety label attached before it can sell them on.",
        outro:
          "Some charities will not take flat pack at all. Emmaus in Mossley lists flat-pack furniture and wall units among the things it does not accept. So if a piece is being dismantled to be [donated](/moving-guides/donating-furniture-in-manchester/), keep the doors, drawers and shelves with the carcass, keep the fixings, and do not cut the label off the sofa to make it look tidier.",
      },
      {
        h2: "When It Goes Out for the Council",
        body:
          "Manchester City Council gives each household one free bulky collection a year of up to three items. After that it charges £32 for up to three items and £64 for up to six. It will not collect from inside the property, from front gardens, driveways or bin stores: items go on the pavement at the front, out by 7am on the day and not before 5pm the evening before. It will not take anything too big or heavy for two people to lift safely, anything with sharp edges, or glass tables and large mirrors.",
        outro:
          "That is where dismantling earns its keep. A double wardrobe two people cannot lift becomes six panels they can, and the screws and brackets come out rather than sticking from the edges. Trafford is explicit about it: its collection takes up to five items for £44.10, nothing over three metres long, and all exposed nails or screws removed, covered or made safe. In an apartment block the council is just as clear that shared bin stores are not the place for bulky items, which comes up on most [flat moves](/services/flat-apartment-removals/).",
      },
      {
        h2: "Sofas Have to Be Burned, Not Buried",
        body:
          "Old sofas and armchairs are a special case. Government guidance on upholstered domestic seating says it must be incinerated, that no other treatment such as landfill is allowed, and that it must not be mixed with other waste during collection and storage. It covers sofas, armchairs, recliners, kitchen and office chairs with upholstery, futons and bean bags.",
        outro:
          "So a sofa that will not go through the new front door, and is not being kept, cannot simply go in a skip with everything else. We take it as a separate item on a [clearance](/services/rubbish-removal/) so it goes where it has to. The rules are set out in the government's [guidance on waste upholstered seating](https://www.gov.uk/guidance/manage-waste-upholstered-domestic-seating-containing-pops).",
      },
      {
        h2: "How Dismantling Is Priced",
        body:
          "Dismantling and reassembly are priced on time, as part of the move or on their own. One mover with a small van starts from " +
          rate("one-small") +
          ", one mover with a large van from " +
          rate("one-large") +
          " and two movers with a large van from " +
          rate("two-large") +
          ". A bed takes minutes. A fitted PAX with sliding doors takes a good deal longer, so tell us what the pieces are and we will price the time properly.",
        outro:
          "Minimum bookings are typically two to three hours, and every rate is [published rather than given over the phone](/prices/).",
      },
    ],
    faqs: [
      {
        q: "Do removal companies dismantle furniture?",
        a: "Not always. The British Association of Removers' Code of Practice lists dismantling and rebuilding bedroom and kitchen furniture among the services a remover would not normally provide, and tells members to point that out. We do it as part of the move, so ask any firm before you book.",
      },
      {
        q: "Will IKEA dismantle my furniture for a move?",
        a: "No. IKEA's assembly service, carried out by TaskRabbit contractors, lists removal, dismantling or dismounting furniture among the work it does not do. It also excludes non-IKEA products and second-hand IKEA from its re-use range.",
      },
      {
        q: "Can I sell my IKEA wardrobe back to IKEA after taking it apart?",
        a: "Not while it is in pieces. IKEA Buy Back only makes offers on complete, assembled and fully functional products, and it does not accept system wardrobes such as PAX at all.",
      },
      {
        q: "Will a charity take my wardrobe if I have taken it apart?",
        a: "It depends on the charity and on the parts. The British Heart Foundation refuses items with missing parts that affect their use, such as a wardrobe missing its doors, and Emmaus Mossley does not take flat-pack furniture. Keep every part together.",
      },
      {
        q: "Does Manchester council want furniture dismantled for a bulky collection?",
        a: "It does not require it, but it will not collect anything too big or heavy for two people to lift safely, or with sharp edges. Taking a large piece down to panels is often what makes it collectable.",
      },
      {
        q: "Can an old sofa go in a skip?",
        a: "No. Government guidance says waste upholstered seating must be incinerated, not landfilled, and kept separate from other waste.",
      },
      {
        q: "How long does dismantling a bed or wardrobe take?",
        a: "A standard bed frame is quick. A large fitted wardrobe with sliding doors and internal fittings takes much longer, so we price it on time once we know what the pieces are.",
      },
    ],
    related: ["house-removals", "furniture-delivery", "rubbish-removal", "flat-apartment-removals"],
    serviceType: "Furniture dismantling and assembly",
  },
  {
    slug: "loading-unloading",
    navLabel: "Loading and Unloading",
    h1: "Loading and Unloading Help in Manchester",
    title: "Loading and Unloading Help in Manchester | Frank's Van and Man Manchester",
    metaDescription:
      "Loading and unloading help in Manchester for a van you have hired, a container or a storage unit. Tip limits, yellow line loading rules and container permits.",
    intro:
      "Loading and unloading help is labour without our van. You have hired the vehicle, booked a container or rented a storage unit, and you need people who know how to fill it. We bring the hands, the blankets, the straps and a trolley, load it so it travels, and unload it at the other end if you want us there too.",
    sections: [
      {
        h2: "You Bring the Van, We Bring the Crew",
        body:
          "Most of the jobs are self-drive moves. Someone has hired a Luton for the weekend to save on a full removal and has realised that the hard part is not the driving, it is getting a three seater down two flights of stairs and a washing machine up a tail lift. Others are containers dropped on a driveway, freight deliveries that arrive on a pallet with nobody to carry them in, and storage units that need filling in a morning.",
        outro:
          "If it turns out simpler for us to bring the van as well, that is [man and van hire](/services/man-and-van-hire/), and we will tell you which works out cheaper for the load.",
      },
      {
        h2: "What a Hired Luton Can and Cannot Carry",
        body:
          "A Luton is the van most people hire, and it is [covered by an ordinary car licence](/moving-guides/what-size-van-do-i-need-for-my-move/) because it is built to sit at 3,500kg. That limit is the whole van, loaded. Northgate's Mercedes Sprinter Luton, for example, has a gross weight of 3,500kg and a payload of 892kg, which is the weight of everything you put in it.",
        bullets: [
          "Under a tonne of payload goes quickly with books, a solid wood wardrobe and a full fridge freezer.",
          "Heavy items go in first, low and against the bulkhead, so the van steers properly.",
          "Soft items fill the gaps, so nothing shifts on the Mancunian Way.",
        ],
        outro:
          "There is no clean air charge on top. Greater Manchester's approved Clean Air Plan does not include a charging zone, there are no charges for vans to drive on local roads, and the old zone signs have been taken down. The details are on the [Clean Air Greater Manchester FAQs](https://cleanairgm.com/faqs/).",
      },
      {
        h2: "A Hired Luton Is Too Long for the Tip",
        body:
          "This is the one that catches people at the end of a self-drive move. Greater Manchester's recycling centres do not let in any van over 5.3 metres long or 3.5 tonnes. The Sprinter Luton above is 6,750mm long, so whatever is left over after the move cannot go to the tip in the van you hired for it.",
        outro:
          "A smaller hire van can go, but it needs a permit: hire vans are included, the van must be under 5.3 metres, and you apply at least two working days before your first visit. The permit is free and allows 18 visits a year. If the leftovers cannot wait two days, a [clearance in our van](/services/rubbish-removal/) is the quicker route. The rules are on Recycle for Greater Manchester's [van permit page](https://recycleforgreatermanchester.com/van-permit/).",
      },
      {
        h2: "Loading on a Yellow Line Has to Be Continuous",
        body:
          "Manchester allows loading and unloading on many single and double yellow lines, but on its own terms. The council's wording is that you can load or unload for as long as it takes, but the vehicle must be moved immediately after you have finished. Loading is observed, a civil enforcement officer can issue a ticket if it is not reasonable, and the fine is up to £70.",
        bullets: [
          "The van has to be visibly in use, not parked while everyone has a cup of tea.",
          "Residents' bays are off limits unless you hold a valid residents or visitors permit for that zone.",
          "Disabled bays cannot be used for loading at all.",
        ],
        outro:
          "That is exactly what a crew buys you on a self-drive move: the van is being loaded the whole time it is there, so it looks like what it is. Where the street will not allow it, [reserving parking for the move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) is the other option.",
      },
      {
        h2: "A Container on the Street Needs a Month",
        body:
          "A storage container or a removal pod on the road in Manchester needs the council's permission first. The permit costs £265 for 28 days, made up of a £90 inspection fee and a £175 permit, and you need public liability insurance of at least £10 million and a scale plan of the site. The council says it will contact you within 20 working days, and it will not grant permission after the event.",
        bullets: [
          "Containers under 3 metres by 2 metres are normally suitable for the highway.",
          "Anything over 5 metres by 2 metres needs express approval.",
          "It must be guarded by three traffic cones, lit in the dark and marked with the owner's name and phone number.",
        ],
        outro:
          "Stockport is quicker to price but no lighter on cover: £149 for the first seven days and £54 for each seven after, with at least £5 million of public liability insurance. Most people put the container on a drive instead, which needs none of this.",
      },
      {
        h2: "Filling a Storage Unit in One Visit",
        body:
          "Storage sites set their own rules, and the ones that matter for loading are hours and parking. Big Yellow's Manchester store on New Elm Road, for example, runs extended access from 5am to 11pm and gives free covered parking while you are on site, but it is clear that you cannot park and go off site. The van is there to be unloaded, not left.",
        outro:
          "A crew means the unit is filled in one visit rather than three, and stacked so the boxes you need first are at the front. If you want us to do the driving as well, that is a [self-storage removal](/services/self-storage-removals/).",
      },
      {
        h2: "How Loading Help Is Priced",
        body:
          "Labour-only work is priced on time, and we quote it before the day once we know what is being loaded, how many floors are involved and whether we are needed at both ends. Minimum bookings are typically two to three hours.",
        outro:
          "Tell us the van size, the floors and the big items, and every rate we work from is [published rather than given over the phone](/prices/).",
      },
    ],
    faqs: [
      {
        q: "Can you just load a van I have hired?",
        a: "Yes. That is the whole service: you hire and drive the van, we load it, and we can unload it at the other end as well if you want us there.",
      },
      {
        q: "Can I take a hired Luton to the tip in Greater Manchester?",
        a: "Usually not. The recycling centres do not let in vans over 5.3 metres long or 3.5 tonnes, and a typical Luton such as Northgate's Sprinter is 6,750mm long. A smaller hire van can go with a free permit applied for two working days ahead.",
      },
      {
        q: "Is there a clean air charge for a hired van in Manchester?",
        a: "No. Greater Manchester's approved Clean Air Plan does not include a charging zone, and there are no charges for vans driving on local roads.",
      },
      {
        q: "How long can a van stay on a yellow line while we load?",
        a: "As long as the loading takes, as long as it is continuous. Manchester's rule is that the vehicle must be moved immediately after loading finishes, loading is observed, and the fine is up to £70.",
      },
      {
        q: "Do I need permission to put a storage container outside my house?",
        a: "On the road, yes. Manchester charges £265 for 28 days, needs £10 million of public liability cover and takes up to 20 working days, with no retrospective permission. On your own drive, no.",
      },
      {
        q: "How much is loading and unloading help?",
        a: "It is priced on time, with minimum bookings typically two to three hours. We quote before the day once we know the load and the floors.",
      },
    ],
    related: ["man-and-van-hire", "self-storage-removals", "rubbish-removal", "same-day-man-and-van"],
    serviceType: "Loading and unloading help",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
