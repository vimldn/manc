# Manchester page build queue

Two pages per day, in the priority order of the approved plan (P0, then P1,
then P2). 74 pages, so roughly 37 build days.

Depth standard is the Cardiff build (`vanandmancardiff`): real local detail,
multi-paragraph sections, a checkable facts block, hall or street level
specifics, 5 or more FAQs, inline contextual links through the repo's own
`RichText` parser, and exactly two authority external links per page.

Every page is researched at source before it is written. Dates, hall lists and
restrictions are taken from the institution's or the council's own pages and
stamped with a `reviewed` month. Nothing on these pages is invented, and no
price is stated that is not in `src/lib/pricing.ts`.

Every page is checked at 375px before it is committed. A table inside the
two column grid needs `min-w-0` on the `<article>`, or it forces the whole
page to scroll sideways on a phone.

## Done

| Day | Date | Priority | Page | URL |
|---|---|---|---|---|
| 1 | 2026-09-11 | P0 | University of Manchester Student Removals | `/student-removals/university-of-manchester/` |
| 1 | 2026-09-11 | P0 | Manchester Metropolitan University Student Removals | `/student-removals/manchester-metropolitan-university/` |
| 2 | 2026-09-13 | P0 | University of Salford Student Removals | `/student-removals/university-of-salford/` |
| 2 | 2026-09-13 | P0 | Student Storage Moves Manchester | `/services/student-storage-manchester/` |
| 3 | 2026-09-14 | P0 | Same-Day Man and Van Manchester | `/services/same-day-man-and-van/` |
| 3 | 2026-09-14 | P0 | Packing Services Manchester | `/services/packing-services/` |
| 4 | 2026-09-15 | P0 | Self-Storage Removals Manchester | `/services/self-storage-removals/` |
| 4 | 2026-09-15 | P0 | Man and Van Ancoats | `/locations/ancoats/` |
| 5 | 2026-09-16 | P0 | Man and Van Levenshulme | `/locations/levenshulme/` |
| 5 | 2026-09-16 | P0 | Man and Van Stockport | `/locations/stockport/` |
| 6 | 2026-09-18 | P0 | Man and Van Altrincham | `/locations/altrincham/` |
| 6 | 2026-09-18 | P1 | Man and Van Ardwick | `/locations/ardwick/` |
| 7 | 2026-09-23 | P1 | Man and Van Longsight | `/locations/longsight/` |
| 7 | 2026-09-23 | P1 | Man and Van Moss Side | `/locations/moss-side/` |
| 8 | 2026-09-24 | P1 | Man and Van Eccles | `/locations/eccles/` |
| 8 | 2026-09-24 | P1 | Man and Van Worsley | `/locations/worsley/` |
| 9 | 2026-09-25 | P1 | Man and Van Swinton | `/locations/swinton/` |
| 9 | 2026-09-25 | P1 | Man and Van Bolton | `/locations/bolton/` |
| 10 | 2026-09-28 | P1 | Man and Van Bury | `/locations/bury/` |
| 10 | 2026-09-28 | P1 | Man and Van Oldham | `/locations/oldham/` |
| 11 | 2026-09-29 | P1 | Man and Van Rochdale | `/locations/rochdale/` |
| 11 | 2026-09-29 | P1 | Man and Van Wigan | `/locations/wigan/` |
| 12 | 2026-10-01 | P1 | Furniture Assembly and Dismantling | `/services/furniture-dismantling/` |
| 12 | 2026-10-01 | P1 | Loading and Unloading Service | `/services/loading-unloading/` |
| 13 | 2026-10-02 | P1 | Keys Delayed on Moving Day | `/moving-guides/keys-delayed-moving-day/` |
| 13 | 2026-10-02 | P1 | Removal Company Not Turned Up | `/moving-guides/removal-company-not-turned-up/` |
| 14 | 2026-10-05 | P1 | Removal Company Waiting Charges | `/moving-guides/removal-company-waiting-charges/` |
| 14 | 2026-10-05 | P1 | How Long Does Moving House Take? | `/moving-guides/how-long-does-moving-house-take/` |
| 15 | 2026-10-07 | P1 | What Removal Companies Won't Move | `/moving-guides/what-removal-companies-wont-move/` |
| 15 | 2026-10-07 | P1 | Damage During a House Move | `/moving-guides/damage-during-house-move/` |
| 16 | 2026-10-08 | P1 | Moving House in the Rain | `/moving-guides/moving-house-in-the-rain/` |
| 16 | 2026-10-08 | P1 | Will My Sofa Fit Through the Door? | `/moving-guides/will-my-sofa-fit/` |
| 17 | 2026-10-09 | P1 | How Many Boxes Do I Need to Move House? | `/moving-guides/how-many-moving-boxes/` |
| 17 | 2026-10-09 | P1 | Moving Out of a Rental Checklist | `/moving-guides/moving-out-rental-checklist/` |
| 18 | 2026-10-13 | P1 | Moving House With Children | `/moving-guides/moving-house-with-children/` |
| 18 | 2026-10-13 | P1 | Moving House With Pets | `/moving-guides/moving-house-with-pets/` |
| 19 | 2026-10-21 | P1 | Student Removals Victoria Park Manchester | `/student-removals/victoria-park/` |
| 19 | 2026-10-21 | P1 | International Student Removals Manchester | `/student-removals/international-students/` |
| 20 | 2026-10-22 | P1 | Student Removals Hulme Manchester | `/student-removals/hulme/` |
| 20 | 2026-10-22 | P1 | End of Term Student Removals Manchester | `/student-removals/end-of-term/` |
| 21 | 2026-10-22 | P1 | Moving Home From Manchester University | `/student-removals/moving-home/` |
| 21 | 2026-10-22 | P1 | Moving From Halls to a Student House in Manchester (guide) | `/moving-guides/halls-to-student-house-manchester/` |
| 22 | 2026-10-22 | P2 | RNCM Student Removals | `/student-removals/rncm/` |
| 22 | 2026-10-22 | P2 | UA92 Student Removals | `/student-removals/ua92/` |
| 23 | 2026-10-23 | P2 | University of Law Manchester Student Removals | `/student-removals/university-of-law/` |
| 23 | 2026-10-23 | P2 | BPP Manchester Student Removals | `/student-removals/bpp/` |
| 24 | 2026-10-26 | P2 | University of Bolton Student Removals (now University of Greater Manchester) | `/student-removals/university-of-bolton/` |
| 24 | 2026-10-26 | P2 | Manchester to Liverpool Removals | `/routes/manchester-to-liverpool/` |
| 25 | 2026-10-27 | P2 | Manchester to Leeds Removals | `/routes/manchester-to-leeds/` |
| 25 | 2026-10-27 | P2 | Manchester to Birmingham Removals | `/routes/manchester-to-birmingham/` |
| 26 | 2026-10-28 | P2 | Manchester to Sheffield Removals | `/routes/manchester-to-sheffield/` |
| 26 | 2026-10-28 | P2 | Manchester to Edinburgh Removals | `/routes/manchester-to-edinburgh/` |
| 27 | 2026-10-30 | P2 | Manchester to Glasgow Removals | `/routes/manchester-to-glasgow/` |
| 27 | 2026-10-30 | P2 | Completion Day When Moving House (guide) | `/moving-guides/completion-day-moving-house/` |
| 28 | 2026-11-05 | P2 | Manchester to Bristol Removals | `/routes/manchester-to-bristol/` |
| 28 | 2026-11-05 | P2 | Donating Furniture in Manchester (guide) | `/moving-guides/donating-furniture-in-manchester/` |
| 29 | 2026-11-06 | P2 | Manchester to Newcastle Removals | `/routes/manchester-to-newcastle/` |
| 29 | 2026-11-06 | P2 | Moving to Manchester From London (guide) | `/moving-guides/moving-to-manchester-from-london/` |
| 30 | 2026-11-10 | P2 | Manchester to Bradford Removals | `/routes/manchester-to-bradford/` |
| 30 | 2026-11-10 | P2 | Moving Into a New Build Home in Manchester (guide) | `/moving-guides/moving-into-a-new-build-in-manchester/` |
| 31 | 2026-11-18 | P2 | Manchester to York Removals | `/routes/manchester-to-york/` |
| 31 | 2026-11-18 | P2 | Manchester to Nottingham Removals | `/routes/manchester-to-nottingham/` |
| 32 | 2026-11-23 | P2 | Manchester to Hull Removals | `/routes/manchester-to-hull/` |
| 32 | 2026-11-23 | P2 | Who to Tell When You Move House in Manchester (guide) | `/moving-guides/who-to-tell-when-you-move-house/` |
| 33 | 2026-11-24 | P2 | Manchester to Leicester Removals | `/routes/manchester-to-leicester/` |
| 34 | 2026-11-25 | P2 | Moving a Parent Into a Care Home in Manchester (guide) | `/moving-guides/moving-a-parent-into-a-care-home-in-manchester/` |
| 35 | 2026-11-26 | P2 | Manchester to Cambridge Removals | `/routes/manchester-to-cambridge/` |
| 36 | 2026-11-27 | P2 | Moving House at Christmas in Manchester (guide) | `/moving-guides/moving-house-at-christmas-in-manchester/` |
| 37 | 2026-11-30 | P2 | Manchester to Oxford Removals | `/routes/manchester-to-oxford/` |
| 38 | 2026-12-01 | P2 | Manchester to Norwich Removals | `/routes/manchester-to-norwich/` |
| 39 | 2026-12-02 | P2 | Manchester to Coventry Removals | `/routes/manchester-to-coventry/` |

