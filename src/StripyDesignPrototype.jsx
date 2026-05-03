"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const placeholderImages = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=80",
];

const testVideo = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

const toImageMedia = (src, alt = "Project image") => ({ type: "image", src, alt });
const toVideoMedia = (src, poster, alt = "Project video") => ({ type: "video", src, poster, alt });

const placeholderMedia = placeholderImages.map((image, index) =>
  toImageMedia(image, `Project image ${index + 1}`)
);

const projects = [
  {
    title: "Brand Systems",
    short: "Brand",
    label: "Identity / Guidelines / Art Direction",
    year: "2026",
    mediaType: "image",
    image:
      "linear-gradient(135deg, rgba(10,10,10,.15), rgba(10,10,10,.55)), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')",
    description:
      "A flexible visual identity system built around rhythm, restraint and clear brand architecture. The section opens from its slice, keeping the project order intact while revealing the full project world.",
    contentMedia: placeholderMedia.slice(0, 4),
    galleryTitle: "Identity system details",
    galleryText:
      "A closer look at the visual system, from core brand elements through to layout rhythm, campaign usage and supporting applications.",
    galleryMedia: [
      placeholderMedia[4],
      toVideoMedia(testVideo, placeholderImages[5], "Identity system motion test"),
      placeholderMedia[6],
      placeholderMedia[7],
    ],
  },
  {
    title: "Packaging",
    short: "Pack",
    label: "Beauty / Wellness / Retail Product",
    year: "2025",
    mediaType: "image",
    image:
      "linear-gradient(135deg, rgba(10,10,10,.18), rgba(10,10,10,.55)), url('https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1800&q=80')",
    description:
      "Packaging that balances shelf impact, commercial clarity and a refined design language. The imagery, type and supporting content can scroll below the opening image moment.",
    contentMedia: [
      placeholderMedia[1],
      placeholderMedia[2],
      toVideoMedia(testVideo, placeholderImages[3], "Packaging motion detail"),
      placeholderMedia[4],
    ],
    galleryTitle: "Packaging range detail",
    galleryText:
      "A swipeable view of pack hierarchy, finish, format and supporting retail moments within the wider range system.",
    galleryMedia: placeholderMedia.slice(0, 4),
  },
  {
    title: "Campaign Direction",
    short: "Campaign",
    label: "Shoot Concepts / Styling / Set Language",
    year: "2025",
    mediaType: "video",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    fallbackImage:
      "linear-gradient(135deg, rgba(10,10,10,.15), rgba(10,10,10,.5)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80')",
    description:
      "Creative direction shaped through mood, movement, lighting and considered storytelling. The opening section behaves like a full-bleed campaign landing panel.",
    contentMedia: [
      placeholderMedia[2],
      toVideoMedia(testVideo, placeholderImages[3], "Campaign detail video"),
      placeholderMedia[4],
      placeholderMedia[5],
    ],
    galleryTitle: "Campaign sequence",
    galleryText:
      "A swipeable edit showing how the campaign can move from hero image to motion, detail, set language and product-focused frames.",
    galleryMedia: [
      placeholderMedia[4],
      placeholderMedia[5],
      toVideoMedia(testVideo, placeholderImages[6], "Campaign gallery video"),
      placeholderMedia[7],
    ],
  },
  {
    title: "Digital Design",
    short: "Digital",
    label: "Web / EDM / Social / Content Systems",
    year: "2024",
    mediaType: "image",
    image:
      "linear-gradient(135deg, rgba(10,10,10,.15), rgba(10,10,10,.62)), url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=80')",
    description:
      "Digital experiences designed with calm structure, clear sequencing and a simple customer path. Each project can contain long-form content beneath the hero image.",
    contentMedia: placeholderMedia.slice(3, 7),
    galleryTitle: "Digital content flow",
    galleryText:
      "A horizontal module for showing page sequences, EDM blocks, social frames or interaction states with a short explanatory note below.",
    galleryMedia: [
      placeholderMedia[0],
      toVideoMedia(testVideo, placeholderImages[1], "Digital design motion"),
      placeholderMedia[2],
      placeholderMedia[3],
    ],
  },
  {
    title: "Product Development",
    short: "Product",
    label: "Range / Sourcing / Commercial Product",
    year: "2023",
    mediaType: "image",
    image:
      "linear-gradient(135deg, rgba(10,10,10,.15), rgba(10,10,10,.58)), url('https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1800&q=80')",
    description:
      "End-to-end product thinking across concept, range architecture, supplier briefing and launch. The closed state becomes a narrow sliver of the project image.",
    contentMedia: [
      placeholderMedia[4],
      placeholderMedia[5],
      placeholderMedia[6],
      toVideoMedia(testVideo, placeholderImages[7], "Product development motion"),
    ],
    galleryTitle: "Product development story",
    galleryText:
      "A swipeable section for development steps, range architecture, supplier references, packaging mock-ups or launch assets.",
    galleryMedia: placeholderMedia.slice(0, 4),
  },
];

