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
    <section
      id="contact"
      className="py-16 lg:py-24 bg-black w-full overflow-x-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <p className="text-brand-orange text-xs font-semibold tracking-widest mb-2">
            reach out
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            connect with us
          </h2>
          <p className="mt-3 text-white/60 text-sm max-w-md mx-auto">
            have questions about our partnership or services? we'd love to hear
            from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <div className="bg-white/5 rounded-2xl border border-white/10 p-5 sm:p-8">
              <h3 className="text-base font-bold text-white mb-5">
                send a message
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <Label
                    htmlFor="name"
                    className="text-xs font-medium text-white/70 mb-1.5 block"
                  >
                    full name
                  </Label>
                  <Input
                    id="name"
                    data-ocid="contact.name.input"
                    placeholder="your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="h-10 bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="email"
                    className="text-xs font-medium text-white/70 mb-1.5 block"
                  >
                    email address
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
                    className="h-10 bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="subject"
                    className="text-xs font-medium text-white/70 mb-1.5 block"
                  >
                    subject
                  </Label>
                  <Input
                    id="subject"
                    data-ocid="contact.subject.input"
                    placeholder="what is this about?"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, subject: e.target.value }))
                    }
                    className="h-10 bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="text-xs font-medium text-white/70 mb-1.5 block"
                  >
                    message
                  </Label>
                  <Textarea
                    id="message"
                    data-ocid="contact.message.textarea"
                    placeholder="your message..."
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  data-ocid="contact.submit.button"
                  className="w-full py-3 bg-brand-orange text-white font-semibold rounded-xl hover:opacity-90 transition-opacity text-sm"
                >
                  send message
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
            className="flex flex-col gap-4 w-full"
          >
            <div className="bg-white/5 rounded-2xl border border-white/10 p-5 sm:p-8">
              <h3 className="text-base font-bold text-white mb-5">
                contact information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-brand-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={16} className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/40 tracking-wider mb-0.5">
                      address
                    </p>
                    <p className="text-white/80 font-medium text-sm">
                      Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-brand-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={16} className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/40 tracking-wider mb-0.5">
                      email
                    </p>
                    <a
                      href="mailto:info@padmaonlinegroup.com"
                      className="text-white/80 font-medium hover:text-brand-orange transition-colors text-sm break-all"
                    >
                      info@padmaonlinegroup.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-brand-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Globe size={16} className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white/40 tracking-wider mb-0.5">
                      website
                    </p>
                    <a
                      href="https://padmaonlinegroup.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-white/80 font-medium hover:text-brand-orange transition-colors text-sm"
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
              className="w-full flex items-center justify-center gap-3 py-4 bg-green-500 hover:bg-green-600 text-white font-bold text-base rounded-2xl transition-colors shadow-lg"
            >
              <MessageCircle size={22} />
              chat on WhatsApp
            </a>

            <div className="bg-white/5 rounded-2xl border border-white/10 p-5 text-center">
              <p className="text-white/60 text-xs mb-1">
                partnership inquiries
              </p>
              <p className="text-white font-semibold text-sm">
                Padma Online Group × Zibo Play
              </p>
              <p className="text-brand-neon-green text-xs mt-1">
                Bangladesh's premier digital partnership
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
