import { MapPin, Phone, Mail, Globe, Linkedin, Twitter, Facebook } from "lucide-react";

const Footer = () => {
  const services = [
    { name: "AI Development Services", url:"/ai-development-services" },
    { name: "Machine Learning", url:"/machine-learning-development" },
    { name: "Process Automation", url:"/process-automation" },
    { name: "Data Analytics", url:"/data-analytics" },
    { name: "Business Intelligence", url:"/business-intelligence" },
    { name: "Predictive Analytics", url:"/predictive-analytics" }
  ];

  const industries = [
    { name: "Banking Solutions", url:"/banking-solutions" },
    { name: "Healthcare", url:"/revenue-cycle-management" },
    { name: "Real Estate", url:"/real-estate-software" },
    { name: "Investment Management", url:"/investment-management" },
    { name: "Risk Assessment", url:"/risk-assessment" },
    { name: "Compliance Management", url:"/compliance-management" }
  ];

  const companyLinks = [
    { name: "Knowledge Base", url:"/knowledge-base" },
    { name: "Intelligence Hub", url:"/intelligence-hub" },
    { name: "Case Studies", url:"/case-studies" },
    { name: "Industry Trends", url:"/industry-trends" },
    { name: "AI Consulting", url:"/ai-consulting" },
    { name: "Schedule Consultation", url:"/schedule-consultation" },
    { name: "Contact", url:"/schedule-consultation" }
  ];

  const products: Array<{ name: string; url: string; meta: string; links?: Array<{ name: string; url: string }> }> = [
    { name: "Urdu Dictator", url: "/urdu-dictator", meta: "Free Urdu voice typing for Windows" },
    { name: "ImpTrax Voice Typing", url: "/voice-typing", meta: "Windows voice typing · 38 packs · 73 languages", links: [{ name: "Languages (73)", url: "/voice-typing/languages" }] },
    { name: "SQL Toolbelt", url: "/sql-toolbelt", meta: "Free SQL Server utility for Windows" },
    { name: "TinyASR .NET", url: "/tinyasr-dotnet", meta: "Open source .NET speech recognition · 38 packs", links: [{ name: "Languages (38)", url: "/tinyasr-dotnet/languages" }] },
  ];

  return (
    <footer className="bg-primary text-primary-foreground ">
      <div className="container mx-auto px-6 ">
        {/* Main Footer */}
        <div className="py-8 ">
          {/* Products band */}
          <div className="border-b border-primary-foreground/15 pb-7 mb-7 ">
            <div className="mb-4 ">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground/75 ">ImpTrax Products</h3>
              <p className="text-sm text-primary-foreground/80 mt-1 ">Free tools for Windows and .NET — built in New York.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 ">
              {products.map((product) => (
                <div key={product.name} className="group relative rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-4 transition-colors hover:border-primary-foreground/45 hover:bg-primary-foreground/15 ">
                  <a href={product.url} className="font-semibold text-primary-foreground group-hover:underline after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary-foreground ">
                    {product.name}
                  </a>
                  <p className="text-xs text-primary-foreground/80 leading-snug mt-1 ">{product.meta}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold ">
                    <span className="text-primary-foreground ">Open →</span>
                    {product.links?.map((link) => (
                      <a key={link.url} href={link.url} className="relative z-10 font-medium text-primary-foreground/80 hover:text-primary-foreground hover:underline ">· {link.name}</a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8 ">
            {/* Company Info */}
            <div className="lg:col-span-1 space-y-4 ">
              <div>
                <a
                  href="/"
                  aria-label="ImpTrax home"
                  className="mb-3 inline-flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-sm"
                >
                  <img
                    src="/imptrax-emblem.png"
                    alt="ImpTrax emblem"
                    loading="lazy"
                    className="h-9 w-9 object-contain"
                  />
                  <span className="font-logo text-2xl leading-none ">
                    <span className="text-[#044A6E]">Imp</span>
                    <span className="text-[#07944A]">Trax</span>
                  </span>
                </a>
                <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-sm ">
                  New York-based American software company building AI, automation and data solutions, plus free developer and speech tools for every language.
                </p>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-2 ">
                <div className="flex items-start space-x-3 ">
                  <MapPin className="w-4 h-4 text-primary-foreground/60 mt-0.5 flex-shrink-0 " />
                  <div className="text-sm text-primary-foreground/80 ">
                    <div>1180 Avenue of the Americas, 8th Floor</div>
                    <div>New York, NY 10036</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 ">
                  <Phone className="w-4 h-4 text-primary-foreground/60 " />
                  <span className="text-sm text-primary-foreground/80 ">+1 212.233.0300</span>
                </div>
                
                <div className="flex items-center space-x-3 ">
                  <Mail className="w-4 h-4 text-primary-foreground/60 " />
                  <span className="text-sm text-primary-foreground/80 ">info@ImpTrax.com</span>
                </div>
                
                <div className="flex items-center space-x-3 ">
                  <Globe className="w-4 h-4 text-primary-foreground/60 " />
                  <span className="text-sm text-primary-foreground/80 ">www.ImpTrax.com</span>
                </div>
              </div>
              
              {/* Social Media */}
              <div className="pt-4 ">
                <div className="flex space-x-3 ">
                  <a href="https://www.linkedin.com/company/imptrax-corporation" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors ">
                    <Linkedin className="w-5 h-5 " />
                  </a>
                  <a href="https://x.com/ImpTrax" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors ">
                    <Twitter className="w-5 h-5 " />
                  </a>
                  <a href="https://www.facebook.com/ImpTrax/" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors ">
                    <Facebook className="w-5 h-5 " />
                  </a>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="space-y-4 ">
              <h3 className="text-lg font-semibold text-primary-foreground ">
                Services
              </h3>
              <ul className="space-y-1 ">
                {services.map((service, index) => (
                  <li key={index}>
                    <a href={service.url} className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors ">
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries */}
            <div className="space-y-4 ">
              <h3 className="text-lg font-semibold text-primary-foreground ">
                Industries
              </h3>
              <ul className="space-y-1 ">
                {industries.map((industry, index) => (
                  <li key={index}>
                    <a href={industry.url} className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors ">
                      {industry.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-4 ">
              <h3 className="text-lg font-semibold text-primary-foreground ">
                Company
              </h3>
              <ul className="space-y-1 ">
                {companyLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.url} className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors ">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 py-4 ">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 ">
            <div className="text-sm text-primary-foreground/80 ">
              © {new Date().getFullYear()} ImpTrax Corporation. All rights reserved.
            </div>
            <div className="flex flex-wrap gap-6 ">
              <a href="/brandkit" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors ">
                Brand Kit
              </a>
              <a href="/privacy-policy" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors ">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors ">
                Terms of Service
              </a>
              <a href="/cookie-policy" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors ">
                Cookie Policy
              </a>
              <a href="/knowledge-base" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors ">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;