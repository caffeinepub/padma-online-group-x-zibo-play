import { motion } from "motion/react";

export function AboutSection() {
  return (
    <section id="our-vision" className="py-20 lg:py-28 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">
            Who We Are
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-white">
            Meet the Partners
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Padma Online Group */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white/5 rounded-2xl border border-white/10 shadow-card p-8 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-1.5 h-14 bg-brand-orange rounded-full" />
                <div>
                  <p className="text-xs font-semibold text-brand-orange uppercase tracking-widest">
                    IT Sector Leader
                  </p>
                  <h3 className="text-xl font-bold text-white">
                    About Padma Online Group
                  </h3>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed mb-6">
                Padma Online Group is Bangladesh's biggest IT expert in the
                digital sector. We provide cutting-edge IT solutions, web
                development, software engineering, digital marketing, and
                technology consultancy services. Our expert team drives digital
                transformation for businesses across Bangladesh and beyond.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Web Development",
                  "Software Engineering",
                  "Digital Marketing",
                  "IT Consultancy",
                ].map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-2 text-sm text-white/70"
                  >
                    <span className="w-2 h-2 rounded-full bg-brand-orange flex-shrink-0" />
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Zibo Play */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-white/5 rounded-2xl border border-white/10 shadow-card-lg p-8 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-1.5 h-14 bg-brand-neon-green rounded-full" />
                <div>
                  <p className="text-xs font-semibold text-brand-neon-green uppercase tracking-widest">
                    OTT Platform BD
                  </p>
                  <h3 className="text-xl font-bold text-white">
                    About Zibo Play
                  </h3>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed mb-6">
                Zibo Play is Bangladesh's premier OTT (Over-The-Top) streaming
                platform, bringing entertainment directly to your screen. Enjoy
                Drama, Movies, Music, and exclusive content with the best
                streaming quality powered by Padma Online Group's technology
                expertise.
              </p>
              {/* Content category chips */}
              <div className="flex flex-wrap gap-2">
                {["Drama", "Movies", "Music", "Live"].map((cat) => (
                  <span
                    key={cat}
                    className="px-4 py-1.5 rounded-full text-xs font-semibold bg-brand-neon-green/20 text-brand-neon-green border border-brand-neon-green/30"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
