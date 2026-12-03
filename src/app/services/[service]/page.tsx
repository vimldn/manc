import Link from "next/link";
import { editorialGuides } from "@/lib/editorialGuides";
import { movingDirectories, directorySpokes } from "@/lib/movingDirectories";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteForm from "@/components/QuoteForm";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import RichText from "@/components/RichText";
import RecentMoves from "@/components/RecentMoves";
import CallLink from "@/components/CallLink";
import { priceRows, priceExtras } from "@/lib/pricing";
import { site } from "@/lib/config";
import { services, getService } from "@/lib/services";
import { getServiceDetails } from "@/lib/serviceDetails";
import { locations } from "@/lib/locations";
import { serviceSchema, faqSchema, breadcrumbSchema, webPageSchema } from "@/lib/schema";

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export function generateMetadata({ params }: { params: { service: string } }): Metadata {
  const s = getService(params.service);
  if (!s) return {};
  const url = `${site.url}/services/${s.slug}/`;
  return {
    title: s.title,
    description: s.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: s.title, description: s.metaDescription, url },
  };
}

export default function ServicePage({ params }: { params: { service: string } }) {
  const s = getService(params.service);
  if (!s) notFound();

  const url = `${site.url}/services/${s.slug}/`;
  const related = s.related.map((slug) => getService(slug)).filter(Boolean);
  const featuredLocations = locations.slice(0, 6);
  const d = getServiceDetails(s.slug);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ name: s.h1, url }),
          serviceSchema({
            name: s.h1,
            description: s.metaDescription,
            url,
            serviceType: s.serviceType,
            areaServed: s.areaServedSchema,
          }),
          faqSchema(s.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: s.navLabel, path: `/services/${s.slug}/` },
          ]),
        ]}
      />
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
          { name: s.navLabel, path: `/services/${s.slug}/` },
        ]}
      />

      <div className="interior-page interior-services mx-auto grid max-w-container gap-10 px-4 py-8 lg:grid-cols-3">
        <article className="lg:col-span-2">
          <h1 className="text-3xl font-extrabold text-gray-900">{s.h1}</h1>
          <p className="mt-4 text-lg text-gray-700">{s.intro}</p>

          {s.slug === "man-and-van-hire" && <section className="mt-6 rounded-lg border border-gray-200 p-5"><h2 className="text-xl font-bold">Hourly hire guide prices</h2><dl className="mt-3 divide-y">{priceRows.filter(r => ["one-small", "one-large", "two-large", "two-luton"].includes(r.key)).map(r => <div key={r.key} className="flex justify-between gap-3 py-3"><dt>{r.label}</dt><dd className="font-semibold">{r.from}</dd></div>)}</dl><p className="mt-3 text-sm">Minimum booking: {priceExtras.find(e => e.label === "Minimum booking")?.value}. Final price confirmed before booking.</p><Link href="/quote/" className="mt-4 inline-block rounded-md bg-cta px-5 py-3 font-bold text-white">Get an hourly hire quote</Link></section>}
          {(s.slug === "student-moves" || s.slug === "student-storage-manchester") && <section className="mt-8 rounded-lg border border-gray-200 bg-white p-5"><h2 className="text-xl font-bold">Hundreds of student moves completed across Manchester</h2><p className="mt-3 text-gray-700">Here are typical moving scenarios and illustrative prices calculated from our advertised starting rates. These are examples to help you budget, not records of specific completed jobs.</p><dl className="mt-4 divide-y">{[["Fallowfield student house to summer storage", "2 hours, one mover and small van", "£70"],["University halls to a flat in Hulme", "3 hours, one mover and small van", "£105"],["Two students sharing a move from Withington", "3 hours, two movers and large van", "£150"],["City centre studio to Didsbury", "3 hours, one mover and large van", "£135"],["Returning to accommodation in Rusholme", "2 hours, one mover and small van", "£70"]].map(([name,detail,price]) => <div key={name} className="flex flex-wrap justify-between gap-2 py-3"><dt className="font-semibold">{name}<span className="block text-sm font-normal text-gray-600">{detail}</span></dt><dd className="font-bold">From {price}</dd></div>)}</dl><p className="mt-3 text-sm text-gray-600">Typical minimum booking is 2–3 hours. Final quotes depend on the van, crew, journey, access and availability. Storage fees are not included in these transport estimates.</p><Link href="/quote/" className="mt-4 inline-block rounded-md bg-cta px-5 py-3 font-bold text-white">Get a student moving quote</Link></section>}
          {s.sections.map((sec) => (
            <section key={sec.h2} className="mt-8">
              <h2 className="text-xl font-bold text-gray-900">{sec.h2}</h2>
              <RichText className="mt-3 text-gray-700" text={sec.body} />
              {sec.bullets && (
                <ul className="mt-3 space-y-2 text-gray-700">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span aria-hidden className="font-bold text-brand">
                        &#10003;
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.outro && <RichText className="mt-3 text-gray-700" text={sec.outro} />}
              {sec.sub && (
                <div className="mt-6">
                  <h3 className="text-lg font-bold text-gray-900">{sec.sub.h3}</h3>
                  <RichText className="mt-2 text-gray-700" text={sec.sub.body} />
                </div>
              )}
            </section>
          ))}

          {d && (
            <>
              <section className="mt-10">
                <h2 className="text-xl font-bold text-gray-900">Who This Is For</h2>
                <p className="mt-3 text-gray-700">{d.forWho}</p>
              </section>

              <section className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-gray-200 bg-white p-5">
                  <h2 className="text-base font-bold text-gray-900">What Is Included</h2>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    {d.included.map((i) => (
                      <li key={i} className="flex gap-2">
                        <span aria-hidden className="font-bold text-brand">&#10003;</span>
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-5">
                  <h2 className="text-base font-bold text-gray-900">What Is Not Included</h2>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700">
                    {d.notIncluded.map((i) => (
                      <li key={i} className="flex gap-2">
                        <span aria-hidden className="text-gray-400">&ndash;</span>
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="mt-8">
                <h2 className="text-xl font-bold text-gray-900">Access and What to Plan For</h2>
                <p className="mt-3 text-gray-700">{d.access}</p>
              </section>

              <section className="mt-8 grid gap-4 sm:grid-cols-2">
                <div>
                  <h2 className="text-base font-bold text-gray-900">Van and Movers</h2>
                  <p className="mt-2 text-sm text-gray-700">{d.vanRec}</p>
                  <Link
                    href="/our-vans/"
                    className="mt-2 inline-block text-sm font-semibold text-brand hover:text-brand-dark"
                  >
                    See the van size guide
                  </Link>
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900">Equipment We Bring</h2>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {d.equipment.map((e) => (
                      <li
                        key={e}
                        className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-700"
                      >
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="mt-8">
                <h2 className="text-xl font-bold text-gray-900">What Affects the Price</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {d.pricingFactors.map((p) => (
                    <span
                      key={p}
                      className="rounded-md bg-brand-light px-3 py-1.5 text-sm text-brand-dark"
                    >
                      {p}
                    </span>
                  ))}
                </div>
                <Link
                  href="/prices/"
                  className="mt-3 inline-block text-sm font-semibold text-brand hover:text-brand-dark"
                >
                  How our pricing works
                </Link>
              </section>

              <section className="mt-8">
                <h2 className="text-xl font-bold text-gray-900">How to Book</h2>
                <ol className="mt-3 space-y-2 text-sm text-gray-700">
                  {d.booking.map((b, i) => (
                    <li key={b} className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{b}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <p className="mt-6 text-sm text-gray-600">
                Your belongings and our cover are explained on the{" "}
                <Link
                  href="/insurance-and-compliance/"
                  className="font-semibold text-brand hover:text-brand-dark"
                >
                  insurance and compliance page
                </Link>
                .
              </p>
            </>
          )}

          {movingDirectories.filter(h=>h.service===s.slug || (s.slug==="man-and-van-hire" && h.slug==="moving-services")).map(h=><section className="mt-8" key={h.slug}><h2>{h.name}</h2><p className="mt-3"><Link className="text-link" href={"/"+h.slug+"/"}>Plan your move with our {h.name.toLowerCase()}.</Link></p>{directorySpokes.filter(p=>p.silo===h.slug).slice(-4).map(p=><p className="mt-2" key={p.slug}><Link className="text-link" href={"/"+p.silo+"/"+p.slug+"/"}>{p.title}</Link></p>)}</section>)}
          {editorialGuides.some(g=>g.service===s.slug)&&<section className="mt-8"><h2 className="text-xl font-bold">A little help planning the day</h2>{editorialGuides.filter(g=>g.service===s.slug).slice(-4).map(g=><p className="mt-3" key={g.slug}><Link className="text-link" href={`/moving-guides/${g.slug}/`}>{g.h1}</Link></p>)}</section>}
          {/* Internal links to related services */}
          <section className="mt-10 rounded-lg border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-lg font-bold text-gray-900">Related Services</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {related.map((r) => (
                <li key={r!.slug}>
                  <Link
                    href={`/services/${r!.slug}/`}
                    className="font-semibold text-brand hover:text-brand-dark"
                  >
                    {r!.h1}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services/" className="font-semibold text-brand hover:text-brand-dark">
                  See all man and van services in Manchester
                </Link>
              </li>
            </ul>
          </section>

          {/* Internal links to location pages */}
          <section className="mt-8">
            <h2 className="text-lg font-bold text-gray-900">Available Across Manchester</h2>
            <p className="mt-2 text-sm text-gray-600">
              We provide {s.navLabel.toLowerCase()} across Manchester and nearby areas, including:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {featuredLocations.map((l) => (
                <Link
                  key={l.slug}
                  href={`/locations/${l.slug}/`}
                  className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-brand-dark hover:border-brand hover:bg-brand-light"
                >
                  {l.name}
                </Link>
              ))}
              <Link
                href="/locations/"
                className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-brand-dark hover:border-brand hover:bg-brand-light"
              >
                All areas
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              Also see our{" "}
              <Link href="/contact/" className="font-semibold text-brand hover:text-brand-dark">
                contact page
              </Link>{" "}
              or{" "}
              <Link href="/quote/" className="font-semibold text-brand hover:text-brand-dark">
                get a quote
              </Link>
              .
            </p>
          </section>

          {/* Call now CTA */}
          <div className="mt-8 rounded-lg bg-brand p-6 text-center">
            <p className="text-lg font-bold text-white">
              Call Now for {s.navLabel} in Manchester
            </p>
            <CallLink where="service_page_cta" className="mt-3 inline-block rounded-md bg-cta px-6 py-3 text-lg font-bold text-white hover:bg-cta-dark">
            Call {site.phoneDisplay}
          </CallLink>
          </div>
        </article>

        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <QuoteForm
              heading="Quote for This Service"
              compact
              defaultService={s.navLabel}
              formName="service_page"
            />
          </div>
        </aside>
      </div>

      <RecentMoves serviceSlug={s.slug} heading={s.recentMovesHeading ?? `Recent ${s.navLabel} Moves`} />
      <Faq faqs={s.faqs} />
      <Cta label={`Book Your ${s.navLabel} in Manchester`} />
    </>
  );
}
