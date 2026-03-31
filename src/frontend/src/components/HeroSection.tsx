import { motion } from "motion/react";

const circleNodes1 = [
  { x: 200, y: 200 },
  { x: 400, y: 200 },
  { x: 600, y: 300 },
  { x: 700, y: 300 },
  { x: 900, y: 150 },
];

const circleNodes2 = [
  { x: 150, y: 600 },
  { x: 350, y: 500 },
  { x: 550, y: 550 },
  { x: 800, y: 450 },
];

// Pre-computed grid dots
const gridDots = Array.from({ length: 12 }, (_, r) =>
  Array.from({ length: 8 }, (_, c) => ({
    id: `dot-${r}-${c}`,
    cx: r * 110 + 50,
    cy: c * 110 + 50,
  })),
).flat();

export function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#000000" }}
    >
      {/* Circuit/tech background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-10"
          viewBox="0 0 1200 800"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.84 0.19 145)" />
              <stop offset="100%" stopColor="oklch(0.76 0.12 200)" />
            </linearGradient>
          </defs>
          <path
            d="M0,400 L200,400 L200,200 L400,200 L400,300 L600,300"
            stroke="url(#g1)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M600,300 L700,300 L700,150 L900,150 L900,250 L1200,250"
            stroke="url(#g1)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M0,600 L150,600 L150,500 L350,500 L350,550 L550,550 L550,450 L800,450"
            stroke="url(#g1)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M800,450 L950,450 L950,600 L1200,600"
            stroke="url(#g1)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M100,0 L100,100 L300,100 L300,250"
            stroke="url(#g1)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M1100,0 L1100,120 L900,120 L900,150"
            stroke="url(#g1)"
            strokeWidth="1"
            fill="none"
          />
          {circleNodes1.map((node) => (
            <circle
              key={`n1-${node.x}-${node.y}`}
              cx={node.x}
              cy={node.y}
              r="4"
              fill="oklch(0.84 0.19 145)"
              opacity="0.8"
            />
          ))}
          {circleNodes2.map((node) => (
            <circle
              key={`n2-${node.x}-${node.y}`}
              cx={node.x}
              cy={node.y}
              r="3"
              fill="oklch(0.76 0.12 200)"
              opacity="0.7"
            />
          ))}
          {gridDots.map((dot) => (
            <circle
              key={dot.id}
              cx={dot.cx}
              cy={dot.cy}
              r="1.5"
              fill="white"
              opacity="0.15"
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-24 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs sm:text-sm text-white/80 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-brand-neon-green animate-pulse" />
          Official Partnership Announcement
        </motion.div>

        {/* Headline — SEO h1, size-capped for all screens */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold uppercase leading-tight mb-4"
        >
          <span className="text-brand-orange block">
            Padma Online Group × Zibo Play
          </span>
          <span className="text-white block mt-1">
            Empowering Digital Entertainment
          </span>
          <span className="text-white block">in Bangladesh</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-sm sm:text-base md:text-lg text-white/70 mb-10 max-w-xl mx-auto leading-relaxed"
        >
          Bangladesh's Leading IT Experts Partner with Premier OTT Platform
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => handleScroll("#our-vision")}
            data-ocid="hero.explore.button"
            className="w-full sm:w-auto px-8 py-3 bg-brand-orange text-white font-semibold rounded-full hover:opacity-90 transition-opacity shadow-lg text-sm sm:text-base"
          >
            Explore the Collaboration
          </button>
          <button
            type="button"
            onClick={() => handleScroll("#services")}
            data-ocid="hero.learn-more.button"
            className="w-full sm:w-auto px-8 py-3 bg-transparent border border-white/50 text-white font-semibold rounded-full hover:bg-white/10 transition-all text-sm sm:text-base"
          >
            Learn More
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-12 flex justify-center"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              className="w-1.5 h-1.5 bg-white/60 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