Day 1 also built the segment itself: `src/lib/studentRemovals.ts`, the
`/student-removals/` hub, the `[slug]` route, sitemap entries, and header and
footer navigation.

New location pages are bespoke routes at `src/app/locations/<slug>/page.tsx`
with their own section structure. They stay in `locations.ts` with
`customPage: true` so nav, sitemap and the quote form list them, and the shared
`[location]` route skips them.

## Next up

Blocked P0 items are skipped, not dropped, and are built as soon as the
decision below is made. Day 3 skipped Fallowfield, Withington and Rusholme
student pages for that reason.

| Day | Priority | Page | URL | State |
|---|---|---|---|---|
| blocked | P1 | Summer Student Moves Manchester | `/student-removals/summer-moves/` | needs decision 10 |
| blocked | P1 | Moving Into Manchester University Halls (guide) | `/moving-guides/moving-into-manchester-university-halls/` | needs decision 11 |
| blocked | P2 | Seller Hasn't Moved Out on Completion Day | `/moving-guides/seller-not-moved-out/` | needs decision 12 |
| blocked | P2 | How Far in Advance Should I Book Removals? | `/moving-guides/how-far-in-advance-book-removals/` | needs decision 13 |
| later | P0 | Student Removals Fallowfield, Withington, Rusholme | `/student-removals/...` | needs decision 1 |
| later | P0 | Last-Minute Removals | `/services/last-minute-removals/` | needs decision 6, same-day page now live |
| later | P0 | Small Removals | `/services/small-removals/` | needs decision 5 |
| later | P0 | House Clearance | `/services/house-clearance/` | needs decision 4 |

