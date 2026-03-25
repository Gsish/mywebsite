import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";

const MotionDiv = motion.div;
const MotionH2 = motion.h2;

function Tag({ label }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full border border-black/10 bg-white/70 backdrop-blur text-xs font-medium text-neutral-700 shadow-sm">
      {label}
    </span>
  );
}

export default function Projects() {
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    setReduceMotion(Boolean(mq?.matches));
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries?.[0]?.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  const projects = useMemo(
    () => [
      {
        title: "AI-Powered ARGO Oceanographic Data Explorer",
        dates: "Present",
        tags: ["Python", "RAG", "React.js", "PostgreSQL", "FAISS"],
        liveUrl: "https://argofoat.com",
        highlights: [
          "Built conversational AI to query ARGO float data using RAG pipelines with multimodal LLMs",
          "Engineered ETL pipeline converting NetCDF oceanographic data to PostgreSQL and FAISS vector database",
          "Developed React.js dashboard with geospatial visualizations enabling natural language oceanographic queries",
        ],
      },
      {
        title: "Connectree – Real-Time P2P Chat & Debate Platform",
        dates: "Present",
        tags: ["WebSockets", "Redis", "MongoDB", "Golang"],
        liveUrl: "https://connectree.space",
        highlights: [
          "Built a real-time anonymous P2P chat and debate system with time-limited 3-minute conversations",
          "Implemented WebSocket-based matchmaking with Redis-backed waiting queues and room expiration",
          "Engineered debate rooms supporting multiple users with live message fan-out and Redis persistence",
        ],
      },
      {
        title: "Perplexity-Style AI Search Engine",
        dates: "Present",
        tags: ["Python", "LangChain", "RAG", "Web Scraping"],
        liveUrl: null,
        highlights: [
          "Developed AI-powered search engine with real-time web scraping and citation tracking using RAG architecture",
          "Integrated multiple LLM models with source verification for accurate deep research capabilities",
        ],
      },
      {
        title: "Music Recommendation System",
        dates: "Sep 2024",
        tags: ["Python", "Machine Learning", "Scikit-learn", "Django"],
        liveUrl: null,
        highlights: [
          "Built content-based recommender using cosine similarity with PCA dimensionality reduction",
        ],
      },
    ],
    []
  );

  return (
    <section
      ref={rootRef}
      id="projects"
      className="relative w-full overflow-hidden bg-gradient-to-l from-[oklch(90.1%_0.076_70.697)] via-orange-50 to-white"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <MotionH2
            initial={{ opacity: 0, y: 14 }}
            animate={visible || reduceMotion ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
          >
            Projects
          </MotionH2>
          <p className="mt-3 text-sm sm:text-base text-neutral-700">
            Selected work focused on RAG, real-time systems, and production-ready engineering.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projects.map((p, idx) => {
            const delay = idx * 0.07;
            const isStatic = reduceMotion || !visible;

            return (
              <MotionDiv
                key={p.title}
                initial={{ opacity: 0, y: 18, scale: 0.99 }}
                animate={isStatic ? undefined : { opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay, ease: "easeOut" }}
                className="bg-white/80 backdrop-blur border border-black/5 shadow-sm rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-mono text-neutral-600">
                        {p.dates}
                      </span>
                      {p.liveUrl ? (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-semibold text-orange-700 hover:underline"
                        >
                          Live →
                        </a>
                      ) : null}
                    </div>
                    <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Tag key={t} label={t} />
                  ))}
                </div>

                <ul className="mt-4 space-y-2">
                  {p.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-2 text-sm text-gray-700 leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-500/70 flex-none" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </MotionDiv>
            );
          })}
        </div>
      </div>
    </section>
  );
}

