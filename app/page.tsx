import Image from "next/image";
import { ArrowUpRight, GithubLogo, LinkedinLogo, InstagramLogo, PenNib, EnvelopeSimple } from "./components/Icons";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { FadeIn } from "./components/FadeIn";
import { About } from "./components/About";
import { fetchRecentPosts, fetchProjects, fetchTalks } from "./lib/graphql";
import { fetchPublications } from "./lib/scholar";
import { extraProjects, extraTalks } from "./lib/extras";
import { HeroQuote } from "./components/Quote";
import type { IPost, IProject, ITalk, TArticle } from "./lib/types";
import { ProjectsSection } from "./components/ProjectsSection";
import { TalksSection } from "./components/TalksSection";
import { ContactForm } from "./components/ContactForm";
import { FooterEgg } from "./components/FooterEgg";

// ─── Blog helpers ──────────────────────────────────────────────────────────────

function unescapeHtml(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&hellip;/g, "…")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”");
}

function stripHtml(html: string): string {
  return unescapeHtml(html.replace(/<[^>]*>/g, "").trim());
}

function estimateReadTime(text: string): string {
  const words = text.split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

// ─── Shared section classes ────────────────────────────────────────────────────

const sectionBase =
  "scroll-mt-16 py-24 md:py-32 border-t border-zinc-200 dark:border-zinc-800";

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function Page() {
  const data = await fetchRecentPosts();
  const blogPosts: IPost[] = data?.posts?.nodes ?? [];

  const pubData = await fetchPublications();
  const articles: TArticle[] = (pubData?.articles ?? []).filter((a) =>
    /^(D Shakeel|Danish Shakeel)/i.test(a.authors)
  );

  const projectData = await fetchProjects();
  const projects: IProject[] = [...(projectData?.projects?.nodes ?? []), ...extraProjects].sort(
    (a, b) => b.date.localeCompare(a.date)
  );

  const talkData = await fetchTalks();
  const talks: ITalk[] = [...extraTalks, ...(talkData?.talks?.nodes ?? [])];

  return (
    <>
      <Nav />
      <HeroQuote>
        <Hero />
      </HeroQuote>

      <main>

        {/* ── Projects ── */}
        <section id="projects" className={sectionBase}>
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-[#303030] dark:text-zinc-50 mb-12 md:mb-16">
                Projects.
              </h2>
              <ProjectsSection projects={projects} />
            </FadeIn>
          </div>
        </section>

        {/* ── Blog ── */}
        <section id="blog" className={sectionBase}>
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <FadeIn>
              <div className="flex items-end justify-between mb-12 md:mb-16">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-[#303030] dark:text-zinc-50">
                  Blog.
                </h2>
                <a
                  href="https://danishshakeel.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group no-underline inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-[#303030] dark:hover:text-zinc-50 transition-colors"
                >
View All
                  <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {blogPosts.map((post) => (
                  <a
                    key={post.date}
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group no-underline block card-lift rounded-2xl overflow-hidden"
                  >
                    {post.featuredImage?.node && (
                      <div className="relative h-56 bg-zinc-100 dark:bg-zinc-800">
                        <Image
                          src={post.featuredImage.node.sourceUrl}
                          alt={post.featuredImage.node.altText || stripHtml(post.title)}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6 md:p-8">
                      <h3 className="text-lg font-bold tracking-tight text-[#303030] dark:text-zinc-50 mb-1 group-hover:opacity-60 transition-opacity">
                        {stripHtml(post.title)}
                      </h3>
                      <p className="text-sm text-zinc-500 mb-3">
                        {estimateReadTime(stripHtml(post.content))}
                      </p>
                      <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                        {stripHtml(post.excerpt)}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── Research ── */}
        <section id="research" className={sectionBase}>
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <FadeIn>
              <div className="flex items-end justify-between mb-12 md:mb-16">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-[#303030] dark:text-zinc-50">
                  Research.
                </h2>
                <a
                  href="https://scholar.google.com/citations?user=QnC8JDQAAAAJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group no-underline inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-[#303030] dark:hover:text-zinc-50 transition-colors"
                >
View Google Scholar
                  <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
              <ul className="flex flex-col">
                {articles.map((article, i) => (
                  <li
                    key={article.citation_id}
                    className={i !== 0 ? "border-t border-zinc-200 dark:border-zinc-800" : ""}
                  >
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group no-underline flex flex-col md:flex-row md:items-center justify-between gap-3 py-7 md:py-8"
                    >
                      <div>
                        <p className="font-semibold text-[#303030] dark:text-zinc-50 group-hover:opacity-60 transition-opacity leading-snug">
                          {article.title}
                        </p>
                        <p className="text-sm text-zinc-500 mt-1.5">
                          {article.authors} &middot; {article.year}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="shrink-0 text-zinc-400 dark:text-zinc-700 group-hover:text-[#303030] dark:group-hover:text-zinc-50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </section>

        {/* ── Talks ── */}
        <section id="talks" className={sectionBase}>
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-[#303030] dark:text-zinc-50 mb-12 md:mb-16">
                Talks.
              </h2>
              <TalksSection talks={talks} />
            </FadeIn>
          </div>
        </section>

        {/* ── About Me ── */}
        <About />

        {/* ── Contact ── */}
        <section id="contact" className={sectionBase}>
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <FadeIn>
              <div className="flex flex-col min-[840px]:flex-row min-[840px]:justify-between gap-12 min-[840px]:gap-20">
                {/* Left: info */}
                <div className="min-[840px]:max-w-md">
                  <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-[#303030] dark:text-zinc-50 leading-[0.95]">
                    Let&apos;s work
                    <br />
                    together.
                  </h2>
                  <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Open to freelance projects, collaborations, and
                    speaking engagements.
                  </p>
                  <a
                    href="mailto:hi@danishshakeel.me"
                    className="no-underline mt-8 inline-flex items-center gap-2 text-xl md:text-2xl font-medium text-[#303030] dark:text-zinc-50 hover:opacity-50 transition-opacity group"
                  >
                    hi@danishshakeel.me
                    <ArrowUpRight
                      size={24}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                  <p className="font-mono text-sm">
                  49.2382° N, 6.9975° E | 33.9349° N, 74.6400° E
                  </p>
                </div>
                {/* Right: form */}
                <div className="min-[840px]:pt-2 min-[840px]:min-w-120 min-[840px]:max-w-xl min-[840px]:flex-1">
                  <ContactForm />
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-zinc-500">
          <FooterEgg />
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/danish17"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#303030] dark:hover:text-zinc-50 transition-colors"
              aria-label="GitHub"
            >
              <GithubLogo size={22} weight="light" />
            </a>
            <a
              href="https://linkedin.com/in/danishshakeel"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#303030] dark:hover:text-zinc-50 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinLogo size={22} weight="light" />
            </a>
            <a
              href="https://instagram.com/iamdanish17"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#303030] dark:hover:text-zinc-50 transition-colors"
              aria-label="Instagram"
            >
              <InstagramLogo size={22} weight="light" />
            </a>
            <a
              href="https://danishshakeel.me"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#303030] dark:hover:text-zinc-50 transition-colors"
              aria-label="Blog"
            >
              <PenNib size={22} weight="light" />
            </a>
            <a
              href="mailto:hi@danishshakeel.me"
              className="hover:text-[#303030] dark:hover:text-zinc-50 transition-colors"
              aria-label="Email"
            >
              <EnvelopeSimple size={22} weight="light" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