After Altrincham the only P0 pages left are the blocked ones below, so the
queue moves on to the P1 location pages.

Day 28 gap-check (2026-11-05): a `/routes/manchester-to-london/` page was dropped,
because `/services/long-distance-removals/` owns "man and van Manchester to London"
(title, two H2s, an FAQ and the recent moves block). London driving rules (ULEZ,
the £18 Congestion Charge from 2 January 2026, red-route loading) belong as an H2 on
that page instead, but tfl.gov.uk is 403 to WebFetch, so verify them in Chrome first.
manchester.gov.uk and emmaus.org.uk are also 403 to WebFetch, so the donation guide
gives no council bulky waste price.
Day 29 (2026-11-06): tfl.gov.uk now shows a Cloudflare human check in Chrome as well, so
the London H2 stays parked until the TfL figures can be read without it. The London
relocation guide is informational (costs, council tax, transport) and links to the
long-distance page for the van, so it does not compete with it. newcastle.gov.uk and
gateshead.gov.uk are unreachable from this machine, so the Newcastle page gives no
bay suspension fee.

Day 30 (2026-11-10): Bradford Council's waiver permit page lists building work,
scaffolding, filming and similar jobs, not house moves, so the Bradford page tells
customers to ask the parking permits team rather than promising a suspension. The
New Homes Ombudsman site (newhomesombudsman.co.uk) did not resolve, so the new build
guide uses the New Homes Quality Board's own Code pages and gives no award limit.

