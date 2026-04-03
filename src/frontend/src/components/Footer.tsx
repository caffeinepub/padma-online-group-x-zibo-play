import {
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Youtube,
} from "lucide-react";

const sitemapColumns = [
  {
    heading: "Company",
    links: [
      { label: "Home", href: "#home" },
      { label: "About us", href: "#our-vision" },
      { label: "Our vision", href: "#our-vision" },
      { label: "Services", href: "#services" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Web development", href: "#services" },
      { label: "Software engineering", href: "#services" },
      { label: "Digital marketing", href: "#services" },
      { label: "IT consultancy", href: "#services" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "Zibo Play", href: "#our-vision" },
      { label: "OTT streaming", href: "#our-vision" },
      { label: "Our technology", href: "#technology" },
    ],
  },
  {
    heading: "Contact",
    links: [
      {
        label: "WhatsApp",
        href: "https://wa.me/8801626173639",
        external: true,
      },
      { label: "Contact us", href: "#contact" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (href: string) => {
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noreferrer");
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Sitemap */}
        <div className="mb-10">
          <p
            className="text-white/60 text-xs font-semibold tracking-widest mb-6"
            data-ocid="footer.sitemap.panel"
          >
            Sitemap
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {sitemapColumns.map((col) => (
              <div key={col.heading}>
                <p className="text-white/70 font-semibold text-sm mb-3">
                  {col.heading}
                </p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() => handleNav(link.href)}
                        className="text-xs text-white/50 hover:text-white transition-colors text-left"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mb-8" />

        {/* Nav links */}
        <nav
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-8"
          aria-label="Footer navigation"
        >
          {["About us", "Services", "Privacy policy", "Terms of service"].map(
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
            {
              Icon: Facebook,
              label: "Facebook",
              href: "https://www.facebook.com/share/17MWkBFfw8/",
            },
            { Icon: Youtube, label: "YouTube", href: "https://youtube.com" },
            { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
            {
              Icon: Instagram,
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              Icon: MessageCircle,
              label: "WhatsApp",
              href: "https://wa.me/8801626173639",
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
            © {year} Padma Online Group &amp; Zibo Play. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Developed by <span className="text-white/50 font-medium">Ahil</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
