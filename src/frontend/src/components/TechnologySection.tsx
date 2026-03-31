import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

const features = [
  "Advanced CDN Infrastructure",
  "AI-Powered Recommendations",
  "4K Ultra HD Streaming",
  "Multi-device Support",
  "Secure Payment Gateway",
  "24/7 Customer Support",
];

const orbitDots = [
  { deg: 0 },
  { deg: 60 },
  { deg: 120 },
  { deg: 180 },
  { deg: 240 },
  { deg: 300 },
];

export function TechnologySection() {
  return (
    <section id="technology" className="py-20 lg:py-28 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-brand-neon-green text-sm font-semibold uppercase tracking-widest mb-3">
            Technical Excellence
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-white">
            The Future of Digital Entertainment
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Feature list */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-4 bg-white/5 rounded-xl px-5 py-4 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <CheckCircle2
                    size={20}
                    className="text-brand-neon-green flex-shrink-0"
                  />
                  <span className="text-white font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Decorative tech visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80">
              <div
                className="absolute inset-0 rounded-full border-2 border-brand-neon-green/20 animate-spin"
                style={{ animationDuration: "20s" }}
              />
              <div
                className="absolute inset-4 rounded-full border border-brand-orange/20 animate-spin"
                style={{
                  animationDuration: "15s",
                  animationDirection: "reverse",
                }}
              />
              <div
                className="absolute inset-8 rounded-full border border-brand-cyan/20 animate-spin"
                style={{ animationDuration: "10s" }}
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-brand-orange/20 to-brand-neon-green/20 flex items-center justify-center shadow-2xl border border-white/10">
                  <div className="text-center">
                    <div className="text-3xl font-extrabold text-white">4K</div>
                    <div className="text-xs text-white/60 font-medium uppercase tracking-widest">
                      Ultra HD
                    </div>
                  </div>
                </div>
              </div>

              {orbitDots.map(({ deg }, i) => (
                <div
                  key={deg}
                  className="absolute w-3 h-3 rounded-full"
                  style={{
                    top: `calc(50% + ${Math.sin((deg * Math.PI) / 180) * 130}px - 6px)`,
                    left: `calc(50% + ${Math.cos((deg * Math.PI) / 180) * 130}px - 6px)`,
                    background:
                      i % 2 === 0
                        ? "oklch(0.84 0.19 145)"
                        : "oklch(0.72 0.20 40)",
                    boxShadow:
                      i % 2 === 0
                        ? "0 0 8px oklch(0.84 0.19 145 / 0.8)"
                        : "0 0 8px oklch(0.72 0.20 40 / 0.8)",
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