Day 31 (2026-11-18): York publishes no fee for a removals waiver on yellow lines
(its ParkingWaiver page returns 404), so the York page gives only the footstreet
access permit and the bay suspension. Nottingham publishes no bay suspension fee for a
house move, so the Nottingham page covers the loading rules instead. The A52 closures
on National Highways' Nottingham corridor page carry no year, so they are left out.

Day 32 (2026-11-23): Hull City Council publishes no bay suspension for house moves,
so the Hull page describes the parking exemption permit and visitor permits without
promising either covers a removal van. Manchester City Council's council tax pages sit
behind a Cloudflare check, so the who-to-tell guide gives no Manchester-specific council
tax process. GOV.UK puts the fine for not registering when asked at up to £1,000; the
£80 figure in press coverage is not on GOV.UK and is not used.

Day 33 (2026-11-24): from today the owner's instruction is ONE page per site per day,
two in total across Manchester and Cardiff. leicester.gov.uk is 403 to WebFetch, so the
Leicester page gives no bay suspension process or fee and does not quote the 2006
consolidation order's loading rules, which a newer order may have replaced. The A594
red route clearway is described as announced in June 2026, not as confirmed in force.

Day 34 (2026-11-25): the care home guide is built on English rules and a different
structure from the Cardiff Welsh guide. manchester.gov.uk and cqc.org.uk were 403, so it
gives no Manchester fee figures and links no CQC page. The Casey Commission is left out
because GOV.UK's terms of reference page changed its reporting date and then reverted.

Day 35 (2026-11-26): the distance (182 miles) is Google Maps' fastest route on the day,
which uses the M6 Toll. m6toll.co.uk did not load from this machine (curl or Chrome), so the
page gives no toll price. The A14 junction 21 to 24 resurfacing (from 18 September 2026) is
left out because its finish could not be confirmed, and so are the M6 Thelwall Viaduct works,
which sit north of where a south Manchester van joins the M6. The council's current pages do
not mention rising bollards, so the historic centre section describes the camera control only.

Day 36 (2026-11-27): no earlier page targets Christmas moves; Christmas was only mentioned
in passing on route and student pages. Bank holidays come from the GOV.UK bank holidays
feed, CHAPS hours from the Bank of England, market dates and sites from the official
Christmas Markets pages, and bin changes, tree drop-offs and Just Helping dates from the
council's Christmas recycling page (read in Chrome; it is 403 to curl). The winter driving
line is Highway Code rule 230. The inbound link is in the completion-day guide's timing
section. The page dates itself to Christmas 2026 and needs a refresh before Christmas 2027.

Day 37 (2026-11-30): oxfordshire.gov.uk did not load from this machine (curl and Chrome both
failed), so the Oxford page gives no zero emission zone charge amounts or hours and no bay
suspension fee or notice period. The traffic filter facts come from the county council's
blogs.oxfordshire.gov.uk guide and the zone streets from Oxford City Council's ZEZ page. The
only M40 roadworks press release found was from 2016, so the page has no roadworks section.
The inbound link is in the long distance service page's route list, after Cambridge.

Day 38 (2026-12-01): no earlier page mentioned Norwich. Google Maps gave three routes at about
4 hr 35 (195 miles via the A628 and A17, 241 via the M6 Toll and A14, 211 via the M62 and A17),
so the page gives the first two and links the Sheffield and Cambridge pages for the shared roads.
norfolk.gov.uk shows a Cloudflare check in Chrome and is 403 to curl, so the page gives no Norwich
bay suspension process. UEA's key dates load by script and could not be read, so the page has no
student section. The Thickthorn and North Tuddenham facts come from National Highways' scheme
pages (updates of 27 November and 14 October 2026). The A11 overnight closures (7 to 13 December)
date the page, so refresh the Thickthorn section after December. Inbound link: the long distance
service page's route list, after Oxford.

Day 39 (2026-12-02): no earlier page mentioned Coventry. The distance (105 miles, 2 hr 11) is
Google Maps' usual route on the day (M56, M6, M6 Toll, M42 junction 6, A45). Bus gates, bus lane
penalties, bay suspension fees and waiver prices come from coventry.gov.uk's print guides; the
waiver price table is marked valid from 1 April 2019, so the page calls it the published price.
The council's suspension examples are works, not house moves, so the page tells the customer to
ask. University of Warwick arrival pages need a login, so the page has no student section. The
M42 junction 6 line rests on National Highways' 13 April 2026 update. Inbound link: the long
distance service page's route list, after Birmingham.

