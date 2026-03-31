import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Nav links */}
        <nav
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-8"
          aria-label="Footer navigation"
        >
          {["About Us", "Services", "Privacy Policy", "Terms of Service"].map(
            (link) => (
              <button
                type="button"
                key={link}
                data-ocid={`footer.${link.toLowerCase().replace(/ /g, "-")}.link`}
                className="text-sm text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                {link}
              </button>
            ),
          )}
        </nav>

        {/* Social icons */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {[
            { Icon: Facebook, label: "Facebook", href: "https://facebook.com" },
            { Icon: Youtube, label: "YouTube", href: "https://youtube.com" },
            { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
            {
              Icon: Instagram,
              label: "Instagram",
              href: "https://instagram.com",
            },
          ].map(({ Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              data-ocid={`footer.${label.toLowerCase()}.link`}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-all"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 text-center space-y-2">
          <p className="text-sm text-white/50">
            © {year} Padma Online Group &amp; Zibo Play. All Rights Reserved.
          </p>
          <p className="text-xs text-white/30">
            Developed by <span className="text-white/50 font-medium">Ahil</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