const smoothEase = [0.83, 0, 0.17, 1];
const headerHeight = 40;
const closedSliceWidth = 26;
const openSectionWidth = `calc(100vw - ${closedSliceWidth * (projects.length - 1)}px)`;
const infoPanelWidth = `calc(100vw - ${closedSliceWidth * projects.length}px)`;

function hasValidMedia(project) {
  if (project.mediaType === "video") return Boolean(project.video && project.fallbackImage);
  return Boolean(project.image);
}

const dataChecks = {
  hasProjects: projects.length > 0,
  everyProjectHasTitle: projects.every((project) => Boolean(project.title && project.short)),
  everyProjectHasValidMedia: projects.every(hasValidMedia),
  everyProjectHasContentMedia: projects.every(
    (project) => Array.isArray(project.contentMedia) && project.contentMedia.length > 0
  ),
  everyProjectHasGalleryMedia: projects.every(
    (project) => Array.isArray(project.galleryMedia) && project.galleryMedia.length > 0
  ),
  campaignUsesVideo: projects.some(
    (project) => project.title === "Campaign Direction" && project.mediaType === "video" && Boolean(project.video)
  ),
  hasVideoInContentModules: projects.some(
    (project) =>
      project.contentMedia.some((item) => item.type === "video") ||
      project.galleryMedia.some((item) => item.type === "video")
  ),
};

function ProjectBackground({ project }) {
  if (project.mediaType === "video") {
    return (
      <>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: project.fallbackImage }}
        />
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={project.video}
          poster={project.fallbackImage}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </>
    );
  }

  return (
    <motion.div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: project.image }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.08, ease: smoothEase }}
    />
  );
}