Note for the next council page: Bury, Oldham, Rochdale and Wigan all publish no
dispensation fee, so four pages already make that negative point. Lead any
further borough page on what the council does publish, not on the absence.
Wigan Council's own site is Cloudflare-blocked from this machine, and so is glasgow.gov.uk (bot check in the user's Chrome too, 2026-10-30; the Glasgow page uses mygov.scot, legislation.gov.uk and STV instead); everything on
that page came from its statutory notices on Public Notice Portal, its
EasiPermits portal and the developer's own site.

The eight P1 student pages above were skipped when the queue moved on to the
P1 location pages on day 6 and were never logged. Found and restored on
2026-10-13; they come before any P2 work.

Victoria Park (day 19) is built on the area, not the halls: the UoM page owns
the Victoria Park hall list and the Oxford Road bus gate section, and the
Longsight page owns the conservation area boundary. Keep it that way.

Hulme (day 20) is the student page for M15: Briarfield, Birley, the four permit
zones. /locations/hulme/ stays the generic man and van page. End of Term (day
20) owns the move-out rules and donation and waste; the hall end dates stay on
the university pages and /services/student-storage-manchester/.

## Indexing

2026-12-02: day 38 page was requested on 2026-12-01 after deploy (accepted). Day 39 page (`/routes/manchester-to-coventry/`) goes in after deploy; if GSC refuses, request it on the next free day.

2026-12-01: day 36 and 37 pages were requested on 2026-11-30 after deploy (accepted). Day 38 page (`/routes/manchester-to-norwich/`) goes in after deploy; if GSC refuses, request it on the next free day.

2026-11-30: day 37 page (`/routes/manchester-to-oxford/`) is committed locally behind day 36; both wait for the push command, then request indexing.

2026-11-27: day 36 page (`/moving-guides/moving-house-at-christmas-in-manchester/`) is committed locally and waits for the push command; request indexing after it deploys.

2026-11-26: day 34 page was requested on 2026-11-25 (accepted). Day 35 page (`/routes/manchester-to-cambridge/`) goes in after deploy; if GSC refuses, request it on the next free day.

2026-11-25: day 33 page was requested on 2026-11-24 (accepted). Day 34 page (`/moving-guides/moving-a-parent-into-a-care-home-in-manchester/`) goes in after deploy; if GSC refuses, request it on the next free day.

2026-11-24: day 32 pages were requested on 2026-11-23 (accepted). Day 33 page (`/routes/manchester-to-leicester/`) goes in after deploy; if GSC refuses, request it on the next free day.

2026-11-23: day 31 pages were requested on 2026-11-18 (accepted). Day 32 pages (`/routes/manchester-to-hull/`, `/moving-guides/who-to-tell-when-you-move-house/`) go in after deploy; if GSC refuses, request them on the next free day.

2026-11-18: day 30 pages were requested on 2026-11-10 (accepted). Day 31 pages (`/routes/manchester-to-york/`, `/routes/manchester-to-nottingham/`) go in after deploy; if GSC refuses, request them on the next free day.

2026-11-10: day 29 pages were already indexed when inspected, so no requests were spent. Day 30 pages (`/routes/manchester-to-bradford/`, `/moving-guides/moving-into-a-new-build-in-manchester/`) go in after deploy; if GSC refuses, request them on the next free day.

2026-11-06: day 28 pages were requested on 2026-11-05 after deploy (accepted). Day 29 pages (`/routes/manchester-to-newcastle/`, `/moving-guides/moving-to-manchester-from-london/`) go in after deploy; if GSC refuses, request them on the next free day.

2026-11-05: the day 26 and 27 backlog is cleared. Glasgow, completion day, Sheffield and `/prices/` were already indexed; Edinburgh was Discovered, not indexed, and was requested. Day 28 pages (`/routes/manchester-to-bristol/`, `/moving-guides/donating-furniture-in-manchester/`) go in after deploy; if GSC refuses, request them on the next free day.

