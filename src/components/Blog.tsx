import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BLOG_COMING_SOON, BLOG_POSTS, getPost, type BlogBlock, type BlogPost } from "../data/blog";
import { SECTION } from "../config/site";
import { EASE, cn, scrollToId } from "../lib/utils";
import BookButton from "./ui/BookButton";
import Reveal from "./ui/Reveal";
import { Section, SectionHeader } from "./ui/Section";

function Block({ block }: { block: BlogBlock }) {
  if (block.type === "h2") {
    return (
      <h2 className="display mt-14 text-[clamp(1.6rem,3.2vw,2.4rem)] first:mt-0">{block.text}</h2>
    );
  }
  if (block.type === "h3") {
    return (
      <h3 className="mt-8 font-display text-[20px] font-medium tracking-[-0.01em] text-fg md:text-[22px]">
        {block.text}
      </h3>
    );
  }
  if (block.type === "quote") {
    return (
      <blockquote className="my-8 border-l-2 border-ice/50 pl-5 font-display text-[20px] font-medium leading-snug tracking-[-0.01em] text-fg md:text-[24px]">
        {block.text}
      </blockquote>
    );
  }
  if (block.type === "ul") {
    return (
      <ul className="my-5 space-y-2.5 pl-1">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3 text-[17px] leading-relaxed text-mute">
            <span className="mt-2.5 h-1 w-1 shrink-0 bg-ice" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === "image") {
    return (
      <figure className="my-10 overflow-hidden border border-line">
        <img src={block.src} alt={block.alt} className="aspect-video w-full object-cover" />
      </figure>
    );
  }
  return <p className="my-4 text-[17px] leading-relaxed text-mute md:text-[18px]">{block.text}</p>;
}

function Article({ post, onBack }: { post: BlogPost; onBack: () => void }) {
  useEffect(() => {
    scrollToId(SECTION.blog);
  }, []);

  return (
    <article className="shell max-w-3xl pb-8 pt-4">
      <button
        onClick={onBack}
        className="label mb-8 flex items-center gap-3 text-mute transition-colors hover:text-fg"
      >
        <span aria-hidden>←</span>
        BACK TO BLOG
      </button>

      <div className="label mb-4 flex flex-wrap items-center gap-3">
        <span className="text-ice">{post.eyebrow}</span>
        <span className="h-px w-8 bg-line-strong" />
        <span>{post.date}</span>
        <span className="text-dim">·</span>
        <span>{post.readTime}</span>
      </div>

      <h1 className="display text-[clamp(2rem,4.6vw,3.4rem)] text-balance">{post.title}</h1>
      <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-mute">{post.excerpt}</p>

      <div className="mt-10 overflow-hidden border border-line-strong">
        <img src={post.cover} alt="" className="aspect-video w-full object-cover" />
      </div>

      <div className="mt-12">
        {post.body.map((b, i) => (
          <Block key={i} block={b} />
        ))}
      </div>

      <div className="mt-16 border border-line bg-r1 p-7 md:p-10">
        <div className="label-xs mb-4 text-ice">BUILD YOUR DIGITAL TWIN</div>
        <h3 className="font-display text-[clamp(1.5rem,3vw,2.1rem)] font-medium tracking-[-0.02em]">
          See what your expertise could look like as always-on authority.
        </h3>
        <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-mute">
          Book a private demonstration. We will look at your current digital presence, identify the
          authority gaps, and show you what the system could look like using your own expertise.
        </p>
        <BookButton size="lg" arrow className="mt-7" />
      </div>
    </article>
  );
}

function Tile({
  post,
  onOpen,
}: {
  post: BlogPost;
  onOpen: () => void;
}) {
  return (
    <button
      onClick={onOpen}
      className="group relative w-[240px] shrink-0 snap-start text-left sm:w-[280px] md:w-[320px]"
    >
      <div className="relative aspect-video overflow-hidden border border-line bg-r2 transition-all duration-500 group-hover:border-ice/50 group-hover:shadow-[0_20px_50px_-20px_rgba(185,217,255,0.25)]">
        <img
          src={post.cover}
          alt=""
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/20 to-transparent opacity-90" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="label-xs mb-1.5 text-ice">{post.eyebrow}</div>
          <div className="line-clamp-2 font-display text-[15px] font-medium leading-snug tracking-[-0.01em] text-fg sm:text-[16px]">
            {post.title}
          </div>
        </div>
      </div>
      <div className="label-xs mt-3 flex items-center gap-2 text-dim transition-colors group-hover:text-mute">
        <span>{post.readTime}</span>
        <span aria-hidden>→</span>
      </div>
    </button>
  );
}

function ComingSoonTile({ index }: { index: number }) {
  return (
    <div className="w-[240px] shrink-0 snap-start sm:w-[280px] md:w-[320px]" aria-hidden>
      <div className="relative flex aspect-video items-end border border-dashed border-line bg-r1/60 p-4">
        <div className="grid-bg-sm absolute inset-0 opacity-40" />
        <div className="relative">
          <div className="label-xs text-dim">EPISODE 0{index + 2}</div>
          <div className="mt-1 font-display text-[15px] font-medium text-mute/70">Coming soon</div>
        </div>
      </div>
    </div>
  );
}

export default function Blog() {
  const [slug, setSlug] = useState<string | null>(null);
  const post = slug ? getPost(slug) : null;

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash.startsWith("blog/")) {
        const s = hash.slice(5);
        setSlug(getPost(s) ? s : null);
      } else if (hash === SECTION.blog || hash === "") {
        // keep article if user only scrolled; clear only when explicitly on #blog without slug
        if (hash === SECTION.blog) setSlug(null);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const openPost = (next: string) => {
    setSlug(next);
    window.history.replaceState(null, "", `#blog/${next}`);
    scrollToId(SECTION.blog);
  };

  const closePost = () => {
    setSlug(null);
    window.history.replaceState(null, "", `#${SECTION.blog}`);
    scrollToId(SECTION.blog);
  };

  return (
    <Section id={SECTION.blog} tone="raised" className={cn(post && "bg-base")}>
      <AnimatePresence mode="wait">
        {post ? (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <Article post={post} onBack={closePost} />
          </motion.div>
        ) : (
          <motion.div
            key="shelf"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="shell">
              <SectionHeader
                eyebrow="BLOG"
                title="AUTHORITY NOTES."
                sub="Short pieces on business broker marketing, Digital Twins and why sellers trust some brokers before the first call."
              />
            </div>

            <Reveal>
              <div className="relative">
                <div className="shell mb-4 flex items-end justify-between gap-4">
                  <div className="label-xs text-fg">SERIES · BUSINESS BROKER AUTHORITY</div>
                  <div className="label-xs hidden text-dim sm:block">SCROLL →</div>
                </div>
                <div className="overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <div className="shell flex snap-x snap-mandatory gap-4 pr-8 md:gap-5">
                    {BLOG_POSTS.map((p) => (
                      <Tile key={p.slug} post={p} onOpen={() => openPost(p.slug)} />
                    ))}
                    {Array.from({ length: BLOG_COMING_SOON }).map((_, i) => (
                      <ComingSoonTile key={i} index={i} />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
