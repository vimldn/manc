import type { StudentPage } from "./studentRemovals";
import { priceRows } from "./pricing";

// -------------------------------------------------------------
// ROUTE PAGES. One page per city pair, covering both directions. They target
// "man and van manchester to [city]" and must not restate the generic
// long distance head term owned by /services/long-distance-removals/.
//
// Every fact is checked at source on the date in `reviewed`. Tolls, parking
// rules and works change, so re-check them before editing a page.
// -------------------------------------------------------------

/** Figures come from pricing.ts so page copy never drifts from the rate card. */
const rate = (key: string) =>
  (priceRows.find((r) => r.key === key)?.from ?? "price on quote").replace(/^From /, "");

// Same shape as the student pages, so the layout is shared; `halls` is unused.
export type RoutePage = StudentPage;

export const routePages: RoutePage[] = [
  {
    slug: "manchester-to-liverpool",
    navLabel: "Manchester to Liverpool",
    name: "Manchester to Liverpool",
    h1: "Manchester to Liverpool Removals",
    title: "Man and Van Manchester to Liverpool | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Liverpool and back: the M62 or the East Lancashire Road, when the Mersey tolls apply, Liverpool's bay suspensions and match day zones, and what it costs. Get a quote.",
    cardBlurb: "Thirty-one miles west, and a Liverpool end with no free city centre parking.",
    intro: [
      "Manchester to Liverpool is a short run, 31 miles by rail, and a van covers it by the M62 or the East Lancashire Road in either direction.",
      "The price works the same way both ways. What shapes the day is the Liverpool end: no free parking in the city centre between 7am and 11pm, permit-only streets around Anfield and Goodison, and a bay suspension that the council can take up to ten working days to approve.",
    ],
    keyFacts: [
      { label: "Rail distance", value: "31 miles, Piccadilly to Lime Street" },
      { label: "Liverpool bay suspension", value: "£30 per 5m bay per day, plus a £50 fee" },
      { label: "Liverpool city centre", value: "No free parking 7am to 11pm" },
      { label: "Clean air zone", value: "None in Liverpool" },
      { label: "Fastest train", value: "47 minutes, Piccadilly to Lime Street" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M62 or the East Lancashire Road",
        body:
          "Two roads do the work: the M62, and the A580 East Lancashire Road, which runs from Salford to the north of Liverpool. Neither crosses a toll. The tolled crossings in this corner of the North West are the Mersey Gateway and Silver Jubilee bridges at Runcorn and Widnes, and the Mersey tunnels to the Wirral, and a move only meets them if it is going to or coming from that side of the river.",
        outro:
          "If a route does use one, the toll is in the quote rather than added afterwards. The choice of road depends on where the two addresses are and the time of day, and we pick it on the morning rather than in advance.",
      },
      {
        h2: "Parking at the Liverpool End",
        body:
          "Liverpool City Council says there is no free parking within the city centre between 7am and 11pm, and waiting restrictions apply wherever there is not a marked bay. Around the Everton and Liverpool football grounds, the football match residents' parking zones are for resident permit holders only.",
        outro:
          "For a longer job, the council will suspend parking bays to complete a removal. Each five metre bay costs £30 a day, plus a one-off £50 administration fee; the council emails its decision within ten working days, takes payment by bank transfer and does not authorise the suspension until it is paid. The process is on the council's [bay suspension page](https://liverpool.gov.uk/parking-roads-and-travel/parking-permits/apply-to-suspend-parking-bays/).",
      },
      {
        h2: "No Clean Air Zone in Liverpool",
        body:
          "Liverpool does not charge vans to drive in. GOV.UK's list of charging clean air zones in England covers Bath, Birmingham, Bradford, Bristol, Portsmouth, Sheffield and Tyneside, and Liverpool's own cabinet moved away from a charging model in favour of other measures. GOV.UK keeps the list on its [clean air zones page](https://www.gov.uk/clean-air-zones).",
        outro:
          "So unlike a move to [Birmingham](/routes/manchester-to-birmingham/) or [Bristol](/routes/manchester-to-bristol/), there is no daily charge to plan around at the Liverpool end.",
      },
      {
        h2: "Moving Light by Train",
        body:
          "For a student with bags and a laptop, the train is quick. TransPennine Express runs from Manchester Piccadilly to Liverpool Lime Street in as little as 47 minutes, with trains from 5.03am to 11.45pm. It allows up to three items of luggage, including one small enough to hold on your lap and two others up to 30 x 70 x 90cm.",
        outro:
          "Anything bigger is a van job. A bed frame, a desk or a sofa will not go on a train, and a room with furniture in it is usually one [student man and van](/services/student-moves/) load either way.",
      },
      {
        h2: "Buses Coming Under Public Control",
        body:
          "If you are moving to Liverpool without a car, the bus network is changing. The Liverpool City Region is bringing its buses under public control in stages: the Wirral network switched over on 25 October 2026, and Liverpool, Knowsley and Sefton follow by the end of 2027.",
        outro:
          "It changes nothing about the move itself, but it is worth checking the routes near the new address before you sign a tenancy.",
      },
      {
        h2: "What a Manchester to Liverpool Move Costs",
        body:
          "A move to or from Liverpool is priced as a [long distance move](/services/long-distance-removals/): a fixed price on the route, the load and the mileage, agreed before the day. A room or a studio flat is usually one van load, and a full house is priced on what is in it.",
        outro: "Every band we quote from is [published on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "If the Liverpool street is in the city centre or a match day zone, say so.",
      "Decide whether to suspend a bay in Liverpool; allow at least ten working days.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "How far is Manchester from Liverpool?",
        a: "TransPennine Express gives 31 miles by rail between Manchester Piccadilly and Liverpool Lime Street. By road the distance depends on the two addresses and the route.",
      },
      {
        q: "Are there tolls between Manchester and Liverpool?",
        a: "Not on the M62 or the East Lancashire Road. The tolled crossings are the Mersey Gateway and Silver Jubilee bridges and the Mersey tunnels, which only come into a move going across the river.",
      },
      {
        q: "Does Liverpool have a clean air zone?",
        a: "No charging zone. GOV.UK lists Bath, Birmingham, Bradford, Bristol, Portsmouth, Sheffield and Tyneside, and Liverpool moved away from a charging model.",
      },
      {
        q: "How do I suspend a parking bay in Liverpool for a move?",
        a: "Apply to Liverpool City Council. Each five metre bay costs £30 a day plus a one-off £50 fee, the council decides within ten working days, and the suspension is only authorised once paid.",
      },
      {
        q: "Can I park on match days near Anfield or Goodison?",
        a: "Not in the football match residents' parking zones, which are for resident permit holders only. Plan a move in those streets around the fixtures.",
      },
      {
        q: "How long is the train from Manchester to Liverpool?",
        a: "TransPennine Express runs from Piccadilly to Lime Street in as little as 47 minutes and allows up to three items of luggage.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Flat and apartment removals", path: "/services/flat-apartment-removals/" },
      { label: "Student man and van in Manchester", path: "/services/student-moves/" },
      { label: "Moving home from university", path: "/student-removals/moving-home/" },
      { label: "Reserving parking for a move", path: "/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "October 2026",
  },
  {
    slug: "manchester-to-leeds",
    navLabel: "Manchester to Leeds",
    name: "Manchester to Leeds",
    h1: "Manchester to Leeds Removals",
    title: "Man and Van Manchester to Leeds | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Leeds and back: the M62 over the Pennines and the Scammonden night closures, Leeds loading limits and bay suspensions, Bradford's clean air zone, and the cost. Get a quote.",
    cardBlurb: "Over the Pennines on the M62, with Leeds loading rules waiting at the far end.",
    intro: [
      "Manchester to Leeds is the move over the Pennines. TransPennine Express puts it at 36 miles from Manchester Victoria, and a van takes the M62 across the moors in either direction.",
      "The price works the same both ways. What shapes the day is the motorway and the Leeds end: night closures at Scammonden Bridge until early November, a 20 minute limit on loading from a yellow line, and a city centre Loop where the council grants no parking dispensations at all.",
    ],
    keyFacts: [
      { label: "Rail distance", value: "36 miles, Victoria to Leeds" },
      { label: "Fastest train", value: "47 minutes from Victoria" },
      { label: "M62 junctions 22 to 24", value: "Night closures, works due to end January 2027" },
      { label: "Loading in Leeds", value: "Up to 20 minutes on a yellow line or in a bay" },
      { label: "Clean air zone", value: "None in Leeds; Bradford charges vans £9 a day" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M62 Over the Pennines",
        body:
          "The M62 is the direct road, climbing over the moors between Rochdale and Huddersfield with no tolls on the way. This autumn it has a pinch point. National Highways is replacing the parapets on Scammonden Bridge over the M62, which means overnight closures of the motorway between junctions 22 and 24.",
        outro:
          "The closures run from 9pm to 6am: eastbound only from 26 to 30 October, then both directions from 2 to 6 November, with the whole job due to finish in January 2027. A daytime move never meets them, but a van that sets off before 6am to beat the traffic could, and the signed diversion follows the A672, A58, A646 and A629. National Highways posts the latest dates on its [Scammonden Bridge page](https://nationalhighways.co.uk/our-roads/yorkshire-and-north-east/m62-scammonden-bridge-parapet-replacement/), and we check it the day before.",
      },
      {
        h2: "Parking and Loading at the Leeds End",
        body:
          "Leeds City Council allows a vehicle up to 20 minutes to load or unload in a permitted parking bay or on yellow lines, and only for as long as the job needs. Its wardens watch for five minutes before deciding nothing is happening, and the council's own policy accepts that carrying things to an upper floor can leave a van unattended for a while.",
        outro:
          "A full flat or house takes longer than 20 minutes, so a long job needs the bays suspended. Leeds charges suspensions per bay per day, charges nothing for a Sunday though its permission is still needed, and says removal vans do not need a separate dispensation. On the Loop, the ring around the city centre, it grants no dispensations at all. The detail is in the council's [parking policies and exemptions](https://www.leeds.gov.uk/parking-roads-and-travel/parking/parking-tickets-and-bus-lane-fines/penalty-charge-notices-parking-policies-and-exemptions).",
      },
      {
        h2: "No Clean Air Zone in Leeds, One in Bradford",
        body:
          "Leeds planned a charging clean air zone and then dropped it. In October 2020 the council said the zone was no longer required, because businesses had moved to cleaner vehicles faster than expected, and Leeds is not among the charging zones listed by GOV.UK.",
        outro:
          "[Bradford](/routes/manchester-to-bradford/), next door, does charge. Its zone covers more than nine square miles; cars go free, but a van below Euro 6 diesel or Euro 4 petrol pays £9 a day. It only matters if one of the two addresses is inside Bradford's zone, and if it is, we say so when we quote.",
      },
      {
        h2: "Moving Light by Train",
        body:
          "TransPennine Express runs from Manchester Victoria to Leeds in as little as 47 minutes, with trains from 04:21 until after midnight, and allows three items of luggage: one small enough for your lap and two others up to 30 x 70 x 90cm. The line is in the middle of the Transpennine Route Upgrade, and Network Rail plans a further 38-day closure of Huddersfield station from after the last train on Christmas Eve 2026, with trains running on diversionary routes wherever they can.",
        outro:
          "So a student going home or starting a new term over Christmas should not count on the train. Bags, a desk chair and a monitor make one [student man and van](/services/student-moves/) run, and the van is not held up by a closed station.",
      },
      {
        h2: "Austhorpe Lane Closed in East Leeds",
        body:
          "The rail upgrade closes roads too. In Cross Gates, the Austhorpe Lane bridges are shut to all vehicles and pedestrians from 7 April 2026 to 15 January 2027 while they are rebuilt high enough for the overhead wires of the electrified line between Manchester, Leeds and York.",
        outro:
          "The rest of Austhorpe Lane stays open, and traffic is signed round by Austhorpe Road, Station Road, Ring Road Halton and Whitkirk Lane. If you are moving to or from Cross Gates or Whitkirk, tell us the street and we plan the approach around it.",
      },
      {
        h2: "What a Manchester to Leeds Move Costs",
        body:
          "Leeds is priced as a [long distance move](/services/long-distance-removals/) rather than by the hour: one fixed figure for the route, the load and the mileage, agreed before the day. A Sunday move can also save the bay suspension charge in Leeds, since the council does not charge for Sunday suspensions.",
        outro: "The starting bands for every service sit [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Tell us if the Leeds street is on or inside the Loop, or has only yellow lines outside.",
      "For a long load in Leeds, ask the council's parking services to suspend the bays; a Sunday suspension is free.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "How far is Leeds from Manchester?",
        a: "TransPennine Express gives 36 miles from Manchester Victoria to Leeds by rail. By road it depends on the two addresses, and most runs use the M62.",
      },
      {
        q: "Is the M62 closed at Scammonden?",
        a: "Only overnight. National Highways is closing the M62 between junctions 22 and 24 from 9pm to 6am on set nights until 6 November 2026 while it replaces the Scammonden Bridge parapets, and expects to finish the work in January 2027.",
      },
      {
        q: "Does Leeds have a clean air zone?",
        a: "No. Leeds dropped its planned charging zone in 2020. Bradford does have one, which charges a non-compliant van £9 a day and does not charge cars.",
      },
      {
        q: "Does a removal van need a parking dispensation in Leeds?",
        a: "No. Leeds City Council says removal vans do not require one. For a load longer than the 20 minute loading limit, the bays are suspended instead, charged per bay per day and free on a Sunday.",
      },
      {
        q: "How long can a van load on a yellow line in Leeds?",
        a: "Up to 20 minutes, and only for as long as the loading actually takes. Wardens watch for five minutes before treating a vehicle as parked rather than loading.",
      },
      {
        q: "Will trains run between Manchester and Leeds over Christmas 2026?",
        a: "Expect disruption. Network Rail plans a 38-day closure of Huddersfield station from after the last train on Christmas Eve, with trains on diversionary routes wherever possible.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Liverpool removals", path: "/routes/manchester-to-liverpool/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Student man and van in Manchester", path: "/services/student-moves/" },
      { label: "Moving home from university", path: "/student-removals/moving-home/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "October 2026",
  },
  {
    slug: "manchester-to-birmingham",
    navLabel: "Manchester to Birmingham",
    name: "Manchester to Birmingham",
    h1: "Manchester to Birmingham Removals",
    title: "Man and Van Manchester to Birmingham | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Birmingham and back: the M6 and its night closures, Birmingham's £8 clean air zone, bay suspension fees, the bin strike and bulky waste, and the cost. Get a quote.",
    cardBlurb: "Down the M6 to a clean air zone, a bin strike and £18.90 parking bays.",
    intro: [
      "Manchester to Birmingham is a run down the M6 in either direction, and a one-day job for a van even with loading and unloading at both ends.",
      "The price works the same both ways. The Birmingham end is where the planning goes: a clean air zone inside the Middleway that charges a van below the standard £8 a day, bay suspensions at £18.90 a bay plus set-up charges, and a bin strike that has paused the council's bulky waste collections.",
    ],
    keyFacts: [
      { label: "Clean air zone", value: "Inside the A4540 Middleway, £8 a day for a non-compliant van" },
      { label: "Bay suspension", value: "£18.90 per bay per day, plus £87.60 set-up and £18.90 admin" },
      { label: "Notice for a suspension", value: "At least 48 hours" },
      { label: "Parking dispensation", value: "£23.90 per vehicle per day" },
      { label: "Council bulky waste", value: "New requests paused during the strike" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M6 and Its Night Closures",
        body:
          "The M6 does the work, joined at junction 19 near Knutsford or junction 20 at Lymm depending on the Manchester address. Two National Highways schemes sit on it this autumn: resurfacing from junction 16 at Crewe to junction 19 at Knutsford, running from 14 October 2026 to summer 2027 with overnight lane and slip road closures, and resurfacing between junctions 7 and 10 on the edge of Birmingham until 13 November, with the motorway shut overnight in one direction at a time.",
        outro:
          "Both work at night, between 9pm and 6am on most dates, so a daytime move does not meet them; an early start or a late run home can. Whether the run takes the M6 Toll instead is decided on the morning by the traffic, and if it does, the toll is part of the fixed price.",
      },
      {
        h2: "Birmingham's Clean Air Zone",
        body:
          "Birmingham charges inside the A4540 Middleway, though not on the Middleway itself, 24 hours a day and every day of the year. A car, taxi or van that does not meet the standard pays £8 for each day it enters, counted midnight to midnight; for vans the standard is Euro 6 for diesel and Euro 4 for petrol. The charge can be paid up to six days before, on the day or up to six days after, and an unpaid charge brings a £120 penalty.",
        outro:
          "Most of the city's suburbs are outside it. The case to check is a flat in the city centre, and the zone's own [postcode checker on Brum Breathes](https://www.brumbreathes.co.uk/info/25/welcome-2/45/charges-operation-1) gives the answer. If either address is inside, we say so when we quote.",
      },
      {
        h2: "Parking at the Birmingham End",
        body:
          "Birmingham City Council suspends bays for £18.90 per bay per day for up to three bays, every day including Sundays and bank holidays, plus £87.60 to set the suspension up on site and an £18.90 administration charge. Everything is paid before the suspension starts, and the council needs at least 48 hours' notice. Inside the city centre controlled parking zones the request goes to a different team.",
        outro:
          "On those charges, one bay for one day works out at £125.40. Where a suspension is not possible, the council can grant a dispensation to park in a set place for £23.90 per vehicle per day, again with 48 hours' notice, but only with a clear reason and no suitable parking nearby. Both are set out on the council's [suspensions and dispensations page](https://www.birmingham.gov.uk/info/20109/parking/516/apply_for_parking_suspensions_or_dispensations).",
      },
      {
        h2: "The Bin Strike and What Is Not Coming",
        body:
          "Birmingham's bin strike has run for 21 months, and on 6 October 2026 the council's leader said a resolution was very close. Until it is settled, the council has paused new requests for bulky waste collections, though collections booked before the pause still go ahead. Its tips are open, but a resident arriving in a van has to book a slot and bring proof of a Birmingham address, and the mobile waste centres take nothing from vans.",
        outro:
          "So whichever way you are moving, do not count on the council to take away what is not coming. Sort it before the van is loaded, and if something has to go, our [rubbish removal](/services/rubbish-removal/) can take it on the same visit.",
      },
      {
        h2: "What a Manchester to Birmingham Move Costs",
        body:
          "Birmingham is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. Any Birmingham suspension or dispensation is paid to the council, not to us, and unlike some cities Birmingham charges for Sundays too, so it belongs in the budget whichever day you pick.",
        outro: "The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Check whether the Birmingham address is inside the Middleway clean air zone.",
      "For a long load, ask Birmingham City Council to suspend the bays at least 48 hours ahead.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "Does a removal van pay Birmingham's clean air zone charge?",
        a: "Only if it does not meet the standard and drives inside the A4540 Middleway. A non-compliant van pays £8 a day; Euro 6 diesels and Euro 4 petrols are not charged.",
      },
      {
        q: "How long do I have to pay the Birmingham clean air zone charge?",
        a: "Thirteen days in all: up to six days before the journey, on the day, or up to six days after. An unpaid charge brings a £120 penalty.",
      },
      {
        q: "How much is a parking bay suspension in Birmingham?",
        a: "£18.90 per bay per day for up to three bays, including Sundays and bank holidays, plus £87.60 for set-up and £18.90 for administration. One bay for one day comes to £125.40.",
      },
      {
        q: "How much notice does Birmingham need for a suspension?",
        a: "At least 48 hours, and the charges must be paid before the suspension starts. A dispensation also needs 48 hours and costs £23.90 per vehicle per day.",
      },
      {
        q: "Can I book a bulky waste collection in Birmingham?",
        a: "Not while the bin strike lasts. The council has paused new bulky waste requests, though collections booked before the pause still go ahead.",
      },
      {
        q: "Is the M6 closed at night between Manchester and Birmingham?",
        a: "In places. There are overnight closures between junctions 7 and 10 until 13 November 2026, and overnight lane and slip road closures between junctions 16 and 19 until summer 2027. Daytime traffic is not affected.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Leeds removals", path: "/routes/manchester-to-leeds/" },
      { label: "Manchester to Liverpool removals", path: "/routes/manchester-to-liverpool/" },
      { label: "Rubbish removal", path: "/services/rubbish-removal/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "October 2026",
  },
  {
    slug: "manchester-to-sheffield",
    navLabel: "Manchester to Sheffield",
    name: "Manchester to Sheffield",
    h1: "Manchester to Sheffield Removals",
    title: "Man and Van Manchester to Sheffield | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Sheffield and back: Woodhead, the Snake Pass or the motorway, the A57 works at Mottram, Sheffield's £10 clean air zone charge for vans, bay suspensions and the cost. Get a quote.",
    cardBlurb: "Over the Peak District to a clean air zone that charges vans and not cars.",
    intro: [
      "Manchester to Sheffield is a short run on the map and often a slow one, because both direct roads cross the Peak District.",
      "The price works the same in both directions. What needs planning is the road on the day, the works at Mottram on the way out of Greater Manchester, and a Sheffield clean air zone that charges vans while leaving private cars alone.",
    ],
    keyFacts: [
      { label: "Clean air zone", value: "Inner ring road and city centre, £10 a day for a non-compliant van" },
      { label: "Private cars", value: "Not charged by the Sheffield zone" },
      { label: "Bay suspension", value: "£31.60 admin, then £18.95 per 5m a day in the city centre, £6.45 elsewhere" },
      { label: "Notice for a suspension", value: "At least 14 days, paid 9 days ahead" },
      { label: "M67 junctions 3 to 4", value: "Closed overnight on weekdays until the end of December 2026" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "Woodhead, the Snake Pass or the Motorway",
        body:
          "There are two direct roads and one long way round. The A628 over the Woodhead Pass and the A57 over the Snake Pass both cross open moorland, and both close for weather and for repairs to hillsides that move. Derbyshire County Council shut the Snake Pass between Glossop and Ladybower Reservoir from 15 June to 3 July 2026 to start drilling at the Doctor's Gate landslip, and says three more landslip sites need investigating before a permanent repair can be designed.",
        outro:
          "The long way round is the M62 east, the same road as a [move to Leeds](/routes/manchester-to-leeds/), then the M1 south into Sheffield: more miles, but mostly motorway. Which road the van takes is decided on the morning by the weather and the traffic, and it does not change the fixed price.",
      },
      {
        h2: "The A57 Works at Mottram",
        body:
          "Both Pennine roads leave Greater Manchester through Mottram in Longdendale, where National Highways is building the A57 Link Roads: a dual carriageway from junction 4 of the M67 to Mottram Moor, and a single carriageway on to Woolley Bridge, to take through traffic out of the village. Work started in December 2024, and National Highways gives the finish only as its 2026 to 2031 road period.",
        outro:
          "Its update of 7 October 2026 has the M67 closed overnight between junctions 3 and 4 in both directions, 8pm to 6am from Monday to Friday, until the end of December, and Old Road closed from 8pm on Friday 6 November to 6am on Monday 9 November. A daytime move does not meet the overnight closures, and the [National Highways scheme page](https://nationalhighways.co.uk/our-roads/north-west/a57-link-roads) carries the current list.",
      },
      {
        h2: "Sheffield's Clean Air Zone",
        body:
          "Sheffield charges vehicles that drive within or enter its inner ring road and city centre. The zone is aimed at commercial traffic: a non-compliant van, taxi or other light goods vehicle pays £10 a day, and private cars do not pay at all, apart from some SUVs and four-by-fours. The charge can be paid up to six days before, on the day, or up to six days after.",
        outro:
          "Miss the payment and the council issues a £120 penalty, cut to £60 if it is paid within 14 days, on top of the charge itself. Most of Sheffield's suburbs are outside the zone. A city centre flat is the case to check, and the council's [charges page](https://www.sheffield.gov.uk/clean-air-zone-sheffield/clean-air-zone-charges-and-how-pay) links to the vehicle checker. If either address is inside, we say so when we quote.",
      },
      {
        h2: "Parking at the Sheffield End",
        body:
          "Sheffield City Council charges for a bay suspension in two parts: a £31.60 administration fee that is never refunded, and a daily charge for each 5 metre section of bay, £18.95 inside the city centre controlled parking zone and £6.45 everywhere else. The application has to reach the council at least 14 days before the date, and the full payment at least 9 days before.",
        outro:
          "On those charges, a 10 metre stretch outside the city centre for one day comes to £44.50, and the same inside the city centre zone to £69.50. A cancellation received in writing at least two working days before the start can be refunded, less the administration fee. Fourteen days is a long lead time, so if the Sheffield address has bays outside, apply as soon as the date is fixed.",
      },
      {
        h2: "What a Manchester to Sheffield Move Costs",
        body:
          "Sheffield is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. A Sheffield bay suspension is paid to the council, not to us, and because it has to be paid nine days ahead, it belongs in the budget early.",
        outro: "The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Check whether the Sheffield address is inside the inner ring road.",
      "For a long load, apply to Sheffield City Council for a bay suspension at least 14 days ahead.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "Does a removal van pay Sheffield's clean air zone charge?",
        a: "Only a van that does not meet the standard and drives within or into the inner ring road and city centre. It pays £10 a day, and the charge can be paid up to six days before or after.",
      },
      {
        q: "Will I pay the clean air zone charge driving my own car to Sheffield?",
        a: "No. Sheffield's zone does not charge private cars, apart from some SUVs and four-by-fours. The vehicles it charges are vans, taxis, buses, coaches, lorries and campervans that do not meet the standard.",
      },
      {
        q: "How much is a parking bay suspension in Sheffield?",
        a: "A £31.60 administration fee, which is not refunded, plus £18.95 per 5 metre section per day in the city centre controlled parking zone or £6.45 per section elsewhere.",
      },
      {
        q: "How much notice does Sheffield need for a bay suspension?",
        a: "The application must be in at least 14 days before the date, and full payment made at least 9 days before the suspension starts.",
      },
      {
        q: "Which road does the van take from Manchester to Sheffield?",
        a: "The Woodhead Pass, the Snake Pass, or the M62 and M1, chosen on the morning by the weather and the traffic. The Peak District roads are shorter but close for weather and repairs. The price is the same whichever is used.",
      },
      {
        q: "Are there road closures at Mottram?",
        a: "Overnight ones. For the A57 Link Roads works, the M67 between junctions 3 and 4 is closed 8pm to 6am, Monday to Friday, until the end of December 2026. Daytime moves are not affected.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Leeds removals", path: "/routes/manchester-to-leeds/" },
      { label: "Manchester to Birmingham removals", path: "/routes/manchester-to-birmingham/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Packing services", path: "/services/packing-services/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "October 2026",
  },
  {
    slug: "manchester-to-edinburgh",
    navLabel: "Manchester to Edinburgh",
    name: "Manchester to Edinburgh",
    h1: "Manchester to Edinburgh Removals",
    title: "Man and Van Manchester to Edinburgh | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Edinburgh and back: a full day up the M6 and M74, Edinburgh's low emission zone penalties, loading dispensations, the Scottish date of entry and the cost. Get a quote.",
    cardBlurb: "A full day up the M6 to a low emission zone that fines rather than charges.",
    intro: [
      "Manchester to Edinburgh is a full day's work for a van: more than 200 miles each way, with loading at one end and unloading at the other.",
      "The price works the same in both directions. The Edinburgh end has its own rules: a low emission zone that issues penalties instead of selling a day pass, a council that grants dispensations to load on yellow lines, and a Scottish buying process where moving day is the date of entry.",
    ],
    keyFacts: [
      { label: "Low emission zone", value: "City centre, penalty from £60 for a non-compliant van" },
      { label: "Repeat penalties", value: "£120, £240, then £480" },
      { label: "Van standard", value: "Euro 6 diesel or Euro 4 petrol" },
      { label: "Loading dispensation", value: "£16 a request, at least 24 hours' notice" },
      { label: "Drivers' hours", value: "10 hours' driving and 11 on duty a day" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "A Full Day on the M6 and M74",
        body:
          "The run goes north on the M6 past Preston, Lancaster and Carlisle, into Scotland on the M74, and across to Edinburgh for the last stretch. It is more than 200 miles each way, and a goods van driven for work comes under the GB domestic drivers' hours rules: no more than 10 hours' driving and 11 hours on duty in a working day.",
        outro:
          "With loading at one end and unloading at the other, an Edinburgh job uses most of that day. It starts early, and a late key release at either end costs far more time than it would on a local job.",
      },
      {
        h2: "Edinburgh's Low Emission Zone",
        body:
          "Edinburgh's zone is a ring round the city centre, running from Tollcross west to Palmerston Place, along Queen Street to Picardy Place, round Abbeyhill, Holyrood Road and the Pleasance, and back to Tollcross by the Meadows. Enforcement began on 1 June 2024. A van has to meet Euro 6 if it is diesel or Euro 4 if it is petrol, and the boundary roads themselves are outside the zone, so any vehicle can drive them.",
        outro:
          "Unlike [Birmingham](/routes/manchester-to-birmingham/) or [Sheffield](/routes/manchester-to-sheffield/), there is no daily charge to pay. A non-compliant vehicle that drives in gets a penalty: £60 the first time, then £120, £240 and £480, halved if paid within 14 days, and back to £60 after 90 days without entering. The council recorded 2,397 contraventions in September 2026 alone, and its [penalty charges page](https://www.edinburgh.gov.uk/low-emission-zone/lez-penalty-charges/3) sets out the scale. If either address is inside the zone, we say so when we quote.",
      },
      {
        h2: "Loading on Edinburgh's Yellow Lines",
        body:
          "The City of Edinburgh Council's answer for a removal is a dispensation, which it lists for furniture and home removals: permission to load or unload on a single yellow line for longer than 30 minutes. It costs £16 for each request, per vehicle and location, needs at least 24 hours' notice, and has to be paid by card by 3pm on the last working day before.",
        outro:
          "Where the van needs bays rather than a yellow line, the council suspends them at the public parking rate for that street, with no lower rate for permit bays, paid in full before the request is processed and with at least three working days' notice for resident permit bays. Both are on the council's [dispensations and suspensions page](https://www.edinburgh.gov.uk/parking-spaces/dispensations-suspensions/1).",
      },
      {
        h2: "Moving Day Is the Date of Entry",
        body:
          "Buying in Scotland runs differently from England. The offer names the date you want the keys, the solicitors exchange letters called missives, and once the missives are concluded they form a binding contract. On the agreed date of entry your solicitor settles: the purchase money goes over, and in return the solicitor receives the disposition, the deeds and the keys.",
        outro:
          "A Manchester sale completes under English rules on the same day, so two sets of solicitors have to line the dates up. Book the van for the date of entry, and tell us early if either side looks like slipping; [keys delayed on moving day](/moving-guides/keys-delayed-moving-day/) covers what happens if one does.",
      },
      {
        h2: "What a Manchester to Edinburgh Move Costs",
        body:
          "Edinburgh is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. Any Edinburgh dispensation or suspension is paid to the council, not to us. If late keys could push the unloading into a second day, agree what that costs before the move rather than on the day.",
        outro: "The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Check whether the Edinburgh address is inside the low emission zone.",
      "For loading on a single yellow line, apply for an Edinburgh dispensation at least 24 hours ahead.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "Does a removal van pay to enter Edinburgh's low emission zone?",
        a: "No, there is no charge to pay. A van that does not meet Euro 6 for diesel or Euro 4 for petrol must stay out, and driving in brings a penalty starting at £60.",
      },
      {
        q: "How much is an Edinburgh low emission zone fine?",
        a: "£60 for the first, then £120, £240 and £480 for repeat entries, halved if paid within 14 days. The scale goes back to £60 after 90 days without entering the zone.",
      },
      {
        q: "Does the low emission zone cover all of Edinburgh?",
        a: "No. It is a ring round the city centre, from Tollcross to Palmerston Place, Queen Street, Picardy Place, Abbeyhill and the Pleasance. The boundary roads themselves can be driven by any vehicle.",
      },
      {
        q: "Can a removal van load on a yellow line in Edinburgh?",
        a: "For longer than 30 minutes on a single yellow line it needs a dispensation from the council, which costs £16 per request and needs at least 24 hours' notice.",
      },
      {
        q: "Can a man and van do Manchester to Edinburgh in a day?",
        a: "Yes, for most loads, but it is a full day. A goods van driven for work is limited to 10 hours' driving and 11 hours on duty a day, so the job starts early and late keys at either end matter.",
      },
      {
        q: "When do I get the keys when buying in Scotland?",
        a: "On the date of entry, at settlement. Your solicitor pays over the purchase money and receives the disposition, the deeds and the keys in return.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Sheffield removals", path: "/routes/manchester-to-sheffield/" },
      { label: "Manchester to Birmingham removals", path: "/routes/manchester-to-birmingham/" },
      { label: "Keys delayed on moving day", path: "/moving-guides/keys-delayed-moving-day/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "October 2026",
  },
  {
    slug: "manchester-to-glasgow",
    navLabel: "Manchester to Glasgow",
    name: "Manchester to Glasgow",
    h1: "Manchester to Glasgow Removals",
    title: "Man and Van Manchester to Glasgow | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Glasgow and back: a full day up the M6 and M74, Glasgow's city centre low emission zone, Scotland's pavement parking ban and its 20 minute loading limit, and the cost. Get a quote.",
    cardBlurb: "Up the M74 to a low emission zone and a pavement parking ban.",
    intro: [
      "Manchester to Glasgow is a full day for a van: more than 200 miles each way up the M6 and the M74, with loading at one end and unloading at the other.",
      "The price works the same in both directions. At the Glasgow end, two Scottish rules shape the day: a city centre low emission zone enforced by penalties, and a national ban on pavement parking that gives a removal van 20 minutes at most.",
    ],
    keyFacts: [
      { label: "Low emission zone", value: "City centre inside the M8, the Clyde and High Street" },
      { label: "First LEZ penalty", value: "£60, or £30 if paid within 14 days" },
      { label: "Repeat LEZ penalties", value: "Double within 90 days, up to £480 for a van" },
      { label: "Pavement parking", value: "£100 penalty, or £50 if paid within 14 days" },
      { label: "Loading on a pavement", value: "No more than 20 minutes, and only if there is no other way" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M74 and the Way Into Glasgow",
        body:
          "The run is the M6 north past Preston, Lancaster and Carlisle, then the M74 into Glasgow. It is the same full day as a [move to Edinburgh](/routes/manchester-to-edinburgh/), with the same limit on a goods van driven for work: no more than 10 hours at the wheel in a working day, so the job starts early.",
        outro:
          "The last mile depends on where the van leaves the motorway. The M8 runs round the north and west of the city centre and is not part of the low emission zone, so the van can travel round the centre on it without entering the zone.",
      },
      {
        h2: "Glasgow's Low Emission Zone",
        body:
          "Glasgow's zone covers the city centre, bounded by the M8 to the north and west, the River Clyde to the south and Saltmarket and High Street to the east. Penalties began in June 2023, residents had until 1 June 2024, and the zone now runs 24 hours a day, every day. A van has to meet Euro 6 if it is diesel or Euro 4 if it is petrol.",
        outro:
          "There is nothing to buy at the door, and you cannot prepay. A non-compliant vehicle that drives in gets a £60 penalty, halved if paid within 14 days, which doubles each time the same vehicle enters within 90 days, up to £480 for a car or van; the Scottish Government sets the scale on its [LEZ fines page](https://www.mygov.scot/low-emission-zones/fines). Glasgow issued 29,838 penalties between April 2024 and March 2025. If either address is inside the zone, we say so when we quote.",
      },
      {
        h2: "The Pavement Parking Ban",
        body:
          "Scotland bans parking on the pavement, double parking and parking at dropped kerbs, and councils have been able to fine for it since 11 December 2023. The penalty is £100, reduced to £50 if paid within 14 days, and Glasgow City Council enforces it. A removal van gets one narrow exception, set out in [section 55 of the Transport (Scotland) Act 2019](https://www.legislation.gov.uk/asp/2019/17/section/55): loading or unloading at premises in the course of business, where it cannot reasonably be done without the pavement, with no part of the van within 1.5 metres of the far edge of the pavement, and for no more than 20 minutes in one go.",
        outro:
          "Twenty minutes does not empty a van, so on a narrow Glasgow street the van stands on the road wherever that is legal, and a long load needs a proper place to stop. Glasgow City Council handles parking dispensations and bay suspensions, so if the street is tight, apply to the council as soon as the date is fixed and we will say what the street needs.",
      },
      {
        h2: "What a Manchester to Glasgow Move Costs",
        body:
          "Glasgow is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. Any council dispensation or suspension is paid to the council, not to us. If you are buying, moving day is the Scottish date of entry, when your solicitor settles and receives the keys, so book the van for that date and tell us early if it looks like slipping.",
        outro: "The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Check whether the Glasgow address is inside the low emission zone.",
      "If the Glasgow street is narrow or always full, ask the council about a dispensation or suspension early.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "Does a removal van pay to enter Glasgow's low emission zone?",
        a: "No. There is no charge to pay and no way to prepay. A van that does not meet Euro 6 for diesel or Euro 4 for petrol must stay out, and driving in brings a penalty starting at £60.",
      },
      {
        q: "How much is a Glasgow low emission zone fine?",
        a: "£60, halved if paid within 14 days. It doubles each time the same vehicle enters within 90 days, up to £480 for a car or van, and only one penalty is issued per day.",
      },
      {
        q: "Is the M8 in Glasgow's low emission zone?",
        a: "No. The M8 forms the zone's northern and western edge but the motorway itself is not included.",
      },
      {
        q: "Can a removal van park on the pavement in Glasgow?",
        a: "Only to load or unload in the course of business where there is no reasonable alternative, with no part of the van within 1.5 metres of the far edge of the pavement, and for no more than 20 minutes at a time.",
      },
      {
        q: "What is the fine for pavement parking in Glasgow?",
        a: "£100, reduced to £50 if paid within 14 days. The same ban covers double parking and parking at dropped kerbs.",
      },
      {
        q: "Can a man and van do Manchester to Glasgow in a day?",
        a: "Yes, for most loads, but it is a full day. A goods van driven for work is limited to 10 hours' driving a day, so the job starts early.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Edinburgh removals", path: "/routes/manchester-to-edinburgh/" },
      { label: "Manchester to Sheffield removals", path: "/routes/manchester-to-sheffield/" },
      { label: "Completion day when moving house", path: "/moving-guides/completion-day-moving-house/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "October 2026",
  },
  {
    slug: "manchester-to-bristol",
    navLabel: "Manchester to Bristol",
    name: "Manchester to Bristol",
    h1: "Manchester to Bristol Removals",
    title: "Man and Van Manchester to Bristol | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Bristol and back: the M6 and M5 run, Almondsbury roadworks to February 2027, Bristol's Clean Air Zone and £9 van charge, and £38 bay suspensions.",
    cardBlurb: "Down the M5 to a Clean Air Zone, a £9 van charge and £38 bay suspensions.",
    intro: [
      "Manchester to Bristol is about 170 miles down the M6 and the M5, which makes it a full day for a van once loading and unloading are added at each end.",
      "The price works the same in both directions. At the Bristol end, three things shape the day: roadworks at the Almondsbury Interchange until February 2027, a city centre Clean Air Zone that charges older vans, and council bay suspensions that are quick to book but never confirmed.",
    ],
    keyFacts: [
      { label: "Clean Air Zone", value: "Class D, 1.18 square miles of central Bristol" },
      { label: "Non-compliant van", value: "£9 a day, the same as a car" },
      { label: "Paying the charge", value: "Up to 6 days before or 6 days after" },
      { label: "Clean Air Zone penalty", value: "£120 plus the charge, or £60 within 14 days" },
      { label: "Bay suspension", value: "£38 a day for up to 5 metres" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M6, the M5 and Almondsbury",
        body:
          "The run is the M6 south to Birmingham and the M5 the rest of the way, and the M5 meets the M4 at the Almondsbury Interchange just north of Bristol. National Highways is working on that interchange from 15 September 2026 to February 2027, so the last stretch in can be slower than the rest of the trip.",
        outro:
          "The way home is where it matters most. From 11 October to December 2026 the link from the M4 westbound onto the M5 northbound is closed around the clock, so a van leaving Bristol on the M32 and the M4 cannot use it to turn north. We plan the return around the closure before the day rather than finding it on the slip road.",
      },
      {
        h2: "Bristol's Clean Air Zone",
        body:
          "Bristol runs a Class D Clean Air Zone covering 1.18 square miles of the city centre, and it operates 24 hours a day, every day of the year. Since it started on 28 November 2022, a van under 3.5 tonnes that does not meet the standard pays £9 a day, the same as a car. Diesel vans meet it at Euro 6, roughly the end of 2015 or newer, and petrol vans at Euro 4, roughly 2006 or newer.",
        outro:
          "The charge is paid online, up to six days before the trip or by 11:59pm on the sixth day after; the government sets the rules out on its [clean air zone page](https://www.gov.uk/guidance/driving-in-a-clean-air-zone). Miss it and Bristol issues a £120 penalty on top of the charge, reduced to £60 plus the charge if paid within 14 days, and the council is chasing them: in March 2026 it was reported to have £22 million of Clean Air Zone fines unpaid. If either address is inside the zone, we say so when we quote.",
      },
      {
        h2: "Suspending a Bay in Bristol",
        body:
          "Bristol City Council suspends a parking bay for £38 a day for one vehicle up to 5 metres long, and a domestic removal is one of the reasons it accepts. Where there is no bay, it can cone off a stretch of road or yellow lines instead, at £38 a day for each 5 metres, up to £152 a day.",
        outro:
          "Allow three working days for the application, and do not wait for a reply: the council says it will not contact you to confirm approval, only if it needs more information. Apply through the council's [parking suspension page](https://www.bristol.gov.uk/residents/parking/parking-suspension-dispensations-and-coning-requests/suspensions) as soon as the date is fixed, and ask for the length the van needs rather than one car's space, because most removal vans are longer than 5 metres.",
      },
      {
        h2: "What a Manchester to Bristol Move Costs",
        body:
          "Bristol is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. A bay suspension or coning is paid to the council, not to us. If you are buying, the van is booked for [completion day](/moving-guides/completion-day-moving-house/), and the earlier we know the date, the easier the run is to plan around the roadworks.",
        outro: "The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Check whether the Bristol address is inside the Clean Air Zone.",
      "If there are bays or yellow lines outside the Bristol address, apply to the council at least three working days ahead.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "Do vans pay to enter Bristol's Clean Air Zone?",
        a: "Only if they do not meet the standard. A non-compliant van under 3.5 tonnes pays £9 a day, the same as a car. Diesel vans meet it at Euro 6 and petrol vans at Euro 4.",
      },
      {
        q: "How long do I have to pay the Bristol Clean Air Zone charge?",
        a: "You can pay up to six days before you travel, on the day, or by 11:59pm on the sixth day after you drive in.",
      },
      {
        q: "What is the fine for not paying Bristol's Clean Air Zone charge?",
        a: "A £120 penalty charge notice plus the unpaid charge, reduced to £60 plus the charge if paid within 14 days.",
      },
      {
        q: "How much does it cost to suspend a parking bay in Bristol for a move?",
        a: "£38 a day for one vehicle up to 5 metres long. On a road without bays, coning costs £38 a day per 5 metres, up to £152 a day. Allow three working days, and the council will not confirm approval.",
      },
      {
        q: "Are there roadworks on the M5 near Bristol?",
        a: "Yes. National Highways is working on the M4 and M5 Almondsbury Interchange from 15 September 2026 to February 2027, and the link from the M4 westbound to the M5 northbound is closed around the clock from 11 October to December 2026.",
      },
      {
        q: "Can a man and van do Manchester to Bristol in a day?",
        a: "Yes, for most loads. It is about 170 miles each way, so the job starts early.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Birmingham removals", path: "/routes/manchester-to-birmingham/" },
      { label: "Manchester to Sheffield removals", path: "/routes/manchester-to-sheffield/" },
      { label: "Completion day when moving house", path: "/moving-guides/completion-day-moving-house/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "manchester-to-newcastle",
    navLabel: "Manchester to Newcastle",
    name: "Manchester to Newcastle",
    h1: "Manchester to Newcastle Removals",
    title: "Man and Van Manchester to Newcastle | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Newcastle and back: 142 miles on the M62 and A1(M), the Simister Island works, Tyneside's Clean Air Zone and £12.50 van charge, and the Tyne Bridge restoration.",
    cardBlurb: "Over the Pennines to a £12.50 van charge and a bridge under restoration.",
    intro: [
      "Manchester to Newcastle is about 142 miles, east on the M62 and north up the A1(M), which with loading at both ends makes a full day for the van.",
      "The price works the same in both directions. At the Newcastle end, the city's Clean Air Zone charges older vans but not private cars, and the Tyne Bridge is part way through a restoration due to finish in 2028.",
    ],
    keyFacts: [
      { label: "Clean Air Zone", value: "Class C, Newcastle city centre and the Tyne crossings" },
      { label: "Non-compliant van", value: "£12.50 a day; private cars are not charged" },
      { label: "Paying the charge", value: "Up to 6 days before or 6 days after" },
      { label: "Clean Air Zone penalty", value: "£120 plus the charge, or £60 within 14 days" },
      { label: "Tyne Bridge", value: "Restoration due to finish in 2028" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M62, the A1(M) and Simister Island",
        body:
          "The run leaves Manchester on the M60 and joins the M62 at Simister Island, junction 18, then crosses the Pennines to the A1(M) and heads north to Tyneside. [National Highways](https://nationalhighways.co.uk/roads-and-travel/road-projects/north-west/m60-junction-18-simister-island-interchange/) started rebuilding Simister Island in summer 2026, in a scheme due to run to 2029 or 2030, and overnight works there are under way now.",
        outro:
          "On a run this long the start time matters more than the route. A goods van driven for work is limited to 10 hours at the wheel in a working day, so a full load to Newcastle is planned as one long day with an early start.",
      },
      {
        h2: "Newcastle's Clean Air Zone",
        body:
          "Newcastle and Gateshead run a Class C Clean Air Zone covering Newcastle city centre and the routes over the Tyne, Swing, High Level and Redheugh bridges. Private cars are not charged, but since 17 July 2023 a van that does not meet the standard has paid £12.50 a day. A van meets it with a Euro 6 diesel or a Euro 4 petrol engine.",
        outro:
          "The charge can be paid up to six days before the trip or by 11:59pm on the sixth day after; the councils set the rules out on their [van drivers page](https://www.breathe-cleanair.com/van-drivers). Miss it and the penalty is £120 plus the charge, reduced to £60 plus the charge if paid within 14 days. The zone is staying for now: in June 2025 the councils' clean air programme reported that nitrogen dioxide had fallen 9% across the city since 2023, but Percy Street in the city centre and Stephenson Road in Heaton were still over the legal limit. If either address is inside the zone, we say so when we quote.",
      },
      {
        h2: "The Tyne Bridge Restoration",
        body:
          "The Tyne Bridge is being restored in time for its centenary in 2028. The plan set out in April 2026 was for scaffolding on the deck from autumn 2026, to build a protection deck above the carriageway, followed by work on the main arch in 2027.",
        outro:
          "All four central crossings, the Tyne, Swing, High Level and Redheugh bridges, sit inside the Clean Air Zone, so a non-compliant van coming over from Gateshead pays the same charge whichever one it uses. If the address is south of the river, tell us, because the way in changes the plan.",
      },
      {
        h2: "What a Manchester to Newcastle Move Costs",
        body:
          "Newcastle is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. If the street at the Newcastle end is busy, ask the council about a bay suspension as soon as the date is fixed, and if you are buying, the van is booked for [completion day](/moving-guides/completion-day-moving-house/).",
        outro: "The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Check whether the Newcastle address is inside the Clean Air Zone or south of the river.",
      "If the Newcastle street is busy, ask the council about a bay suspension early.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "Do vans pay to enter Newcastle's Clean Air Zone?",
        a: "Only if they do not meet the standard. A non-compliant van pays £12.50 a day; a van with a Euro 6 diesel or Euro 4 petrol engine pays nothing, and private cars are not charged.",
      },
      {
        q: "What is the fine for not paying Newcastle's Clean Air Zone charge?",
        a: "£120 plus the unpaid charge, reduced to £60 plus the charge if paid within 14 days.",
      },
      {
        q: "Are the Tyne bridges in the Clean Air Zone?",
        a: "Yes. The zone covers Newcastle city centre and the routes over the Tyne, Swing, High Level and Redheugh bridges.",
      },
      {
        q: "When will the Tyne Bridge restoration finish?",
        a: "It is due to be complete in time for the bridge's centenary in 2028, with work on the main arch planned for 2027.",
      },
      {
        q: "Are there roadworks at Simister Island?",
        a: "Yes. National Highways started rebuilding junction 18 of the M60, where the M62 begins, in summer 2026, and the scheme runs to 2029 or 2030.",
      },
      {
        q: "Can a man and van do Manchester to Newcastle in a day?",
        a: "Yes, for most loads. It is about 142 miles each way, so the job starts early.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Leeds removals", path: "/routes/manchester-to-leeds/" },
      { label: "Manchester to Edinburgh removals", path: "/routes/manchester-to-edinburgh/" },
      { label: "Completion day when moving house", path: "/moving-guides/completion-day-moving-house/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "manchester-to-bradford",
    navLabel: "Manchester to Bradford",
    name: "Manchester to Bradford",
    h1: "Manchester to Bradford Removals",
    title: "Man and Van Manchester to Bradford | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Bradford and back: about 38 miles on the M62 and M606, the Broad Lane bridge works, Bradford's Clean Air Zone and £9 van charge, and the city centre bus lanes.",
    cardBlurb: "Along the M62 to a £9 van charge inside the outer ring road.",
    intro: [
      "Manchester to Bradford is about 38 miles, east on the M62 over the Pennines and into the city on the M606, roughly an hour's drive with a clear road.",
      "The price works the same in both directions. What shapes the day is the Bradford end: a Clean Air Zone that charges older vans but not private cars, and a city centre where several streets are now pedestrianised and new bus lanes run at all hours.",
    ],
    keyFacts: [
      { label: "Road distance", value: "About 38 miles via the M62 and M606" },
      { label: "Clean Air Zone", value: "Inside the outer ring road, plus Shipley and Saltaire" },
      { label: "Non-compliant van", value: "£9 a day; passenger cars are not charged" },
      { label: "Clean Air Zone penalty", value: "£120, or £60 plus the charge within 14 days" },
      { label: "M62 junctions 20 to 21", value: "Bridge works, some overnight closures to mid-December" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M62 and the Broad Lane Bridge Works",
        body:
          "The van leaves Manchester on the M60, joins the M62 at junction 18 and crosses the Pennines to junction 26, where the M606 runs into Bradford. Near Rochdale, between junctions 20 and 21, [National Highways](https://nationalhighways.co.uk/roads-and-travel/road-projects/north-west/north-west-maintenance-schemes/) is repairing Broad Lane bridge, which carries the B6194 over the motorway. Lane three is shut in both directions with narrow lanes and a 50mph limit, but the hard shoulder is in use, so three lanes stay open each way.",
        outro:
          "The bridge pier repairs are due to finish by 15 November. Resurfacing follows, with the motorway closed between junctions 20 and 21 from 9pm to 5am on set nights between 16 November and 16 December, and drainage work at junction 20 then carries on overnight until the end of April 2027. A daytime move misses all of it, and if you want an evening run we check the closure nights first. The Scammonden Bridge works further east are on our [Manchester to Leeds](/routes/manchester-to-leeds/) page.",
      },
      {
        h2: "Bradford's Clean Air Zone",
        body:
          "Bradford's Clean Air Zone went live on 26 September 2022. It covers the area inside and including the outer ring road, the A6177, plus the Aire Valley corridor along Manningham Lane, Bradford Road and Canal Road out to Shipley and Saltaire, and the [council's FAQ](https://bradford.gov.uk/breathe-better-bradford/where-is-the-clean-air-zone/frequently-asked-questions/) sets out the boundary and the charges. Passenger cars and motorbikes do not pay. A van that does not meet the standard pays £9 a day, whether it is used privately or for business, and that includes car-derived vans, campervans and motorhomes. A Euro 6 diesel or Euro 4 petrol engine meets the standard.",
        outro:
          "The charge can be paid up to six days before, on the day or up to six days after, and a charging day runs from midnight to midnight, so a van driven in the zone either side of midnight pays for two days. Miss it and the penalty is £120, cut to £60 plus the charge if paid within 14 days. If either address is inside the zone, we say so when we quote. The zone has made a difference: research reported by Born in Bradford in February 2025 found that GP visits for respiratory illness fell by 25% in its first year.",
      },
      {
        h2: "Driving Into Bradford City Centre",
        body:
          "Bradford's city centre has been rebuilt around people on foot. A £45m scheme that finished in April 2025 pedestrianised Market Street, Bridge Street, Bank Street, Broadway and Hall Ings, and buses now run on a loop around the centre rather than through it.",
        outro:
          "In October 2025 the council added bus lanes at Hall Ings by George Street and at Jacob's Well, on Princes Way at Manchester Road, on Vicar Lane and on Well Street. They apply at all hours on every day, only buses, hackney carriages, emergency vehicles, cycles and motorcycles may use them, and a driver caught on camera can get a penalty charge notice. For a city centre address, send us the postcode and we plan the approach around them.",
      },
      {
        h2: "Parking at the Bradford End",
        body:
          "Bradford Council issues waiver permits that let a vehicle park on a restriction for operational reasons. They cost £15 per space up to 5 metres per day when booked in advance, or £20 with less than 24 hours' notice, and the council asks for applications at least three working days ahead. The council decides whether the job qualifies and only accepts shorter notice in special cases, so check with the parking team before relying on a waiver. Suspending 10 metres or more with cones and notices needs an email to its parking permits team at least two working days before the date.",
        outro:
          "The council lists building work, scaffolding, filming and similar jobs as the work it grants dispensations for, rather than house moves, and permits are not usually allowed where there is a loading ban or on disabled bays. If the street is busy, ask the parking permits team early what it will allow. Our [guide to reserving parking](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) covers the Manchester end.",
      },
      {
        h2: "What a Manchester to Bradford Move Costs",
        body:
          "Bradford is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. At about 38 miles each way, there is time to load, drive over and unload on the same day.",
        outro: "The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Check whether the Bradford address is inside the Clean Air Zone, which runs out to Shipley and Saltaire.",
      "If the Bradford street is busy, ask the council's parking permits team early.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "Do vans pay to enter Bradford's Clean Air Zone?",
        a: "Only if they do not meet the standard. A non-compliant van pays £9 a day, whether used privately or for business; a Euro 6 diesel or Euro 4 petrol van pays nothing, and passenger cars are not charged.",
      },
      {
        q: "Where is Bradford's Clean Air Zone?",
        a: "Inside and including the outer ring road, the A6177, plus the Aire Valley corridor along Manningham Lane, Bradford Road and Canal Road, and Shipley and Saltaire.",
      },
      {
        q: "What is the fine for not paying Bradford's Clean Air Zone charge?",
        a: "£120, reduced to £60 plus the unpaid charge if paid within 14 days. It goes up by 50% if the council issues a charge certificate.",
      },
      {
        q: "Does a campervan or hired van pay in Bradford?",
        a: "Yes, if it does not meet the standard. The council's chargeable vehicles include light goods vehicles, car-derived vans, campervans and motorhomes.",
      },
      {
        q: "Are there roadworks on the M62 between Manchester and Bradford?",
        a: "Yes. Broad Lane bridge works between junctions 20 and 21 near Rochdale run into December 2026 with a 50mph limit and some overnight closures, and drainage work at junction 20 runs overnight until the end of April 2027.",
      },
      {
        q: "How far is Manchester to Bradford?",
        a: "About 38 miles by road, roughly an hour on the M62 and M606 with a clear run.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Leeds removals", path: "/routes/manchester-to-leeds/" },
      { label: "Manchester to Sheffield removals", path: "/routes/manchester-to-sheffield/" },
      { label: "How to reserve parking for a move", path: "/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "manchester-to-york",
    navLabel: "Manchester to York",
    name: "Manchester to York",
    h1: "Manchester to York Removals",
    title: "Man and Van Manchester to York | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to York and back: about 78 miles on the M62 and A64, the Tadcaster night closures, York's footstreets and £50 access permit, parking suspensions and the bus-only clean air zone.",
    cardBlurb: "Over the Pennines to a city centre where the van must be out by 10.30am.",
    intro: [
      "Manchester to York is about 78 miles, east on the M62 and then along the A64, and Google Maps puts the drive at about two hours.",
      "The price works the same in both directions. What shapes the day is the York end: the city centre footstreets close to vehicles at 10.30am, and a parking suspension needs three weeks' notice.",
    ],
    keyFacts: [
      { label: "Road distance", value: "About 78 miles via the M62 and A64" },
      { label: "Footstreets", value: "Closed to vehicles 10.30am to 5pm every day" },
      { label: "Christmas Market", value: "Footstreets until 7.30pm, 12 November to 21 December" },
      { label: "Footstreet access permit", value: "£50 per vehicle per day, 5 working days' notice" },
      { label: "Parking suspension", value: "£272, with 21 days' notice" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M62, the A64 and the Tadcaster Closures",
        body:
          "The run leaves Manchester on the M62 over the Pennines and picks up the A64 for the last stretch into York, past Tadcaster. Since April 2026, [National Highways](https://nationalhighways.co.uk/roads-and-travel/road-projects/yorkshire-and-north-east/yorkshire-and-north-east-maintenance-schemes/) has been renewing the parapets on the A64 bridge over the River Wharfe at Tadcaster, with a 50mph limit and narrow lanes until the work is finished.",
        outro:
          "The eastbound carriageway, towards York, closes overnight from 8pm to 6am, Sunday to Friday until 1 December and then every night from 1 to 18 December, with traffic diverted via the A659. A daytime move never meets it, and an evening run to York in those weeks takes the diversion. The Pennine stretch of the M62 is covered on our [Manchester to Leeds](/routes/manchester-to-leeds/) page.",
      },
      {
        h2: "York's Footstreets",
        body:
          "York's city centre footstreets are closed to vehicles from 10.30am to 5pm every day, and automated sliding bollards guard the way in at streets including Blake Street, Goodramgate, High Petergate, Lendal, Shambles, Spurriergate and parts of Parliament Street. The [council's vehicle access page](https://www.york.gov.uk/york-city-centre/city-centre-access-vehicles) says delivery vehicles must leave before 10.30am and must not arrive until after 5pm. During the Christmas Market, from 12 November to 21 December 2026, the hours run to 7.30pm from Wednesday to Monday, with Tuesdays unchanged.",
        outro:
          "Driving in during footstreet hours needs a City Centre Vehicle Access Application, a combined parking waiver and authority to drive through the restriction, which costs £50 per vehicle per day and should go in at least five working days ahead. For an address inside the footstreets, we plan to load before 10.30am or after 5pm, and if the timing will not work, the permit is the way in.",
      },
      {
        h2: "Parking Suspensions in York",
        body:
          "Outside the footstreets, City of York Council can suspend parking bays, but it is neither quick nor cheap. A suspension costs £272, the council charges £250 to put the cones out if you do not supply your own, and it needs at least 21 days' notice. The council's examples are building works, roadworks and events, and its page does not mention house moves, so ask early if a move needs one.",
        outro:
          "On most residential streets a suspension is not needed, and the van parks as close as the restrictions allow. Our [guide to reserving parking](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) covers the Manchester end.",
      },
      {
        h2: "York's Bus-Only Clean Air Zone",
        body:
          "York does have a Clean Air Zone, but it only applies to local bus services. It came in during January 2020 and has been fully operational since January 2021. Vans, lorries, coaches, taxis and private cars are not affected, so a removal van pays nothing to drive in.",
        outro:
          "Repairs to Lendal Bridge, which were due in spring 2026, have been put back to 2027 so that they do not overlap with the delayed Station Gateway works at the railway station. If your York address is near the station, tell us and we check the latest traffic management before the day.",
      },
      {
        h2: "What a Manchester to York Move Costs",
        body:
          "York is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. At about 78 miles each way, there is time to load, drive over and unload on the same day, with an early start if the York address is inside the footstreets.",
        outro: "The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Tell us if the York address is inside the footstreets, so we can plan around 10.30am.",
      "If a York street needs a parking suspension, apply at least 21 days ahead.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "Can a removal van drive into York city centre?",
        a: "Outside footstreet hours, yes. The footstreets are closed to vehicles from 10.30am to 5pm every day, and to 7.30pm from Wednesday to Monday during the Christmas Market, so delivery vehicles must be out before 10.30am.",
      },
      {
        q: "How do I get vehicle access to York's footstreets during the day?",
        a: "Through a City Centre Vehicle Access Application, which costs £50 per vehicle per day and should be made at least five working days ahead.",
      },
      {
        q: "How much is a parking suspension in York?",
        a: "£272, plus £250 if the council puts out the cones, with at least 21 days' notice.",
      },
      {
        q: "Does a van pay York's Clean Air Zone?",
        a: "No. York's Clean Air Zone applies to local bus services only, and vans, lorries, taxis and private cars are not affected.",
      },
      {
        q: "Are there roadworks on the A64 near Tadcaster?",
        a: "Yes. The A64 eastbound at Tadcaster closes overnight from 8pm to 6am, Sunday to Friday until 1 December 2026 and every night from 1 to 18 December, with a diversion via the A659.",
      },
      {
        q: "How far is Manchester to York?",
        a: "About 78 miles by road, roughly two hours on the M62 and A64.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Leeds removals", path: "/routes/manchester-to-leeds/" },
      { label: "Manchester to Bradford removals", path: "/routes/manchester-to-bradford/" },
      { label: "How to reserve parking for a move", path: "/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "manchester-to-nottingham",
    navLabel: "Manchester to Nottingham",
    name: "Manchester to Nottingham",
    h1: "Manchester to Nottingham Removals",
    title: "Man and Van Manchester to Nottingham | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Nottingham and back: about 81 miles via the M1, no clean air charge, Nottingham's 24 hour bus gates and £70 penalty, and the loading rules at the Nottingham end.",
    cardBlurb: "Down the M1 to a city of bus gates that never switch off.",
    intro: [
      "Manchester to Nottingham is about 81 miles, and Google Maps' best route runs via the M1, at about two and a half hours in ordinary traffic.",
      "The price works the same in both directions. Nottingham charges nothing for clean air, but its city centre has camera-enforced bus gates, and a van that strays into one gets a penalty.",
    ],
    keyFacts: [
      { label: "Road distance", value: "About 81 miles via the M1" },
      { label: "Clean Air Zone", value: "None in Nottingham" },
      { label: "Bus gates", value: "Enforced by camera 24 hours a day" },
      { label: "Bus lane penalty", value: "£70, or £35 within 21 days" },
      { label: "Loading", value: "Allowed on yellow lines unless kerb bars show a ban" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "No Clean Air Charge in Nottingham",
        body:
          "Nottingham does not have a charging Clean Air Zone. [GOV.UK's list](https://www.gov.uk/guidance/driving-in-a-clean-air-zone) of zones that charge covers Bath, Birmingham, Bradford, Bristol, Portsmouth, Sheffield and Tyneside, and Nottingham is not on it, so a van of any age drives in without a daily charge.",
        outro:
          "What Nottingham does have is a Clear Zone, first introduced in the city centre in 1993. Its pedestrian streets are closed to traffic in core times, and loading there is allowed outside core times only.",
      },
      {
        h2: "Bus Gates and Bus Lanes",
        body:
          "Nottingham has 61 bus lanes and bus gates. Most bus lanes run at weekday peak times, 7.30am to 9.30am and 4pm to 6pm, but bus gates, tram gates and bus-only streets are enforced 24 hours a day by cameras. A bus gate is closed to everything except buses and cycles, and sometimes wheelchair accessible taxis; the [council's bus lane rules](https://www.nottinghamcity.gov.uk/information-for-residents/transport-parking-and-streets/tickets-and-fines/penalty-charge-notices/parking-contraventions-faqs/34-driving-down-a-bus-lane/) list the exemptions, vans are not among them, and the restrictions apply on bank holidays too.",
        outro:
          "The penalty is £70, reduced to £35 if paid within 21 days. In February 2025 the council added cameras on Shakespeare Street, from Goldsmith Street, and on Victoria Embankment, from the suspension bridge. We plan the approach to a Nottingham address before the day so the van stays out of them.",
      },
      {
        h2: "Loading at the Nottingham End",
        body:
          "Nottingham's parking enforcement policy allows loading and unloading on yellow lines where there is no loading ban, and in pay and display and residents' bays, but only while loading is actually going on. A loading ban is marked by yellow bars on the kerb, and if a penalty is issued, the council will consider a challenge backed by evidence that the driver was moving heavy goods.",
        outro:
          "Collecting keys counts as well. The policy says a driver who has to fetch a key to get into a property should take no more than five minutes, which is covered by the time a parking officer watches before issuing a ticket, unless there is a loading ban. For a busy street, tell us when you book and we plan where the van will stand.",
      },
      {
        h2: "What a Manchester to Nottingham Move Costs",
        body:
          "Nottingham is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. At about 81 miles each way, there is time to load, drive down and unload on the same day.",
        outro: "The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Tell us if the Nottingham street has yellow kerb bars or sits near a bus gate.",
      "If you are driving your own car behind the van, check the route for bus gates too.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "Does Nottingham have a Clean Air Zone charge?",
        a: "No. Nottingham is not on GOV.UK's list of charging Clean Air Zones, so vans and cars drive in without a daily charge.",
      },
      {
        q: "Can vans use Nottingham bus gates?",
        a: "No. A bus gate is closed to everything except buses and cycles, and sometimes wheelchair accessible taxis, and bus gates are enforced by camera 24 hours a day.",
      },
      {
        q: "What is the fine for driving through a Nottingham bus gate?",
        a: "£70, reduced to £35 if paid within 21 days.",
      },
      {
        q: "Can a removal van load on double yellow lines in Nottingham?",
        a: "Yes, while loading is actually taking place, unless yellow bars on the kerb show a loading ban.",
      },
      {
        q: "Are Nottingham bus lanes enforced on bank holidays?",
        a: "Yes. The council says all its bus lanes and moving traffic restrictions operate on bank holidays unless stated otherwise.",
      },
      {
        q: "How far is Manchester to Nottingham?",
        a: "About 81 miles by road, roughly two and a half hours via the M1.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Sheffield removals", path: "/routes/manchester-to-sheffield/" },
      { label: "Manchester to Birmingham removals", path: "/routes/manchester-to-birmingham/" },
      { label: "Completion day when moving house", path: "/moving-guides/completion-day-moving-house/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "manchester-to-hull",
    navLabel: "Manchester to Hull",
    name: "Manchester to Hull",
    h1: "Manchester to Hull Removals",
    title: "Man and Van Manchester to Hull | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Hull and back: about 98 miles on the M62 and A63, the works at Whitley Bridge, the new Castle Street underpass, Hull's bus gates, parking for the van and the Humber Bridge toll.",
    cardBlurb: "East along the M62 to its end, then the A63 into Hull.",
    intro: [
      "Manchester to Hull is about 98 miles, east on the M62 almost to its end and then along the A63 into the city, and Google Maps puts the drive at a little over two hours.",
      "The price works the same in both directions. The Hull end changed this year: the A63 now runs under the Mytongate junction, and the city's bus gates and parking rules are worth knowing about before the day.",
    ],
    keyFacts: [
      { label: "Road distance", value: "About 98 miles via the M62 and A63" },
      { label: "M62 at Whitley Bridge", value: "50mph, lane 1 shut eastbound until April 2027" },
      { label: "A63 Castle Street", value: "Mytongate underpass open since March 2026" },
      { label: "Carr Lane bus gate", value: "Enforced 24 hours a day, 7 days a week" },
      { label: "Humber Bridge", value: "£2 a crossing for a car or small van" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M62 East of Leeds",
        body:
          "From Manchester the van runs the length of the M62, east past Leeds and Goole, and the motorway becomes the A63 for the last stretch into Hull. At junction 34, Whitley Bridge, National Highways is upgrading the Flyboat bridge parapets from 21 September 2026 to the end of April 2027, with the hard shoulder and lane 1 closed eastbound around the clock, narrow lanes and a 50mph limit throughout.",
        outro:
          "The junction 34 eastbound entry slip is closed for the same work, which only matters for a collection near Whitley Bridge. The Pennine end of the M62 is covered on our [Manchester to Leeds](/routes/manchester-to-leeds/) page.",
      },
      {
        h2: "The New Castle Street Underpass",
        body:
          "The A63 Castle Street runs along the waterfront through Hull city centre, and [National Highways](https://nationalhighways.co.uk/roads-and-travel/road-projects/yorkshire-and-north-east/a63-castle-street/) has spent six years and £355 million rebuilding it. At the Mytongate junction the A63 now drops into an underpass, with Ferensway and Commercial Road crossing over it. The underpass opened to traffic on 23 March 2026, and the junction was completed on 26 March.",
        outro:
          "National Highways is now upgrading the lighting at Daltry Street, at the west end of the city, with one slip road closed each night from 8pm to 6am on 25, 26 and 27 November and 4 December 2026, so a daytime move does not meet it. If your sat nav predates the new layout at Mytongate, follow the road signs.",
      },
      {
        h2: "Hull's Bus Gates and Bus Lanes",
        body:
          "Carr Lane in the city centre is a bus gate, not a bus lane, and the [council's bus lane page](https://www.hull.gov.uk/roads-pavements/bus-lanes/3) says it operates 24 hours a day, 7 days a week. A vehicle that is not authorised to pass gets a penalty charge notice. Monument Bridge is also a bus gate, closed to general traffic all day, every day.",
        outro:
          "The bus lanes on the main roads, including Anlaby Road, Beverley Road, Holderness Road, Spring Bank and Ferensway, run Monday to Saturday from 7am to 9.30am and 4pm to 6.30pm, public holidays included, and only buses, licensed taxis and motorcycles may use them then. We plan the approach to a Hull address so the van keeps out of them.",
      },
      {
        h2: "Parking a Removal Van in Hull",
        body:
          "Hull City Council does not publish a bay suspension for house moves. Its parking exemption permit is written for commercial vehicles doing maintenance or improvement work, is bought in person at a Hull library, and is not issued for some streets, including Anlaby Road, Beverley Road and Holderness Road.",
        outro:
          "In a residents' permit zone outside the city centre, residents can buy daily visitor permits at 75p each, up to 10 a month, though the council describes them as covering visitors' time limits, so check whether one suits a van. Loading follows the Highway Code: not where yellow kerb marks and signs show a loading ban. Tell us about parking at the Hull end when you book.",
      },
      {
        h2: "The Humber Bridge Toll",
        body:
          "For a move across the estuary into North Lincolnshire, the van crosses the Humber Bridge. Its new toll system went live on 2 February 2026, and a car or small van under 3.5 tonnes pays £2.00 a crossing, or £1.50 with an account. A two axle vehicle between 3.5 and 7 tonnes pays £5.00, or £4.00 with an account.",
        outro:
          "The toll is paid online, by phone or at a PayPoint store, and it has to be paid by midnight the day after crossing, or an Unpaid Toll Notification follows with an admin fee added. If either address is south of the Humber, tell us when you book so the fixed price covers the crossing.",
      },
      {
        h2: "What a Manchester to Hull Move Costs",
        body:
          "Hull is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. At about 98 miles each way, there is time to load, drive over and unload on the same day.",
        outro:
          "Hull is not on GOV.UK's list of charging Clean Air Zones, so the van pays no daily charge. The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Tell us if the Hull street is in a residents' permit zone or near Carr Lane.",
      "If either address is south of the Humber, mention the bridge crossing.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "How far is Manchester to Hull?",
        a: "About 98 miles by road, a little over two hours on the M62 and A63.",
      },
      {
        q: "Is the A63 underpass in Hull open?",
        a: "Yes. The underpass at the Mytongate junction opened to traffic on 23 March 2026, and National Highways completed the junction on 26 March.",
      },
      {
        q: "Are there roadworks on the M62 towards Hull?",
        a: "At junction 34, Whitley Bridge, the eastbound hard shoulder and lane 1 are closed with narrow lanes and a 50mph limit from 21 September 2026 to the end of April 2027.",
      },
      {
        q: "Can a van drive through Carr Lane in Hull?",
        a: "No. Carr Lane is a bus gate that operates 24 hours a day, 7 days a week, and an unauthorised vehicle gets a penalty charge notice.",
      },
      {
        q: "How much is the Humber Bridge toll for a van?",
        a: "£2.00 a crossing for a car or small van under 3.5 tonnes, or £1.50 with an account. A two axle vehicle between 3.5 and 7 tonnes pays £5.00, or £4.00 with an account. Pay by midnight the day after crossing.",
      },
      {
        q: "Does Hull have a Clean Air Zone?",
        a: "No. Hull is not on GOV.UK's list of charging Clean Air Zones.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Leeds removals", path: "/routes/manchester-to-leeds/" },
      { label: "Manchester to York removals", path: "/routes/manchester-to-york/" },
      { label: "Who to tell when you move house", path: "/moving-guides/who-to-tell-when-you-move-house/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "manchester-to-leicester",
    navLabel: "Manchester to Leicester",
    name: "Manchester to Leicester",
    h1: "Manchester to Leicester Removals",
    title: "Man and Van Manchester to Leicester | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Leicester and back: about 105 miles via the M6, A50 and M1, the M6 works near Crewe, Leicester's 24 hour bus gates, its red routes and camera car, and parking for the van.",
    cardBlurb: "South on the M6, across on the A50, into a city of red routes.",
    intro: [
      "Manchester to Leicester is about 105 miles. Google Maps' usual route takes the M56 and M6 south, the A500 and A50 across to the M1, and the M1 south to junction 22 for the A50 into Leicester, at a little over two hours in ordinary traffic.",
      "The price works the same in both directions. The roads into Leicester are the part to plan for: the city enforces its bus gates by camera around the clock, and on its red routes a van cannot stop even to unload.",
    ],
    keyFacts: [
      { label: "Road distance", value: "About 105 miles via the M6, A50 and M1" },
      { label: "M6 Knutsford to Crewe", value: "Overnight closures until summer 2027" },
      { label: "Bus gates", value: "Camera enforced 24 hours a day" },
      { label: "Red routes", value: "No stopping, even for deliveries" },
      { label: "Clean Air Zone", value: "None in Leicester" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M6 and the A50",
        body:
          "From Manchester the van takes the M56 to the M6 and heads south, leaving at junction 16 for the A500 past Stoke. The A50 then runs east past Uttoxeter and Derby to the M1 at junction 24, the same motorway that carries moves to [Nottingham](/routes/manchester-to-nottingham/), and the van follows it south to junction 22 for the A50 into Leicester.",
        outro:
          "Between junction 19 at Knutsford and junction 16 at Crewe, [National Highways](https://nationalhighways.co.uk/roads-and-travel/road-projects/north-west/north-west-maintenance-schemes/) is resurfacing the M6 from 14 October 2026 to summer 2027, with lane and slip road closures from 9pm to 6am on weekdays and weekends throughout. A daytime move runs clear of them, but an early start before 6am can meet them, so we time the departure around the works.",
      },
      {
        h2: "Bus Gates in Leicester",
        body:
          "Leicester City Council enforces its bus gates and bus lanes by camera, 24 hours a day, seven days a week. In the city centre the bus gates are on Charles Street, in both directions, Causeway Lane, Rutland Street, Horsefair Street and Abbey Street, and there are two more on Duns Lane and Thurcaston Road.",
        outro:
          "Cameras also watch bus lanes on roads including London Road, Narborough Road, Melton Road and the A50 Groby Road inbound, which is the way in from the M1, and the yellow box junctions at Abbey Street and Gravel Street and at Vaughan Way and Causeway Lane. We plan the approach to a Leicester address before the day so the van stays out of all of them.",
      },
      {
        h2: "Red Routes and the Camera Car",
        body:
          "Leicester has red routes, where stopping is banned outright. On the A6, along Abbey Lane and St Margaret's Way between the inner ring road and Red Hill Circle, [the council's red route rules](https://news.leicester.gov.uk/news-articles/2025/february/new-red-route-to-be-introduced-on-busy-city-road) mean no vehicle may stop at any time where there are double red lines, even to drop off or collect deliveries. Parts of London Road have had a red route since 2020, and in June 2026 the council announced a red route clearway on Burleys Way, St Matthews Way and St George's Way, marked by signs rather than red lines, to join the two.",
        outro:
          "Stopping on a red route brings a £70 penalty, reduced to £35 if paid within 21 days. From April 2026 the council has also run a CCTV car that issues £70 penalties for illegal parking in places with no fixed camera, so a van left on a red route can be ticketed anywhere along it. An address on one of these roads needs a side street to load from, and we find one before the day.",
      },
      {
        h2: "Parking and Permits in Leicester",
        body:
          "Leicester runs residents' parking zones, and the newest, in Stoneygate around Evington Road, started on 17 November 2025 and covers about 1,300 homes and businesses. Under the council's permit scheme a residents' permit costs £35 a year, and residents can buy visitor permits at £40 a year or £2 for 24 hours.",
        outro:
          "A vehicle parked in a zone without a valid permit gets a £70 penalty, reduced to £35 if paid within 14 days. If you are moving into a permit zone, apply for your own permit as soon as you have the address, and tell us the street when you book so we can plan where the van will stand.",
      },
      {
        h2: "What a Manchester to Leicester Move Costs",
        body:
          "Leicester is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. At about 105 miles each way, there is time to load, drive down and unload on the same day.",
        outro:
          "Leicester is not on GOV.UK's list of charging Clean Air Zones, so the van pays no daily charge. The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Tell us if the Leicester street is in a residents' permit zone or on a red route.",
      "If the address is in the city centre, mention it so we can plan a way in that avoids the bus gates.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "How far is Manchester to Leicester?",
        a: "About 105 miles by road, a little over two hours via the M6, A50 and M1.",
      },
      {
        q: "Are there roadworks on the M6 towards Leicester?",
        a: "Between junction 19 at Knutsford and junction 16 at Crewe, the M6 is being resurfaced from 14 October 2026 to summer 2027, with overnight lane and slip road closures from 9pm to 6am. A daytime move avoids them.",
      },
      {
        q: "Can a removal van stop on a red route in Leicester?",
        a: "No. On a red route no vehicle may stop at any time, even for deliveries, and the penalty is £70, or £35 if paid within 21 days. The A6 Abbey Lane and St Margaret's Way and parts of London Road are red routes.",
      },
      {
        q: "Where are the bus gates in Leicester?",
        a: "Charles Street, Causeway Lane, Rutland Street, Horsefair Street, Abbey Street, Duns Lane and Thurcaston Road. All of them are enforced by camera 24 hours a day, seven days a week.",
      },
      {
        q: "Does Leicester have a Clean Air Zone?",
        a: "No. Leicester is not on GOV.UK's list of charging Clean Air Zones, so a van pays no daily charge.",
      },
      {
        q: "How much is a visitor parking permit in Leicester?",
        a: "Residents can buy visitor permits at £2 for 24 hours or £40 a year. A residents' permit costs £35 a year.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Nottingham removals", path: "/routes/manchester-to-nottingham/" },
      { label: "Manchester to Birmingham removals", path: "/routes/manchester-to-birmingham/" },
      { label: "Manchester to Sheffield removals", path: "/routes/manchester-to-sheffield/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "manchester-to-cambridge",
    navLabel: "Manchester to Cambridge",
    name: "Manchester to Cambridge",
    h1: "Manchester to Cambridge Removals",
    title: "Man and Van Manchester to Cambridge | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Cambridge and back: about 182 miles via the M6 and A14, the historic centre's 10am to 4pm vehicle ban, camera enforced bus gates, bay suspensions at £63 a space and no clean air charge.",
    cardBlurb: "Down the M6 and across the A14 to a city centre that closes to vans by day.",
    intro: [
      "Manchester to Cambridge is about 182 miles. Google Maps' fastest route takes the M56 and the M6 south, the M6 Toll around Birmingham and the A14 east from the end of the M6, and it put the drive at about three and a half hours when we checked.",
      "That makes a long day, but a flat or a small house is still a one day job. The Cambridge end needs more planning than most cities: the historic centre is closed to vehicles from 10am to 4pm, the bus gates are watched by cameras, and a van in a residents' parking scheme needs a bay suspension booked a week ahead.",
    ],
    keyFacts: [
      { label: "Road distance", value: "About 182 miles via the M6 and A14" },
      { label: "Historic city centre", value: "No vehicles 10am to 4pm, Monday to Saturday" },
      { label: "Bus gates", value: "Camera enforced, most of them 24 hours a day" },
      { label: "Bay suspension", value: "£63 a space a day plus £11, 7 days' notice" },
      { label: "Clean Air Zone", value: "None in Cambridge" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M6 and the A14",
        body:
          "From Manchester the van takes the M56 to the M6 and heads south on the same motorway as our [Birmingham](/routes/manchester-to-birmingham/) run. Google Maps' fastest route uses the M6 Toll around the north of Birmingham, which is a paid road, and the free M6 through the city is the alternative, so we choose between them on the day by the traffic. Where the M6 ends, the A14 begins, and it carries the van east past Kettering and Huntingdon to Cambridge, with the M11 leading into the south and west of the city.",
        outro:
          "On the Cambridge Northern Bypass, between junction 33 at Milton and junction 34 at Fen Ditton, [National Highways](https://nationalhighways.co.uk/roads-and-travel/road-projects/east/a14-river-cam-bridge-bridge-joints-and-maintenance/) is repairing the River Cam bridge. It paused the bridge work in October 2026 and expects to restart in early January 2027, and the stretch has had full closures in both directions, so we check it before a move to Milton, Waterbeach or the east of the city. The other way in, down the A1 and east on the A428, is changing too: National Highways expects to open most of the new dual carriageway between Black Cat and Caxton Gibbet in spring 2027.",
      },
      {
        h2: "The Historic City Centre",
        body:
          "Cambridge's historic centre is a pedestrian priority area at all hours, and from 10am to 4pm, Monday to Saturday, no vehicle may enter except emergency vehicles and drivers with an access permit. Cameras on poles control the way in: Bridge Street, Emmanuel Road and Silver Street are closed to traffic 24 hours a day, Regent Street is closed towards the centre at all times, and St John's Street closes from 10am to 4pm.",
        outro:
          "A van can load and unload in the centre only outside those hours, and a vehicle found inside without permission gets an instant penalty charge notice. The county council can grant a day access permit when a vehicle is essential to the job, but it wants the request at least two weeks ahead and does not issue permits for convenience. For a flat in the centre we plan the loading for the early morning or after 4pm.",
      },
      {
        h2: "Bus Gates and Mill Road Bridge",
        body:
          "Cambridgeshire County Council enforces its bus gates by camera. Regent Street, Emmanuel Road, Bridge Street, Station Road, Brookgate, Silver Street and Mill Road are closed to general traffic 24 hours a day, seven days a week, and Worts Causeway is closed westbound from 7.30am to 9.30am on weekdays. The penalty is £70, reduced to £35 if paid within 21 days, and it rises to £105 if it is not paid or challenged within 28 days.",
        outro:
          "The bus gate on Mill Road bridge, over the railway, has been enforced by number plate cameras since 11 March 2025. The vehicles allowed over it are buses, taxis, blue badge holders and a few others on the council's list, and a removal van is not one of them, so a move to an address near the bridge has to approach from the right side. We plan that route before the day. The council's transport committee is due to review the scheme in spring 2027.",
      },
      {
        h2: "Parking and Bay Suspensions in Cambridge",
        body:
          "On-street parking in Cambridge is run by Cambridgeshire County Council, and the city has residents' parking schemes such as Brunswick, Kite and Park. The council does not publish one list of their hours; each scheme's hours are on the signs beside the bays. A vehicle continuously loading or unloading goods does not need a permit, but the council gives house removal vehicles as an example of what a bay suspension is for.",
        outro:
          "[The county council suspends bays](https://www.cambridgeshire.gov.uk/residents/travel-roads-and-parking/parking-services/suspending-a-parking-bay-and-exemption-permits) for domestic removals at £63 per space per day, where a space is about five metres, plus an £11 fee for each application, and it needs at least seven days' notice. A van longer than five metres takes two spaces, so a one day suspension for it costs £137. You apply through the council's MiPermit portal, and the council puts a sign by the suspended bay. Waivers to park on yellow lines cost £35 a day, but the council describes them for jobs where the vehicle itself is needed on site, so ask before relying on one for a move.",
      },
      {
        h2: "Moving to Cambridge for Work",
        body:
          "A lot of moves to Cambridge follow a job on the Cambridge Biomedical Campus, in the south of the city. Cambridge South station opened beside it on 28 June 2026, with trains to London, Birmingham and Stansted Airport, and in July 2026 GSK announced a 300,000 square foot research centre on the campus for more than 1,000 scientists, with a phased move of staff from Stevenage by 2029.",
        outro:
          "New homes are being built around the edge of the city. Northstowe, about 10km north-west of Cambridge, is a new town planned for up to 10,000 homes, and on 3 June 2026 Homes England, the National Housing Bank and The Hill Group bought the Cambridge East site, including the city airport, for more than 10,000 more, although Marshall will not move its operations off the airport until mid-2029. A new street may not be on a sat nav yet, so send us the plot number and a map pin as well as the postcode.",
      },
      {
        h2: "What a Manchester to Cambridge Move Costs",
        body:
          "Cambridge is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. At about 182 miles each way it is a long day, so we start early, and if the Cambridge street needs a bay suspension, apply for it as soon as the date is fixed, because the council needs seven days.",
        outro:
          "Cambridge has no Clean Air Zone, and the road charge once proposed for the city, the Sustainable Travel Zone, was dropped in 2023, so the van pays no charge to enter. The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Tell us if the Cambridge address is in the historic centre, so we can plan the loading outside 10am to 4pm.",
      "If the street is in a residents' parking scheme, apply for a bay suspension at least seven days ahead.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "How far is Manchester to Cambridge?",
        a: "About 182 miles by road via the M6 and the A14. Google Maps put the drive at about three and a half hours when we checked.",
      },
      {
        q: "Can a removal van get into the centre of Cambridge?",
        a: "Only outside 10am to 4pm, Monday to Saturday. Within those hours the historic centre has no loading and no waiting, and a vehicle there without a permit gets an instant penalty charge notice.",
      },
      {
        q: "How much does a parking bay suspension cost in Cambridge?",
        a: "£63 per space per day, where a space is about five metres, plus an £11 fee for each application. Cambridgeshire County Council needs at least seven days' notice.",
      },
      {
        q: "Can a van drive over Mill Road bridge in Cambridge?",
        a: "No. It has been a bus gate enforced by number plate cameras since 11 March 2025, and the penalty is £70, or £35 if paid within 21 days.",
      },
      {
        q: "Does Cambridge have a Clean Air Zone or congestion charge?",
        a: "No. There is no Clean Air Zone in Cambridge, and the Sustainable Travel Zone road charge proposed for the city was dropped in 2023.",
      },
      {
        q: "How much is council tax in Cambridge?",
        a: "Cambridge City Council's table of charges puts a Band D home at £2,467.02 for 2026/27, and a Band A home at £1,644.68.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Birmingham removals", path: "/routes/manchester-to-birmingham/" },
      { label: "Manchester to Leicester removals", path: "/routes/manchester-to-leicester/" },
      { label: "Manchester to Nottingham removals", path: "/routes/manchester-to-nottingham/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "manchester-to-oxford",
    navLabel: "Manchester to Oxford",
    name: "Manchester to Oxford",
    h1: "Manchester to Oxford Removals",
    title: "Man and Van Manchester to Oxford | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Oxford and back: about 158 miles via the M6 and M40, traffic filters that let vans through but fine cars, the city centre zero emission zone, and parking at both ends.",
    cardBlurb: "Down the M6 and M40 to traffic filters that let vans straight through.",
    intro: [
      "Manchester to Oxford is about 158 miles. Google Maps' fastest route runs south on the M6 and the M40, and it put the drive at a little over three hours in usual traffic when we checked.",
      "That makes a long day, but a flat or a small house is still a one day job. Oxford asks two questions of a move: whether a car on the day will cross one of the new traffic filters, and whether either address is on the handful of city centre streets inside the zero emission zone.",
    ],
    keyFacts: [
      { label: "Road distance", value: "About 158 miles via the M6 and M40" },
      { label: "Drive time", value: "A little over three hours in usual traffic" },
      { label: "Traffic filters", value: "Cars only, vans pass free at any time" },
      { label: "Zero emission zone", value: "Daily charge for petrol and diesel vehicles in a few city centre streets" },
      { label: "Clean Air Zone", value: "None in Oxford or on the route" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M6 and the M40",
        body:
          "From Manchester the van heads south on the M6, the same motorway as our [Birmingham](/routes/manchester-to-birmingham/) run, and crosses to the M40 south of Birmingham. Google Maps offers a second route over the M42 that took about a quarter of an hour longer when we checked, so we choose between them on the day by the traffic.",
        outro:
          "The motorway passes Birmingham well outside its Clean Air Zone, which charges only inside the A4540 Middleway, so the van pays nothing on the way down. In Oxfordshire it leaves the M40 for the A34 or the A40, depending on which side of the city the address is.",
      },
      {
        h2: "Oxford's Traffic Filters",
        body:
          "On 28 September 2026 traffic filters replaced Oxford's temporary congestion charge, at the same places and at the same times. Hythe Bridge Street, St Cross Road, St Clement's Street and Thames Street are filtered from 7am to 7pm every day, and Marston Ferry Road and Hollow Way from 7am to 9am and 3pm to 6pm, Monday to Saturday.",
        outro:
          "[The county council's guide](https://blogs.oxfordshire.gov.uk/traffic-filters/) says the filters apply to cars only, and that vans, mopeds and motorbikes can pass through them at any time, so the removal van goes straight through. Your own car is a different matter. In the first six months a first crossing without a permit brings a warning letter, and a second crossing, or any crossing after that, brings a £70 fine, reduced to £35 if paid within 21 days. Plan the car's route to the new address around the filters.",
      },
      {
        h2: "The Zero Emission Zone",
        body:
          "Oxford started Britain's first zero emission zone on 28 February 2022. The pilot covers a small group of city centre streets, among them Cornmarket Street, Queen Street, New Inn Hall Street, Ship Street, St Michael's Street, Bonn Square, Shoe Lane and parts of New Road and Market Street.",
        outro:
          "Inside it, [every petrol and diesel vehicle](https://www.oxford.gov.uk/air-quality-projects/oxford-zero-emission-zone-zez-pilot), hybrids included, pays a daily charge unless it qualifies for a discount or an exemption, and fully electric vehicles go in free. If either address, or the spot where the van needs to stop, is on one of those streets, tell us when you ask for a quote so the charge is in the price.",
      },
      {
        h2: "Parking at Both Ends",
        body:
          "At the Manchester end, a city centre flat or a street of permit bays may need a council bay suspension, and [reserving parking for a move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) explains how to book one and how far ahead.",
        outro:
          "In Oxford, on-street parking and the residents' parking schemes are run by Oxfordshire County Council. Tell us the Oxford street when you book, and we will check before the day whether the van can load there or needs a bay suspended.",
      },
      {
        h2: "What a Manchester to Oxford Move Costs",
        body:
          "Oxford is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. At about 158 miles each way it is a long day, so we start early.",
        outro:
          "The van pays no road charge on the way, and none in Oxford unless an address is inside the zero emission zone. Oxford has no Clean Air Zone of the kind Birmingham and Bristol run. The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Tell us if either Oxford address is inside the zero emission zone, so the daily charge is in the quote.",
      "If you are driving your own car to Oxford, plan its route around the traffic filters.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "How far is Manchester to Oxford?",
        a: "About 158 miles by road via the M6 and the M40. Google Maps put the drive at a little over three hours in usual traffic when we checked.",
      },
      {
        q: "Can a removal van go through Oxford's traffic filters?",
        a: "Yes. The filters apply to cars only, and vans, mopeds and motorbikes can pass through them at any time.",
      },
      {
        q: "Where are Oxford's traffic filters?",
        a: "On Hythe Bridge Street, St Cross Road, St Clement's Street and Thames Street, from 7am to 7pm every day, and on Marston Ferry Road and Hollow Way at peak times, Monday to Saturday.",
      },
      {
        q: "What is the fine for driving a car through an Oxford traffic filter?",
        a: "£70, reduced to £35 if paid within 21 days. In the first six months after the filters started on 28 September 2026, a first crossing brings a warning letter instead.",
      },
      {
        q: "Does a removal van pay Oxford's zero emission zone charge?",
        a: "Only if it enters the pilot zone, a small group of city centre streets including Cornmarket Street and Queen Street, and is not fully electric. Petrol and diesel vehicles, hybrids included, pay a daily charge there.",
      },
      {
        q: "Does Oxford have a Clean Air Zone?",
        a: "Not a charging Clean Air Zone like Birmingham's or Bristol's. It has the smaller zero emission zone in the city centre, and the M6 passes Birmingham outside that city's zone.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Birmingham removals", path: "/routes/manchester-to-birmingham/" },
      { label: "Manchester to Cambridge removals", path: "/routes/manchester-to-cambridge/" },
      { label: "Manchester to Bristol removals", path: "/routes/manchester-to-bristol/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "November 2026",
  },
  {
    slug: "manchester-to-norwich",
    navLabel: "Manchester to Norwich",
    name: "Manchester to Norwich",
    h1: "Manchester to Norwich Removals",
    title: "Man and Van Manchester to Norwich | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Norwich and back: about 195 miles over the Woodhead Pass and the A17, or 241 by the M6 Toll, the A11 and A47 works at Thickthorn, and planning the day around drivers' hours.",
    cardBlurb: "Across the Pennines and Lincolnshire to the works at Thickthorn.",
    intro: [
      "Manchester to Norwich is about 195 miles by the shortest road, over the Woodhead Pass and across Lincolnshire on the A17. Google Maps also offers 241 miles by the M6, the M6 Toll and the A14, and when we checked it put both at about four and a half hours in usual traffic.",
      "That makes Norwich one of the longest runs we do in a day. A move there is planned around three things: an early start, the weather on the Pennines, and the junction works where both routes meet on the edge of the city.",
    ],
    keyFacts: [
      { label: "Road distance", value: "About 195 miles via the A17, or 241 via the M6 Toll" },
      { label: "Drive time", value: "About four and a half hours in usual traffic" },
      { label: "Thickthorn junction", value: "A11 and A47 works until 2028/29" },
      { label: "A11 at Thickthorn", value: "Closed overnight 7 to 13 December 2026" },
      { label: "Clean Air Zone", value: "None in Norwich or on either route" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "Over the Pennines or Down the M6",
        body:
          "The shortest way leaves Manchester on the M67 and crosses the Pennines on the A628 over the Woodhead Pass, the same crossing as our [Sheffield](/routes/manchester-to-sheffield/) run, which covers when the moorland roads close. It then takes the M1, the M18 and the A1 south to Newark, crosses Lincolnshire on the A17 to King's Lynn and follows the A47 to Norwich.",
        outro:
          "The other way is the M6 south and the M6 Toll round Birmingham, the same road as our [Cambridge](/routes/manchester-to-cambridge/) run as far as the A14, and then the A11 into Norfolk. It is 46 miles longer, and Google Maps put it at the same time. We choose between them on the morning by the traffic and the weather, and if snow shuts the Woodhead Pass the van goes over the M62 instead.",
      },
      {
        h2: "Thickthorn Junction",
        body:
          "Both routes meet at Thickthorn, south west of Norwich, where the A11 joins the A47 southern bypass. [National Highways](https://nationalhighways.co.uk/roads-and-travel/road-projects/east/a47-thickthorn-junction-near-norwich/) is adding two new connections there to ease congestion, in a scheme costed at £216 million to £239 million that is due to finish in 2028/29. Through the works the A11 has two lanes southbound and one northbound, the direction a van from the M6 is travelling, and National Highways has said there is not room for a second northbound lane at this stage.",
        outro:
          "The A11 also closes in both directions overnight between Thickthorn and Wymondham, from 8pm to 6am, from Monday 7 to Friday 11 December and on Saturday 12 and Sunday 13 December 2026, with a signed diversion along the B1172 Norwich Road. A daytime move misses those closures, but a van heading home late that week should expect the diversion. The A47 westbound exit slip road at Thickthorn is down to one lane until winter 2027.",
      },
      {
        h2: "The A47 From King's Lynn",
        body:
          "On the A17 route the last stretch is the A47 east of Dereham, where National Highways is upgrading the road between North Tuddenham and Easton to dual carriageway. The scheme completes the dual carriageway between Norwich and Dereham and is due to finish in 2026/27, and the old Easton roundabout was removed during a weekend closure this summer.",
        outro:
          "Expect roadworks speed limits and the odd overnight closure on that stretch until it opens. At Easton, the junction of Dereham Road and Church Lane is closed to through traffic until early January 2027 while a new junction and local access road are built, which matters only if an address is in Easton itself.",
      },
      {
        h2: "A Full Day at the Wheel",
        body:
          "Under the [GB domestic drivers' hours rules](https://www.gov.uk/drivers-hours/gb-domestic-rules), a goods vehicle driver must not drive for more than 10 hours in a day or be on duty for more than 11, and loading and unloading count as duty time. A return trip to Norwich is about nine hours of driving before a single box is carried.",
        outro:
          "So a Norwich move starts early, and we plan the timing with you when we quote. A small load can fit inside one working day, while a full house may need the van loaded the evening before or the return run left for the next morning. Either way the price is fixed before the day.",
      },
      {
        h2: "Parking at Both Ends",
        body:
          "At the Manchester end, a city centre flat or a street of permit bays may need a council bay suspension, and [reserving parking for a move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) explains how to book one and how far ahead.",
        outro:
          "In Norwich, Norfolk County Council is the highway authority. Tell us the Norwich street when you book, and we will check before the day whether the van can load outside or needs a bay suspended.",
      },
      {
        h2: "What a Manchester to Norwich Move Costs",
        body:
          "Norwich is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. The price does not change with the road we take on the morning.",
        outro:
          "Neither route passes through a Clean Air Zone. Norwich is not on GOV.UK's list of charging zones, and the M6 passes Birmingham outside that city's zone. The starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos, so we can plan the day around the drivers' hours limits.",
      "Tell us if either address is on a street with permit bays or yellow lines.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "How far is Manchester to Norwich?",
        a: "About 195 miles by the shortest route, over the Woodhead Pass and along the A17, or 241 miles by the M6 Toll and the A14. Google Maps put both at about four and a half hours in usual traffic when we checked.",
      },
      {
        q: "Can a man and van do Manchester to Norwich in a day?",
        a: "A small load can. The return trip is about nine hours of driving, and a goods vehicle driver is limited to 10 hours at the wheel and 11 on duty in a working day, so a full house may need the van loaded the evening before or the return run left for the next morning.",
      },
      {
        q: "Are there roadworks at Thickthorn junction near Norwich?",
        a: "Yes. National Highways is rebuilding the junction of the A11 and A47, with the work due to finish in 2028/29. The A11 has one lane northbound through the works, and the A47 westbound exit slip road is down to one lane until winter 2027.",
      },
      {
        q: "Is the A11 closed at night near Norwich in December 2026?",
        a: "Yes, between Thickthorn and Wymondham in both directions, from 8pm to 6am, from 7 to 11 December and on 12 and 13 December, with a signed diversion along the B1172 Norwich Road.",
      },
      {
        q: "Which way does the van go if the Woodhead Pass is closed?",
        a: "Over the M62 instead, or down the M6. Google Maps' route via the M62 and the A17 is about 211 miles. The price is fixed before the day, so it does not change.",
      },
      {
        q: "Does Norwich have a Clean Air Zone?",
        a: "No. Norwich is not on GOV.UK's list of charging Clean Air Zones, and neither route to it passes through one.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Sheffield removals", path: "/routes/manchester-to-sheffield/" },
      { label: "Manchester to Cambridge removals", path: "/routes/manchester-to-cambridge/" },
      { label: "Manchester to Nottingham removals", path: "/routes/manchester-to-nottingham/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "December 2026",
  },
  {
    slug: "manchester-to-coventry",
    navLabel: "Manchester to Coventry",
    name: "Manchester to Coventry",
    h1: "Manchester to Coventry Removals",
    title: "Man and Van Manchester to Coventry | Frank's Van and Man Manchester",
    metaDescription:
      "Man and van from Manchester to Coventry and back: about 105 miles via the M6 Toll, M42 and A45, the city's seven camera bus gates, bay suspensions at £25 a bay a day, dispensation waivers and the cost.",
    cardBlurb: "Down the M6 Toll to a city of camera bus gates.",
    intro: [
      "Manchester to Coventry is about 105 miles. Google Maps' usual route takes the M56 and the M6 south, the M6 Toll round Birmingham and the M42 to the A45, and it put the drive at a little over two hours in usual traffic when we checked.",
      "A flat or a house is a comfortable one day job, with time to load, drive and unload. What needs planning is the Coventry end: seven camera bus gates, and a council that wants five working days' notice to suspend a parking bay.",
    ],
    keyFacts: [
      { label: "Road distance", value: "About 105 miles via the M6 Toll, M42 and A45" },
      { label: "Drive time", value: "A little over two hours in usual traffic" },
      { label: "Bus gates", value: "Seven, camera enforced, £70 penalty" },
      { label: "Bay suspension", value: "£50 a request plus £25 a bay a day" },
      { label: "Clean Air Zone", value: "None in Coventry or on the route" },
      { label: "Long distance move", value: rate("long-distance") },
    ],
    sections: [
      {
        h2: "The M6, the M6 Toll and the A45",
        body:
          "From Manchester the van takes the M56 to the M6 and heads south on the same motorway as our [Birmingham](/routes/manchester-to-birmingham/) run, which covers the M6 roadworks. Past Cannock it takes the M6 Toll round Birmingham, joins the M42 and leaves at junction 6 for the A45 Coventry Road, past Birmingham Airport and into Coventry from the west.",
        outro:
          "Google Maps also offers a toll free route on the M6 through Birmingham itself, about 103 miles, which was slower in the traffic when we checked, so we choose on the morning. Junction 6 is near the end of a £282 million upgrade: in April 2026 [National Highways](https://nationalhighways.co.uk/roads-and-travel/road-projects/west-midlands/m42-junction-6/) lifted the roadworks between junctions 5 and 6 as its work along the motorway reached completion.",
      },
      {
        h2: "Coventry's Bus Gates",
        body:
          "Coventry City Council enforces seven bus gates with cameras: Gosford Street, Greyfriars Road, the junction of Hales Street with the Burges, Sky Blue Way, Stoney Road, Tile Hill Lane and Whittle Arch. Greyfriars Road went live on 8 September 2025, and most of the seven are in or close to the city centre.",
        outro:
          "Only pedal cycles, buses, wheelchair accessible taxis and emergency vehicles answering a call may use them, so a removal van may not, and neither may your own car. The council's cameras post a £70 penalty charge to the registered keeper, reduced to £35 if paid within 21 days and raised to £105 if still unpaid after 28 days. The city's bus lanes run 24 hours a day under the same rules, so we plan the last mile to the door before the day.",
      },
      {
        h2: "Suspending a Parking Bay",
        body:
          "The council suspends a parking bay when a vehicle has to be parked for longer than allowed or in a restricted area. Its examples are building works, emergency works and essential renovations, so ask Parking Services whether a house move qualifies on your street. A request needs at least five working days' notice, not counting weekends and bank holidays, and the form asks for the vehicle registration, the bay's location, type and length, the number of days and the reason.",
        outro:
          "[Bay suspensions](https://www.coventry.gov.uk/parking-enforcement/parking-bay-suspension) cost £50 a request plus £25 a bay a day, and a standard bay is 5 metres, so two bays for one day come to £100. An officer phones to take the card payment and a confirmation email follows. Because the form asks for the van's registration and a company name, tell us when you book if the street needs a suspension, so it can be requested in time.",
      },
      {
        h2: "Dispensation Waivers and School Gates",
        body:
          "Where the van has to stand on a restriction for longer than the rules allow, the council issues a parking dispensation waiver for the same kinds of reason. It needs one working day's notice and is sent by email, and the council's published prices are £20 a day with five days' notice, £30 a day with less, or £60 for a week.",
        outro:
          "Waivers are never issued for disabled bays, zigzag markings including school keep clear lines, bus stops or taxi bays. The council also runs a car fitted with a number plate camera around school gates, which posts £70 parking tickets, so the van never waits on the zigzags outside a school.",
      },
      {
        h2: "What a Manchester to Coventry Move Costs",
        body:
          "Coventry is priced as a [long distance move](/services/long-distance-removals/): one fixed figure for the route, the load and the mileage, agreed before the day. The price does not change with the road we take on the morning, toll or no toll.",
        outro:
          "Any bay suspension or waiver is paid to the council, not to us. At the Manchester end, [reserving parking for a move](/moving-guides/how-to-reserve-parking-for-a-move-in-manchester/) explains how to book a bay, and the starting bands for each service are [on the rate card](/prices/).",
      },
    ],
    booking: [
      "Send us both addresses, with floors and whether there is a lift.",
      "Tell us roughly what is moving, or send a few photos.",
      "Tell us if the Coventry address is on permit bays or a restriction, so a suspension or waiver can be requested in time.",
      "We confirm the date, the van and the fixed price in writing before the day.",
    ],
    faqs: [
      {
        q: "How far is Manchester to Coventry?",
        a: "About 105 miles via the M6, the M6 Toll, the M42 and the A45. Google Maps put the drive at a little over two hours in usual traffic when we checked.",
      },
      {
        q: "Where are Coventry's bus gates?",
        a: "Gosford Street, Greyfriars Road, Hales Street at the junction with the Burges, Sky Blue Way, Stoney Road, Tile Hill Lane and Whittle Arch. All seven are enforced by cameras.",
      },
      {
        q: "What is the fine for driving through a Coventry bus gate?",
        a: "£70, reduced to £35 if paid within 21 days and raised to £105 if unpaid after 28 days. Only cycles, buses, wheelchair accessible taxis and emergency vehicles on a call are exempt.",
      },
      {
        q: "How much does a parking bay suspension cost in Coventry?",
        a: "£50 a request plus £25 a bay a day, with a standard bay 5 metres long. The council needs at least five working days' notice, not counting weekends and bank holidays.",
      },
      {
        q: "What is a parking dispensation waiver in Coventry?",
        a: "Permission from the council for a vehicle to park for longer than allowed or in a restricted area. It needs one working day's notice, the published price is £20 a day with five days' notice or £30 a day with less, and it is never issued for disabled bays, zigzags, bus stops or taxi bays.",
      },
      {
        q: "Does Coventry have a Clean Air Zone?",
        a: "No. Coventry is not on GOV.UK's list of charging Clean Air Zones, and the M6 Toll and the M42 pass Birmingham well outside that city's zone.",
      },
    ],
    related: [
      { label: "Long distance man and van from Manchester", path: "/services/long-distance-removals/" },
      { label: "Manchester to Birmingham removals", path: "/routes/manchester-to-birmingham/" },
      { label: "Manchester to Leicester removals", path: "/routes/manchester-to-leicester/" },
      { label: "Manchester to Oxford removals", path: "/routes/manchester-to-oxford/" },
      { label: "House removals", path: "/services/house-removals/" },
      { label: "Prices", path: "/prices/" },
    ],
    reviewed: "December 2026",
  },
];

export const getRoutePage = (slug: string) => routePages.find((p) => p.slug === slug);

export { rate };
