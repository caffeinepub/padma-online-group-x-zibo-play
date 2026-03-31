import { Globe, Lightbulb, Zap } from "lucide-react";
import { motion } from "motion/react";

export function VisionSection() {
  return (
    <section className="py-20 lg:py-28 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-4">
            Our Mission
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-white mb-6">
            A Shared Vision for Innovation
          </h2>
          <p className="text-white/70 text-lg leading-relaxed">
            Together, Padma Online Group and Zibo Play are redefining
            Bangladesh's digital landscape. Our partnership combines world-class
            IT infrastructure with premium entertainment content delivery.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-8 mt-16">
          {[
            {
              icon: Lightbulb,
              title: "Innovation First",
              desc: "Pioneering new technology standards for Bangladesh's digital economy.",
              color: "text-brand-orange",
              bg: "bg-brand-orange/10",
            },
            {
              icon: Globe,
              title: "Digital Reach",
              desc: "Connecting millions of Bangladeshi users to world-class digital services.",
              color: "text-brand-cyan",
              bg: "bg-brand-cyan/10",
            },
            {
              icon: Zap,
              title: "Powered by Expertise",
              desc: "Merging IT mastery with entertainment excellence for unmatched results.",
              color: "text-brand-neon-green",
              bg: "bg-brand-neon-green/10",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 rounded-2xl p-8 border border-white/10 text-center"
            >
              <div
                className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mx-auto mb-5`}
              >
                <item.icon size={28} className={item.color} />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
