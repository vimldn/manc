import type { Guide } from "./guides";
import {priceRows,priceExtras} from "./pricing";
export type EditorialGuide = Guide & {n:number;category:string;hub:string;service:string;image:string;width:number;height:number;alt:string;credit:string;photoSource:string;older:string[]};
const rate=(key:string)=>priceRows.find(r=>r.key===key)?.from ?? "Price on quote";
const minimum=priceExtras.find(e=>e.label==="Minimum booking")?.value ?? "ask when booking";
export const editorialGuides: EditorialGuide[] = [
  {
    "n": 1,
    "category": "apartments",
    "hub": "apartment-buildings",
    "service": "flat-apartment-removals",
    "slug": "moving-into-deansgate-square",
    "h1": "Moving Into Deansgate Square? Read This Before Booking a Removal Van",
    "title": "Moving Into Deansgate Square Manchester | Frank’s Guide",
    "metaDescription": "Moving to Deansgate Square? Frank explains how to check your tower, lift and loading arrangements, choose a van and avoid paying for unnecessary waiting.",
    "updated": "2026-12-03",
    "image": "/images/editorial/deansgate-square.webp",
    "width": 800,
    "height": 438,
    "alt": "The Deansgate Square residential towers in Manchester, photographed in June 2024",
    "credit": "Deansgate Square by Carroll Pierce (June 2024)",
    "photoSource": "https://www.geograph.org.uk/photo/7803711",
    "older": [
      "how-to-prepare-for-a-flat-move",
      "how-to-reserve-parking-for-a-move-in-manchester"
    ],
    "answer": "You’ve got the keys to Deansgate Square and a van full of furniture to organise. Before you book the van, I’d get three things from the building team: the correct loading entrance for your tower, the lift arrangements and the hours you’re allowed to move. A cheap hourly rate is no bargain if you spend the first hour waiting for access.",
    "sections": [
      {
        "h2": "Start with your tower, not just the postcode",
        "body": [
          "Deansgate Square sits around Owen Street in Manchester’s New Jackson neighbourhood. The architect, SimpsonHaugh, records completion in 2021 and 1,508 apartments across four towers. Renaker also describes a 24-hour concierge. If you’re moving into North, South, East or West Tower, tell us which one and give us your floor and exact address.",
          "That matters because the design team describes a separate West Tower lobby and a shared lobby for the other three towers. A residential entrance isn’t necessarily the place where a van can unload. I wouldn’t send a driver to a generic pin and hope for the best."
        ]
      },
      {
        "h2": "Ask concierge these questions before you choose a time",
        "body": [
          "I couldn’t verify a current public resident removals policy, so don’t assume there’s a particular notice period, dedicated goods lift or guaranteed space. Ask the concierge or managing agent for the instructions that apply to your tower and date."
        ],
        "bullets": [
          "Where should an independent removal van stop, and is a space bookable?",
          "Which lift can movers use? What are its door width, internal dimensions and weight limit?",
          "Is there a reservation, protection requirement, contractor sign-in or insurance document to arrange?",
          "What vehicle height or length limits apply if the loading point is covered?",
          "How much time is available, and what happens if your slot overruns?"
        ],
        "outro": [
          "Send us their reply rather than just saying there’s a lift. The architect confirms basement parking exists; that doesn’t establish that a removal van can enter it."
        ]
      },
      {
        "h2": "Choose the crew around the furniture and the lift",
        "body": [
          "If you’re bringing clothes, kitchen boxes and a few small pieces into a furnished flat, a small van may be plenty. Check the landlord’s inventory before buying another bed or dining table. For an unfurnished two-bedroom flat with a sofa and wardrobes, I’d usually discuss a larger van and two movers.",
          "Measure the longest item, the lift door and the turns in the corridor. A sofa can fit inside a lift yet still fail to turn through the landing. Ask us about dismantling if a piece needs it. We can plan the load in the order it needs to come off, with essentials last in and first out."
        ]
      },
      {
        "h2": "Parking outside the building is not a backup plan",
        "body": [
          "Manchester City Council allows necessary loading under some traffic orders, including on certain yellow lines, but not where loading is prohibited. Look at the signs and kerb markings at the actual stopping point. Don’t assume the rules permit a van to wait while you collect keys.",
          "If a public pay-and-display bay suspension or yellow-line dispensation is appropriate, the council publishes a £30 daily charge per bay or vehicle and asks for at least five working days’ notice. It doesn’t override private building access arrangements. Our [parking guide](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) explains the options."
        ]
      },
      {
        "h2": "What I’d budget for the move",
        "body": [
          `Our current published guide rates are ${rate("one-small")} for one mover with a small van, ${rate("one-large")} for one with a large van and ${rate("two-large")} for two movers with a large van. Minimum booking: ${minimum}. Get a quote based on the actual job.`,
          "As an illustration, two hours at a £50 hourly starting rate is £100; three hours is £150. Neither figure promises that your flat can be moved in that time. The lift, carry distance, traffic and any waiting can change the quote. If all you have is a suitcase and a few manageable boxes, a car or a few trips may be cheaper than booking us."
        ]
      },
      {
        "h2": "On the day",
        "body": [
          "Confirm that the keys and lift arrangements are in place before loading the first box. Keep your keys, phone, medication and important documents with you. Label boxes by destination room so the team doesn’t need to stop and ask where each one goes.",
          "We’re an independent local moving team, not appointed by the building. If you’d like a quote, give us the tower, floor, both postcodes, item list and confirmed loading instructions. We’ll work out the right van and crew."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do I need to book a lift at Deansgate Square?",
        "a": "Ask your tower’s building team. We couldn’t verify a public current booking policy, so get the applicable arrangements in writing before fixing your moving time."
      },
      {
        "q": "Can a Luton van use the basement?",
        "a": "Don’t assume it can. Confirm the authorised loading point, height and length limits with management before booking."
      },
      {
        "q": "Can you move me out as well as in?",
        "a": "Yes, subject to access and availability. Tell us which tower, where you’re going and the items to be moved."
      }
    ],
    "related": [
      {
        "label": "Apartment building moving guides",
        "href": "/apartment-buildings/"
      },
      {
        "label": "Our flat removals service",
        "href": "/services/flat-apartment-removals/"
      },
      {
        "label": "Manchester city centre coverage",
        "href": "/locations/manchester-city-centre/"
      },
      {
        "label": "Preparing for a flat move",
        "href": "/moving-guides/how-to-prepare-for-a-flat-move/"
      }
    ],
    "sources": [
      {
        "label": "Renaker: Deansgate Square",
        "href": "https://renaker.com/developments/deansgate-square/"
      },
      {
        "label": "SimpsonHaugh: completed development",
        "href": "https://www.simpsonhaugh.com/index.php/projects/deansgate-square"
      },
      {
        "label": "Lister+Lister: lobby design",
        "href": "https://www.listerandlister.com/work/deansgate-square-manchester"
      },
      {
        "label": "Manchester City Council: loading and unloading",
        "href": "https://www.manchester.gov.uk/parking/tickets-and-fines/parking-restrictions/loading-and-unloading"
      },
      {
        "label": "Manchester City Council: parking permissions",
        "href": "https://www.manchester.gov.uk/parking/tickets-and-fines/parking-restrictions/suspending-parking-bays-and-getting-permission-to-park-on-yellow-lines"
      }
    ]
  },
  {
    "n": 36,
    "category": "furniture",
    "hub": "furniture-collections",
    "service": "furniture-delivery",
    "slug": "ikea-ashton-under-lyne-sofa-collection",
    "h1": "Bought a Sofa at IKEA Ashton-under-Lyne? Here's How to Get It Home",
    "title": "IKEA Ashton-under-Lyne Sofa Collection | Frank’s Guide",
    "metaDescription": "Compare IKEA delivery, collecting a sofa yourself and hiring a local van. Frank explains Ashton-under-Lyne Click & Collect, package sizes, costs and access.",
    "updated": "2026-12-03",
    "image": "/images/editorial/ikea-ashton-under-lyne.webp",
    "width": 500,
    "height": 356,
    "alt": "The blue IKEA Manchester store in Ashton-under-Lyne, photographed in 2009",
    "credit": "Ikea Manchester by Gerald England (April 2009; historic photograph)",
    "photoSource": "https://www.geograph.org.uk/photo/1279125",
    "older": [
      "will-my-sofa-fit"
    ],
    "answer": "You’ve found the sofa you want at IKEA and discovered it won’t go in the car. Before you spend money on a van, check the boxed sizes and IKEA’s own delivery quote. If the store can deliver to your room at a good price and a time that works, I’d take it. If you need to collect a ready order, combine pickups or arrange a particular carry, we can help.",
    "sections": [
      {
        "h2": "Make sure you’ve got the right IKEA",
        "body": [
          "IKEA Manchester is at 110 Wellington Road, Ashton-under-Lyne, OL6 7TE. The store lists Click & Collect separately from shopping hours, and its help page directs customers through the main entrance for collection. Follow the instructions in your actual order email; don’t assume a van can use the same parking or height clearance as a car.",
          "Check your selected store, stock and collection slot before hiring transport. If you bought in-store rather than placing a collection order, ask staff where your paid items can be collected and how long they can hold them."
        ]
      },
      {
        "h2": "Can a man and van collect your order for you?",
        "body": [
          "IKEA’s UK collection guidance allows someone else to collect on your behalf with the order confirmation or invoice and their own photo ID. Arrange that with the mover in advance and pass the necessary details securely. IKEA asks customers to wait until the order is ready and collect within the selected window.",
          "I’d also confirm how many packages there are and who will load them. IKEA says loading assistance is subject to availability, so don’t rely on a member of staff being free to lift the heavy bits."
        ]
      },
      {
        "h2": "A sofa’s finished size isn’t its transport size",
        "body": [
          "On the product page, look at the package details. A modular sofa can arrive in several cartons; one long frame may still be awkward, even if the assembled sofa appears compact.",
          "Send the mover the product link, quantity, longest package dimensions and weight, then measure the destination door, stair turn and lift. If you’ve picked a corner sofa, tell us which sections are separate. Our [sofa fit guide](/moving-guides/will-my-sofa-fit/) can help before you pay."
        ]
      },
      {
        "h2": "Compare three ways of getting it home",
        "body": [
          "IKEA’s published UK delivery table varies by weight and package type. For example, a heavy or fragile order up to 150 kg can qualify for standard delivery at £25, while an individual box over 25 kg is listed at £40. Checkout controls the actual available price, dates and delivery option, and those figures are not guarantees for your sofa.",
          `Self-collection may cost nothing beyond fuel if the packages genuinely fit in your car and you have safe lifting help. A hired van adds hire, fuel and your own lifting; compare the total rather than the headline hire price. Our single-item service is ${rate("single-item")}; hourly guide rates start at ${rate("one-small")}, with minimum booking ${minimum}.`,
          "A man and van makes particular sense if you’re collecting from two places, have an awkward carry or need to organise transport around a confirmed slot. If IKEA’s delivery is cheaper and meets your needs, there’s no reason to pay us instead."
        ]
      },
      {
        "h2": "Getting it into a flat or a narrow terrace",
        "body": [
          "At a Manchester city centre apartment, ask the building team about delivery access, lift measurements and whether you need a slot. At a terrace, measure the hallway and the turn at the bottom of the stairs. Send us a photo of the tightest point.",
          "We can discuss assembly separately if needed. Don’t open the packaging in the car park just to make it fit unless there is a safe, agreed plan to protect the individual parts."
        ]
      },
      {
        "h2": "What to send us for a quote",
        "body": [
          "Give us IKEA Ashton-under-Lyne, the confirmed collection time, your delivery postcode, product details, number of packages and stairs or lift information. Tell us if you need two pairs of hands or another collection on the way.",
          "We’re independent of IKEA. We’ll quote the transport and agreed lifting, not sell you the sofa. If you need to compare options first, that’s absolutely fine."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can you pick up Click & Collect without me?",
        "a": "IKEA allows third-party collection with the appropriate order confirmation or invoice and the collector’s own photo ID. Confirm the arrangement with us and follow the store’s instructions."
      },
      {
        "q": "Will IKEA load the sofa into the van?",
        "a": "Help is not guaranteed. Arrange enough lifting help before the collection."
      },
      {
        "q": "Is a van always cheaper than IKEA delivery?",
        "a": "No. Compare the live IKEA checkout price, delivery timing and service level with a quote for the actual collection."
      }
    ],
    "related": [
      {
        "label": "Furniture collection guides",
        "href": "/furniture-collections/"
      },
      {
        "label": "Furniture and single-item delivery",
        "href": "/services/furniture-delivery/"
      },
      {
        "label": "Will my sofa fit?",
        "href": "/moving-guides/will-my-sofa-fit/"
      },
      {
        "label": "Van size guide",
        "href": "/our-vans/"
      }
    ],
    "sources": [
      {
        "label": "IKEA Manchester store",
        "href": "https://www.ikea.com/gb/en/stores/manchester/"
      },
      {
        "label": "IKEA: Ashton collection entrance",
        "href": "https://www.ikea.com/gb/en/customer-service/knowledge/articles/e5eeg8fe-8804-46fc-gf83-7f20g591e899.html"
      },
      {
        "label": "IKEA: third-party collection and delivery options",
        "href": "https://www.ikea.com/gb/en/customer-service/knowledge/articles/84667ffe-1557-4108-b40d-71bf0b8cce47.html"
      },
      {
        "label": "IKEA: delivery prices and package rules",
        "href": "https://www.ikea.com/gb/en/customer-service/services/delivery/"
      }
    ]
  },
  {
    "n": 73,
    "category": "parking-access",
    "hub": "moving-services",
    "service": "house-removals",
    "slug": "moving-house-manchester-united-home-game",
    "h1": "Moving House During a Manchester United Home Game",
    "title": "Moving House During a Manchester United Home Game | Frank’s",
    "metaDescription": "Frank explains how Old Trafford matchday traffic, road closures and loading affect a house move, and how to plan your van and avoid extra waiting.",
    "updated": "2026-12-03",
    "image": "/images/editorial/old-trafford-matchday.webp",
    "width": 640,
    "height": 427,
    "alt": "Sir Matt Busby Way beside Old Trafford’s East Stand, photographed in August 2021",
    "credit": "Sir Matt Busby Way, Old Trafford East Stand by David Dixon (August 2021)",
    "photoSource": "https://www.geograph.org.uk/photo/6953832",
    "older": [
      "how-to-reserve-parking-for-a-move-in-manchester",
      "how-long-does-moving-house-take"
    ],
    "answer": "Your completion date is fixed, you’ve booked time off, and United are at home. If either end of your move is around Old Trafford, I’d check the match before booking a van. It isn’t just the traffic on the way in. The roads you need to leave by may be closed after the final whistle.",
    "sections": [
      {
        "h2": "The roads I’d check first",
        "body": [
          "Transport for Greater Manchester’s Old Trafford travel advice says congestion starts building roughly two hours before a match. It identifies post-match closures on Wharfside Way, Sir Matt Busby Way and Warwick Road, and warns of delays of up to 50 minutes around the ground.",
          "Those are published general event arrangements, not a guarantee of the restrictions outside your particular house. Check the live Bee Network travel page for the fixture and any changed closures, plus street signs and instructions from the council or stewards."
        ]
      },
      {
        "h2": "A little extra journey time can become real money",
        "body": [
          "TfGM’s advice, based on previous games, suggests allowing an extra 20 minutes from the west, 15 minutes from the east along the Mancunian Way and 30 minutes from the south via M60 junction 7 and Chester Road. Those are indicative road delays, not estimates for your entire move.",
          `Our rates for two movers with a large van start ${rate("two-large")}; for a Luton they start ${rate("two-luton")}. Minimum booking: ${minimum}.`,
          "For example, if an hourly booking at the starting rate of £50 runs one hour longer because of access or traffic, that’s another £50 at that rate. It’s an illustration, not a matchday surcharge or a promise of your final bill. Ask how waiting is charged before you commit."
        ]
      },
      {
        "h2": "Pick a time that works at both ends",
        "body": [
          "If you can choose your move date, a day without a major event is often the simplest option. If you can’t, check the kick-off time and aim to finish loading and clear the affected area before the build-up, allowing enough time for your actual load. Don’t book a tight window that depends on streets reopening at a particular minute.",
          "For an evening game, a morning move may be easier to organise. For an afternoon game, an early start might work for a small move, but a whole house may take longer than you think. If you’re waiting for completion keys, tell us the expected release time and whether either address has a deadline."
        ]
      },
      {
        "h2": "Sort the parking with the right authority",
        "body": [
          "The football stadium is in Trafford, and a move may cross into Manchester or Salford. Parking permissions are not interchangeable between councils. Ask the relevant council about your street’s restrictions, whether a suspension or other permission is possible and what notice is required. Do not treat a resident permit or stadium parking pass as permission for a removal van.",
          "Manchester United’s own travel page distinguishes official matchday car parks from ordinary access. That’s useful context, not a removal-van parking arrangement. Follow actual signs and instructions; never move barriers, cones or reserved signs yourself."
        ]
      },
      {
        "h2": "Plan for a long carry, not a clever shortcut",
        "body": [
          "If legal stopping is further from the door, the crew needs to know before setting a price. Send a photo of the entrance and an estimate of the carry. Two movers may be more practical for a heavy load, but don’t pay for a bigger van than the street or driveway can accommodate.",
          "Keep essential boxes separate in case you arrive late. If you only need to move a few small things, a different day or a car trip outside the busy period may save you a booking altogether."
        ]
      },
      {
        "h2": "What I need to know before we book",
        "body": [
          "Both postcodes, the moving date, the anticipated time you get the keys, your item list and confirmed legal loading arrangements. Tell us if either address is near the football ground, the cricket ground or another event route.",
          "We cover [Old Trafford](/locations/old-trafford/) and Greater Manchester. If you can’t change the day, give us the details and we’ll discuss a realistic plan rather than promise we can beat matchday traffic."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can I move house on a United matchday?",
        "a": "Potentially, subject to the route, legal access and availability. Check the fixture and local restrictions first; tell us about any fixed key handover."
      },
      {
        "q": "How long are roads closed after a match?",
        "a": "TfGM warns of delays of up to 50 minutes around Old Trafford. Actual closure and reopening times vary, so check live advice and follow stewards."
      },
      {
        "q": "Will I pay a matchday surcharge?",
        "a": "We quote the actual move, including its expected access and duration. Ask about waiting charges and any extra costs before booking."
      }
    ],
    "related": [
      {
        "label": "Different kinds of moves",
        "href": "/moving-services/"
      },
      {
        "label": "House removals",
        "href": "/services/house-removals/"
      },
      {
        "label": "Old Trafford moving coverage",
        "href": "/locations/old-trafford/"
      },
      {
        "label": "How long does moving house take?",
        "href": "/moving-guides/how-long-does-moving-house-take/"
      }
    ],
    "sources": [
      {
        "label": "TfGM: getting to Old Trafford and closures",
        "href": "https://tfgm.com/getting-to-old-trafford"
      },
      {
        "label": "TfGM: matchday bus diversions",
        "href": "https://tfgm.com/getting-to-old-trafford/matchday-bus-diversions"
      },
      {
        "label": "Manchester United: getting here",
        "href": "https://www.manutd.com/en/club/visit-old-trafford/getting-here"
      }
    ]
  }
];
export const getEditorialGuide=(slug:string)=>editorialGuides.find(g=>g.slug===slug);
