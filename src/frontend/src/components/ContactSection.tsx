import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Globe, Mail, MapPin, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  return (
    <section id="contact" className="py-20 lg:py-28 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">
            Reach Out
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-white">
            Connect with Us
          </h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            Have questions about our partnership or services? We'd love to hear
            from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white/5 rounded-2xl border border-white/10 p-8">
              <h3 className="text-lg font-bold text-white mb-6">
                Send a Message
              </h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <Label
                    htmlFor="name"
                    className="text-sm font-medium text-white/70 mb-1.5 block"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    data-ocid="contact.name.input"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="h-11 bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="email"
                    className="text-sm font-medium text-white/70 mb-1.5 block"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    data-ocid="contact.email.input"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="h-11 bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="subject"
                    className="text-sm font-medium text-white/70 mb-1.5 block"
                  >
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    data-ocid="contact.subject.input"
                    placeholder="What is this about?"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, subject: e.target.value }))
                    }
                    className="h-11 bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="text-sm font-medium text-white/70 mb-1.5 block"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    data-ocid="contact.message.textarea"
                    placeholder="Your message..."
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  />
                </div>
                <button
                  type="submit"
                  data-ocid="contact.submit.button"
                  className="w-full py-3 bg-brand-orange text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-white/5 rounded-2xl border border-white/10 p-8">
              <h3 className="text-lg font-bold text-white mb-6">
                Contact Information
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-0.5">
                      Address
                    </p>
                    <p className="text-white/80 font-medium">
                      Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-0.5">
                      Email
                    </p>
                    <a
                      href="mailto:info@padmaonlinegroup.com"
                      className="text-white/80 font-medium hover:text-brand-orange transition-colors"
                    >
                      info@padmaonlinegroup.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Globe size={18} className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-0.5">
                      Website
                    </p>
                    <a
                      href="https://padmaonlinegroup.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-white/80 font-medium hover:text-brand-orange transition-colors"
                    >
                      padmaonlinegroup.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/8801626173639"
              target="_blank"
              rel="noreferrer"
              data-ocid="contact.whatsapp.button"
              className="flex items-center justify-center gap-3 py-5 bg-green-500 hover:bg-green-600 text-white font-bold text-lg rounded-2xl transition-colors shadow-lg"
            >
              <MessageCircle size={26} />
              Chat on WhatsApp
            </a>

            <div className="bg-white/5 rounded-2xl border border-white/10 p-6 text-center">
              <p className="text-white/60 text-sm mb-2">
                Partnership Inquiries
              </p>
              <p className="text-white font-semibold">
                Padma Online Group × Zibo Play
              </p>
              <p className="text-brand-neon-green text-sm mt-1">
                Bangladesh's Premier Digital Partnership
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
