import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

/* ---------------- WordsPullUp ---------------- */
interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  style?: React.CSSProperties;
}

export const WordsPullUp = ({ text, className = "", showAsterisk = false, style }: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-block"
            style={{ marginRight: isLast ? 0 : "0.25em" }}
          >
            {word}
            {showAsterisk && isLast && (
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
            )}
          </motion.span>
        );
      })}
    </div>
  );
};

/* ---------------- WordsPullUpMultiStyle ---------------- */
interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
  style?: React.CSSProperties;
}

export const WordsPullUpMultiStyle = ({ segments, className = "", style }: WordsPullUpMultiStyleProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const words: { word: string; className?: string }[] = [];
  segments.forEach((seg) => {
    seg.text.split(" ").forEach((w) => {
      if (w) words.push({ word: w, className: seg.className });
    });
  });

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`} style={style}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-block ${w.className ?? ""}`}
          style={{ marginRight: "0.25em" }}
        >
          {w.word}
        </motion.span>
      ))}
    </div>
  );
};

/* ---------------- Kodex Hero ---------------- */
export interface KodexHeroProps {
  ctaHref?: string;
  ctaLabel?: string;
  className?: string;
}

const PrismaHero = ({
  ctaHref = "#contact-form",
  ctaLabel = "Start a project",
  className = "",
}: KodexHeroProps) => {
  return (
    <section className={`w-full px-4 pt-6 sm:px-6 md:px-10 ${className}`}>
      <div className="relative h-[540px] w-full overflow-hidden rounded-2xl border border-line bg-[#14131A] shadow-md sm:h-[620px] md:rounded-[2rem] lg:h-[680px]">
        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-85"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
        />

        {/* Subtle violet & warm stone vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 25%, rgba(104, 66, 226, 0.25), transparent 55%), linear-gradient(180deg, rgba(15,15,16,0.28) 0%, rgba(15,15,16,0.18) 45%, rgba(15,15,16,0.78) 100%)",
          }}
        />

        {/* Top badge */}
        <div className="absolute top-5 left-5 z-10 sm:top-7 sm:left-8">
          <span className="inline-flex h-8 items-center gap-2 rounded-pill border border-white/20 bg-black/40 px-3.5 font-mono text-[11px] tracking-[0.12em] text-[#F7F6F3] uppercase backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFF]" aria-hidden="true" />
            OpenKodex Studio
          </span>
        </div>

        {/* Hero content */}
        <div className="absolute right-0 bottom-0 left-0 px-5 pb-5 sm:px-8 sm:pb-8 md:px-12 md:pb-10">
          <div className="grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 lg:col-span-8">
              <h2
                className="font-semibold leading-[0.86] tracking-[-0.06em] text-[22vw] sm:text-[18vw] lg:text-[13vw]"
                style={{ color: "#F7F6F3" }}
              >
                <WordsPullUp text="Kodex" showAsterisk />
              </h2>
            </div>

            <div className="col-span-12 flex flex-col gap-5 pb-2 lg:col-span-4 lg:pb-4">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm leading-relaxed text-[#F7F6F3]/85 sm:text-base"
              >
                OpenKodex designs, builds and connects websites, custom software,
                AI workflows and creative media for businesses ready to move forward.
              </motion.p>

              <motion.a
                href={ctaHref}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group inline-flex items-center gap-3 self-start rounded-full bg-[#F7F6F3] py-1.5 pr-1.5 pl-5 text-sm font-semibold text-[#0F0F10] transition-all hover:gap-4 hover:bg-white sm:text-base"
              >
                <span>{ctaLabel}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6842E2] transition-transform group-hover:scale-105 sm:h-10 sm:w-10">
                  <ArrowRight className="h-4 w-4 text-white" aria-hidden="true" />
                </span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { PrismaHero, PrismaHero as KodexHero };
export default PrismaHero;