function MediaItem({ item, className = "", label }) {
  if (item.type === "video") {
    return (
      <div className="relative overflow-hidden bg-[#ddd]">
        <video
          src={item.src}
          poster={item.poster}
          className={className}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={item.alt}
        />
        {label && (
          <div className="absolute top-5 left-5 rounded-full bg-white/80 px-4 py-2 text-[10px] uppercase tracking-[0.22em]">
            {label} · Video
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-[#ddd]">
      <img src={item.src} alt={item.alt} className={className} />
      {label && (
        <div className="absolute top-5 left-5 rounded-full bg-white/80 px-4 py-2 text-[10px] uppercase tracking-[0.22em]">
          {label}
        </div>
      )}
    </div>
  );
}

function ImageStack({ media }) {
  return (
    <div className="space-y-8 mb-20">
      {media.map((item, index) => (
        <MediaItem
          key={`${item.src}-${index}`}
          item={item}
          label={`Detail ${index + 1}`}
          className="w-full h-auto min-h-[420px] md:min-h-[560px] object-cover"
        />
      ))}
    </div>
  );
}

function SwipeGallery({ title, text, media }) {
  return (
    <section className="border-t border-black/10 pt-12">
      <div className="mb-8 max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.28em] mb-4">Swipe gallery</p>
        <h2 className="text-4xl md:text-6xl font-medium tracking-[-0.055em] leading-[0.95] mb-5">
          {title}
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-black/65">{text}</p>
      </div>

      <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-8 -mx-8 md:-mx-16 lg:-mx-24 px-8 md:px-16 lg:px-24">
        {media.map((item, index) => (
          <figure
            key={`${item.src}-gallery-${index}`}
            className="snap-start shrink-0 w-[76vw] md:w-[42vw] lg:w-[34vw]"
          >
            <MediaItem
              item={item}
              className="w-full aspect-[4/5] object-cover bg-[#ddd]"
            />
            <figcaption className="mt-4 text-[11px] uppercase tracking-[0.22em] text-black/55">
              {String(index + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")}
              {item.type === "video" ? " · Video" : " · Image"}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function InfoPage({ type }) {
  const isAbout = type === "about";

  return (
    <motion.div
      key={type}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 18 }}
      transition={{ duration: 0.7, delay: 0.15, ease: smoothEase }}
      className="absolute inset-0 flex items-center px-10 md:px-20 lg:px-28"
    >
      <div className="max-w-2xl text-[#111]">
        <p className="text-[11px] uppercase tracking-[0.28em] mb-8">
          {isAbout ? "About" : "Contact"}
        </p>
        <h1 className="text-5xl md:text-7xl font-medium tracking-[-0.06em] leading-[0.92] mb-8">
          {isAbout ? "Design with rhythm, restraint and purpose." : "Let’s talk about the next project."}
        </h1>
        {isAbout ? (
          <p className="text-lg md:text-xl leading-relaxed text-black/70">
            Stripy Design is a creative studio working across brand systems, campaign direction,
            packaging, digital design and product development. The work is simple, considered and
            built around clear visual impact.
          </p>
        ) : (
          <div className="space-y-3 text-lg md:text-xl text-black/70">
            <p>hello@stripydesign.com</p>
            <p>Melbourne, Australia</p>
            <p>@stripydesign</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function StripyDesignPrototype() {
  const [active, setActive] = useState(null);
  const [labelsVisible, setLabelsVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [page, setPage] = useState("projects");
  const [pendingInfoPage, setPendingInfoPage] = useState(null);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    setActive(null);
    setLabelsVisible(false);
    setTextVisible(false);
    setPage("projects");
    setPendingInfoPage(null);

    const labelTimer = window.setTimeout(() => setLabelsVisible(true), 1450);
    const openTimer = window.setTimeout(() => setActive(0), 2050);

    return () => {
      window.clearTimeout(labelTimer);
      window.clearTimeout(openTimer);
    };
  }, [resetKey]);

  useEffect(() => {
    setTextVisible(false);
    if (active === null) return undefined;

    const textTimer = window.setTimeout(() => setTextVisible(true), 920);
    return () => window.clearTimeout(textTimer);
  }, [active]);

  const selectProject = (index) => {
    setPage("projects");
    setPendingInfoPage(null);
    if (index === active) return;
    setActive(index);
  };

  const openInfoPage = (nextPage) => {
    setTextVisible(false);
    setPendingInfoPage(nextPage);
    setPage("closing");

    window.setTimeout(() => {
      setActive(null);
    }, 40);

    window.setTimeout(() => {
      setLabelsVisible(true);
      setPage(nextPage);
      setPendingInfoPage(null);
    }, 1180);
  };

  const restartIntro = () => {
    setResetKey((key) => key + 1);
  };

  return (
    <div className="min-h-screen bg-[#f8f6f1] text-[#111] overflow-hidden">
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: smoothEase }}
        className="fixed top-0 left-0 right-0 z-50 h-[40px] bg-white text-[#111] border-b border-black/10 flex items-center justify-between px-6 md:px-10"
      >
        <button
          onClick={restartIntro}
          className="text-xl md:text-2xl font-medium tracking-tight hover:opacity-55 transition"
          type="button"
        >
          stripy
        </button>
        <nav className="flex gap-7 md:gap-10 text-[11px] uppercase tracking-[0.24em]">
          <button onClick={() => openInfoPage("about")} className="hover:opacity-50 transition" type="button">
            About
          </button>
          <button onClick={() => openInfoPage("contact")} className="hover:opacity-50 transition" type="button">
            Contact
          </button>
        </nav>
      </motion.header>

      <main
        key={`main-${resetKey}`}
        className="w-screen flex flex-row overflow-hidden bg-[#f8f6f1]"
        style={{ height: `calc(100vh - ${headerHeight}px)`, marginTop: headerHeight }}
      >
        {projects.map((project, index) => {
          const isActive = active === index;

          return (
            <motion.section
              key={`${resetKey}-${project.title}`}
              onClick={() => selectProject(index)}
              initial={{ y: "108%", width: closedSliceWidth }}
              animate={{
                y: 0,
                width: isActive ? openSectionWidth : closedSliceWidth,
              }}
              transition={{
                y: {
                  duration: 0.95,
                  delay: 0.45 + index * 0.09,
                  ease: smoothEase,
                },
                width: {
                  duration: 1.08,
                  ease: smoothEase,
                },
              }}
              className="relative h-full shrink-0 overflow-hidden border-r border-white/25 cursor-pointer bg-[#111]"
            >
              <ProjectBackground project={project} />

              <motion.div
                className="absolute inset-0 bg-black"
                animate={{ opacity: isActive ? 0.18 : 0.38 }}
                transition={{ duration: 0.8, ease: smoothEase }}
              />

              {!isActive && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: labelsVisible ? 1 : 0 }}
                  transition={{ duration: 0.55, ease: smoothEase }}
                  className="relative z-20 h-full flex items-center justify-center"
                >
                  <span className="-rotate-90 whitespace-nowrap text-[10px] uppercase tracking-[0.32em] text-white/92">
                    {project.short}
                  </span>
                </motion.div>
              )}

              <AnimatePresence mode="wait">
                {isActive && (
                  <motion.div
                    key={`${project.title}-content`}
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="relative z-30 h-full overflow-y-auto"
                  >
                    <div className="min-h-full flex flex-col justify-end px-8 md:px-16 lg:px-24 pb-16 md:pb-24 pt-20 text-white">
                      <AnimatePresence>
                        {textVisible && (
                          <motion.div
                            key="text"
                            initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                            transition={{ duration: 0.75, ease: smoothEase }}
                          >
                            <p className="text-[11px] uppercase tracking-[0.28em] mb-6 text-white/80">
                              {project.label} · {project.year}
                            </p>
                            <h1 className="text-6xl md:text-8xl lg:text-9xl font-medium tracking-[-0.075em] leading-[0.86] max-w-5xl mb-8">
                              {project.title}
                            </h1>
                            <p className="text-lg md:text-2xl leading-relaxed max-w-2xl text-white/88">
                              {project.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="bg-[#f7f3ed] text-[#111] px-8 md:px-16 lg:px-24 py-16 md:py-24">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
                        <div>
                          <h3 className="text-xs uppercase tracking-[0.24em] mb-4">Role</h3>
                          <p className="text-base leading-relaxed">
                            Creative direction, visual system, design development and final presentation.
                          </p>
                        </div>
                        <div>
                          <h3 className="text-xs uppercase tracking-[0.24em] mb-4">Approach</h3>
                          <p className="text-base leading-relaxed">
                            A simple, image-led structure that opens from the slice and then lets the project story unfold vertically.
                          </p>
                        </div>
                        <div>
                          <h3 className="text-xs uppercase tracking-[0.24em] mb-4">Outcome</h3>
                          <p className="text-base leading-relaxed">
                            A clean project experience with enough movement to feel memorable, but not distracting.
                          </p>
                        </div>
                      </div>

                      <ImageStack media={project.contentMedia} />

                      <SwipeGallery
                        title={project.galleryTitle}
                        text={project.galleryText}
                        media={project.galleryMedia}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          );
        })}

        <AnimatePresence>
          {active === null && (
            <motion.div
              initial={{ opacity: 0, width: infoPanelWidth }}
              animate={{ opacity: 1, width: infoPanelWidth }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 1.08, ease: smoothEase }}
              className="h-full bg-[#f8f6f1] relative"
            >
              <AnimatePresence mode="wait">
                {page === "about" && active === null && <InfoPage type="about" />}
                {page === "contact" && active === null && <InfoPage type="contact" />}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <div className="hidden" aria-hidden="true">
        {JSON.stringify(dataChecks)}
      </div>
    </div>
  );
}