GSC Request Indexing quota is shared across the whole fleet account and was
already spent on 2026-10-22. Request first on the next free day: `/prices/`
(Discovered, not indexed), then the newest student pages. Home, house removals,
man and van hire, student moves, the student hub, the UoM page, student storage
and long distance were all indexed on 2026-10-22. Sitemap resubmitted 2026-10-22.

## Decisions needed before the pages they block

These are collisions with pages that are already live. Building over them
would split one intent across two URLs.

1. **Fallowfield, Withington and Rusholme student pages.** The live location
   pages already target student intent. `/locations/fallowfield/` opens with
   "man and van in Fallowfield is student territory" and covers halls, end of
   tenancy and housemates sharing a van. Recommendation: build the student area
   pages as planned and re-angle the location pages onto general household and
   professional moves, so each URL owns one intent. The alternative is to drop
   the three student area pages and leave the location pages as they are.
2. **`/services/student-moves/` versus the `/student-removals/` hub.** The live
   service page owns "student man and van manchester". Recommendation: 301 it
   into the hub once the cluster has four or more pages, and keep the hub as the
   head-term page. Not done yet, so both exist for now.
3. **IKEA, sofa and Facebook Marketplace collection pages.** The live
   `/services/furniture-delivery/` page already names IKEA, Facebook
   Marketplace, Gumtree, eBay, sofas, single items and same-day collection.
   Either split that page's content out into the three children and reduce it to
   a hub, or drop the three.
4. **`/services/house-clearance/` versus `/services/rubbish-removal/`.** The
   live page already sells "a full house to clear" and "full properties".
5. **`/services/small-removals/`.** Overlaps `/services/man-and-van-hire/` and
   `/services/flat-apartment-removals/` with no distinct query left.
6. **Same-day, last-minute and "moving tomorrow and haven't packed".** Three
   URLs on one intent. Recommendation: one service page plus one guide.
7. **`/locations/northern-quarter/`.** Sits inside the live
   `/locations/manchester-city-centre/` page.
8. **Three guides duplicate live guides.** Apartment loading bays against the
   live parking reservation guide, city centre apartment move against the live
   flat move guide, and what makes removals more expensive against the live
   Manchester cost guide.

9. **Can Movers Dismantle Furniture?** (`/moving-guides/do-removal-companies-dismantle-furniture/`, P1).
   The live `/services/furniture-dismantling/` page owns the intent, and the BAR
   clause 3.6 list is already on the won't-move guide. Answered as an FAQ on the
   service page instead of a separate URL (2026-10-09).
10. **Summer Student Moves Manchester** (`/student-removals/summer-moves/`, P1).
   The summer gap is owned twice already: `/services/student-storage-manchester/`
   ("Why Manchester Students End Up Needing Storage") and the End of Term page
   ("Deposits and the Summer Gap", summer retainers). Recommendation: drop it,
   or build it only if a distinct summer query turns up (2026-10-22).
11. **Moving Into Manchester University Halls** (guide, P1). The UoM, Manchester
   Met and Salford pages are the move-in pages: arrival addresses, key
   collection, the thirty minute drop-off limit and the bus gates. A city-wide
   guide would split that intent four ways. Recommendation: drop it
   (2026-10-22).

12. **Seller Hasn't Moved Out on Completion Day** (P2). The keys-delayed guide already
   covers the seller still in the house, notice to complete and compensation, and the
   completion day guide (day 27) covers vacant possession. Recommendation: fold any new
   angle into those two as an FAQ, not a third URL (2026-10-30).
13. **How Far in Advance Should I Book Removals?** (P2). The flat move guide already
   gives four to six weeks in summer and two to four off-peak, and the how-long guide
   says to book once notice is given. Recommendation: drop it, or answer it as an FAQ
   on the how-long guide (2026-10-30).

## Clean to build with no decision

- 15 of the 17 new location pages (everything except Northern Quarter and the
  Rusholme duplicate).
- Storage and packing services. Neither word appears anywhere in the current
  service copy.
- All six route pages. No sibling van and man repo mentions Manchester and none
  has a routes segment, so Manchester can own both directions of each pair.
- Bolton, Bury, Oldham, Rochdale, Wigan, Stockport and Altrincham have no
  sibling site, so there is no cross-domain clash on those location pages.
