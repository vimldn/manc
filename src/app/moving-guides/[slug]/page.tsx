import Link from "next/link";
import Image from "next/image";
import { editorialGuides, getEditorialGuide } from "@/lib/editorialGuides";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import CallLink from "@/components/CallLink";
import RichText from "@/components/RichText";
import StudentArticle from "@/components/StudentArticle";
import { getPublishedStudentArticle, getStudentPhoto } from "@/lib/studentArticles";
import { site, isReal } from "@/lib/config";
import { guides, getGuide } from "@/lib/guides";
import { articleSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";

// Check the release time on every request: publication never depends on a
// visitor warming an ISR cache or a daily deployment succeeding.
export const dynamic = "force-dynamic";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getPublishedStudentArticle(params.slug);
  if (article) {
    const url = `${site.url}/moving-guides/${article.slug}/`;
    const photo = getStudentPhoto(article.photos[0]);
    return {
      title: article.seoTitle,
      description: article.description,
      alternates: { canonical: url },
      robots: { index: true, follow: true },
      openGraph: {
        title: article.seoTitle, description: article.description, url, type: "article",
        siteName: site.name, locale: "en_GB", publishedTime: article.originalPublishedAt ?? article.publishAt,
        modifiedTime: article.publishAt,
        images: [{ url: site.url + photo.src, width: photo.width, height: photo.height, alt: photo.alt }],
      },
      twitter: { card: "summary_large_image", title: article.seoTitle,
        description: article.description, images: [site.url + photo.src] },
    };
  }
  const editorial = getEditorialGuide(params.slug);
  const g = editorial ?? getGuide(params.slug);
  if (!g) return { robots: { index: false, follow: false } };
  const url = `${site.url}/moving-guides/${g.slug}/`;
  return {
    title: g.title,
    description: g.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: g.title, description: g.metaDescription, url, type: "article", ...(editorial ? { images: [{url:site.url+editorial.image,width:editorial.width,height:editorial.height,alt:editorial.alt}] } : {}) },
    twitter: { card: "summary_large_image", title: g.title, description: g.metaDescription, ...(editorial ? {images:[site.url+editorial.image]} : {}) },
  };
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const article = getPublishedStudentArticle(params.slug);
  if (article) return <StudentArticle article={article} />;
  const editorial = getEditorialGuide(params.slug);
  const g = editorial ?? getGuide(params.slug);
  if (!g) notFound();

  const url = `${site.url}/moving-guides/${g.slug}/`;
  const reviewed = new Date(g.updated).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            headline: g.h1,
            description: g.metaDescription,
            url,
            datePublished: g.updated,
            dateModified: g.updated,
            ...(editorial ? {image:[site.url+editorial.image]} : {}),
          }),
          ...(g.faqs ? [faqSchema(g.faqs)] : []),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Moving Guides", path: "/moving-guides/" },
            { name: g.h1, path: `/moving-guides/${g.slug}/` },
          ]),
        ]}
      />
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Moving Guides", path: "/moving-guides/" },
          { name: g.h1, path: `/moving-guides/${g.slug}/` },
        ]}
      />

      <div className="interior-page interior-moving-guides mx-auto grid max-w-container gap-10 px-4 py-8 lg:grid-cols-3">
        <article className="lg:col-span-2">
          <h1 className="text-3xl font-extrabold text-gray-900">{g.h1}</h1>
          {/* A named reviewer appears only when a REAL person is recorded in
              config. Until then the byline stays with the editorial team
              rather than inventing an author. */}
          <p className="mt-2 text-sm text-gray-500">
            {editorial ? "From Frank, removals and man-and-van work since 1989" : isReal(site.operator.name) && isReal(site.operator.role)
              ? `Reviewed by ${site.operator.name}, ${site.operator.role} at ${site.name}`
              : `Reviewed by the ${site.name} team`}{" "}
            &bull; Last reviewed {reviewed}
          </p>

          {/* Direct answer first */}
          <div className="mt-5 rounded-lg border-l-4 border-brand bg-brand-light p-5">
            <p className="text-gray-800">{g.answer}</p>
          </div>

          {editorial && <><div className="mt-4 flex flex-wrap gap-4 items-center"><Link href="/quote/" className="rounded-md bg-cta px-5 py-3 font-bold text-white">Get a moving quote</Link><CallLink where="editorial_guide_top" className="font-bold text-brand-dark">Call {site.phoneDisplay}</CallLink></div><figure className="mt-6"><Image src={editorial.image} width={editorial.width} height={editorial.height} alt={editorial.alt} className="rounded-lg w-full h-auto" sizes="(max-width: 1023px) 100vw, 66vw" /><figcaption className="mt-2 text-xs text-gray-600">Photo: <a href={editorial.photoSource}>{editorial.credit}</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a> · resized and converted to WebP.</figcaption></figure></>}
          {/* Contents */}
          {g.sections.length > 1 && (
            <nav aria-label="On this page" className="mt-6 rounded-lg border border-gray-200 p-4">
              <p className="text-sm font-bold text-gray-900">On This Page</p>
              <ul className="mt-2 space-y-1 text-sm">
                {g.sections.map((s, i) => (
                  <li key={s.h2}>
                    <a href={`#s${i}`} className="text-brand hover:text-brand-dark">
                      {s.h2}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {g.sections.map((s, i) => (
            <section key={s.h2} id={`s${i}`} className="mt-8 scroll-mt-24">
              <h2 className="text-xl font-bold text-gray-900">{s.h2}</h2>
              {s.body.map((p, j) => (
                <RichText key={j} className="mt-3 text-gray-700" text={p} />
              ))}
              {s.bullets && (
                <ul className="mt-3 space-y-2 text-gray-700">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span aria-hidden className="font-bold text-brand">
                        &#10003;
                      </span>
                      <RichText text={b} />
                    </li>
                  ))}
                </ul>
              )}
              {s.outro?.map((p, j) => (
                <RichText key={j} className="mt-3 text-gray-700" text={p} />
              ))}
            </section>
          ))}

          {g.sources && g.sources.length > 0 && (
            <section className="mt-10">
              <h2 className="text-lg font-bold text-gray-900">Useful Links</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {g.sources.map((src) => (
                  <li key={src.href}>
                    <a
                      href={src.href}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="font-semibold text-brand hover:text-brand-dark"
                    >
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-10 rounded-lg border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-lg font-bold text-gray-900">Related</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {[...g.related,...editorialGuides.filter(e=>e.older.includes(g.slug)).map(e=>({label:e.h1,href:`/moving-guides/${e.slug}/`}))].map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="font-semibold text-brand hover:text-brand-dark">
                    {r.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/moving-guides/" className="font-semibold text-brand hover:text-brand-dark">
                  All moving guides
                </Link>
              </li>
            </ul>
          </section>

          <div className="mt-8 rounded-lg bg-brand p-6 text-center">
            <p className="text-lg font-bold text-white">Ready for a Quote on Your Manchester Move?</p>
            <div className="mt-3 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/quote/"
                className="rounded-md bg-cta px-6 py-3 font-bold text-white hover:bg-cta-dark"
              >
                Get a Quote
              </Link>
              <CallLink where="guide_cta" className="rounded-md border-2 border-white/70 px-6 py-3 font-bold text-white hover:bg-white hover:text-gray-900">
            Call {site.phoneDisplay}
          </CallLink>
            </div>
          </div>
        </article>

        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-24 rounded-lg border border-gray-200 bg-white p-5">
            <h2 className="text-base font-bold text-gray-900">Popular Guides</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {guides
                .filter((o) => o.slug !== g.slug)
                .slice(0, 4)
                .map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/moving-guides/${o.slug}/`}
                      className="text-brand hover:text-brand-dark"
                    >
                      {o.h1}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </aside>
      </div>

      {g.faqs && <Faq faqs={g.faqs} />}
      <Cta label="Get Help With Your Move" />
    </>
  );
}
