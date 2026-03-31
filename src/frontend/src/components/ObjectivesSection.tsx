import { MapPin, Monitor, Server, Wifi } from "lucide-react";
import { motion } from "motion/react";

const objectives = [
  {
    num: 1,
    icon: Wifi,
    title: "Enhanced Streaming Quality",
    desc: "Delivering HD and 4K content seamlessly to every user, everywhere in Bangladesh.",
  },
  {
    num: 2,
    icon: Monitor,
    title: "Seamless User Interface",
    desc: "Best-in-class UX designed specifically for Bangladeshi users and usage patterns.",
  },
  {
    num: 3,
    icon: Server,
    title: "Robust Content Delivery",
    desc: "Powered by enterprise-grade IT infrastructure for zero downtime and lightning speed.",
  },
  {
    num: 4,
    icon: MapPin,
    title: "Localized Innovation",
    desc: "Technology built for Bangladesh — in language, culture, and connectivity context.",
  },
];

export function ObjectivesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">
            What We Stand For
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-white">
            Partnership Key Objectives
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {objectives.map((obj, i) => (
            <motion.div
              key={obj.num}
              data-ocid={`objectives.item.${obj.num}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 hover:-translate-y-1 transition-all group"
            >
              {/* Number badge */}
              <div className="absolute -top-4 left-7">
                <div className="w-8 h-8 bg-brand-orange text-white text-sm font-bold rounded-full flex items-center justify-center shadow-lg">
                  {obj.num}
                </div>
              </div>
              <div className="mt-4 mb-4">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center group-hover:bg-brand-orange/20 transition-colors">
                  <obj.icon size={24} className="text-brand-orange" />
                </div>
              </div>
              <h3 className="text-base font-bold text-white mb-2">
                {obj.title}
              </h3>
              <p className="text-sm text-white/60 leading-relaxed">
                {obj.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
