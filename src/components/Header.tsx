import React, { useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X, Search, Phone } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { pathname } = useLocation();
  const isProductActive =
    pathname === "/urdu-dictator" ||
    pathname.startsWith("/urdu-dictator/") ||
    pathname === "/voice-typing" ||
    pathname.startsWith("/voice-typing/") ||
    pathname === "/sql-toolbelt" ||
    pathname.startsWith("/sql-toolbelt/") ||
    pathname === "/tinyasr-dotnet" ||
    pathname.startsWith("/tinyasr-dotnet/");

  const handleMouseEnter = (title: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveDropdown(title);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const [searchResults, setSearchResults] = useState<Array<{name: string, url: string, category: string, description?: string}>>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.trim().length >= 2) {
      // Create comprehensive searchable content
      const searchableContent = [
        { name: 'Home', url:'/', category: 'Navigation', description: 'Main homepage' },
        { name: 'Contact Us', url:'/schedule-consultation', category: 'Navigation', description: 'Get in touch with our team' },
        { name: 'Case Studies', url:'/case-studies', category: 'Navigation', description: 'View our success stories' },
        { name: 'Knowledge Base', url:'/knowledge-base', category: 'Resources', description: 'Browse our articles and insights' },
        { name: 'Our Team', url:'/team', category: 'About', description: 'Meet our experts' },
        { name: 'Leadership', url:'/leadership', category: 'About', description: 'Our company leadership' },
        { name: 'Our History', url:'/our-history', category: 'About', description: 'Learn about our journey' },
        { name: 'Urdu Dictator', url:'/urdu-dictator', category: 'Products', description: 'Free Urdu voice typing for Windows' },
        { name: 'Voice Typing', url:'/voice-typing', category: 'Products', description: 'Windows voice typing with 38 language packs' },
        { name: 'Voice Typing Languages', url:'/voice-typing/languages', category: 'Products', description: 'All 73 Voice Typing language pages, each in its own language' },
        { name: 'SQL Toolbelt', url:'/sql-toolbelt', category: 'Products', description: 'Free Windows utility for SQL Server scripts, batch deployment and exports' },
        { name: 'TinyASR .NET', url:'/tinyasr-dotnet', category: 'Products', description: 'Open source .NET speech recognition with 38 language packs' },
        { name: 'TinyASR .NET Languages', url:'/tinyasr-dotnet/languages', category: 'Products', description: 'All 38 TinyASR language packs and 94 language and script codes' },
        { name: 'French Language Guide', url:'/tinyasr-dotnet/languages/french', category: 'Products', description: 'French speech recognition for .NET with the fr-de pack' },
        { name: 'Italian Language Guide', url:'/tinyasr-dotnet/languages/italian', category: 'Products', description: 'Italian speech recognition for .NET with the en-es-it-pt pack' },
        { name: 'Russian Language Guide', url:'/tinyasr-dotnet/languages/russian', category: 'Products', description: 'Russian speech recognition for .NET with the en-ru-uk pack' },
        { name: 'English Language Guide', url:'/tinyasr-dotnet/languages/english', category: 'Products', description: 'English speech recognition for .NET across five language packs' },
        { name: 'British English Language Guide', url:'/tinyasr-dotnet/languages/british-english', category: 'Products', description: 'British English speech recognition for .NET using code en' },
        { name: 'Arabic Language Guide', url:'/tinyasr-dotnet/languages/arabic', category: 'Products', description: 'Arabic speech recognition for .NET with 11 regional variants' },
        ...menuItems.flatMap(item => 
          item.items.flatMap(category => 
            category.services.map(service => ({
              name: service.name,
              url: service.url,
              category: category.category,
              description: `${category.category} service`
            }))
          )
        )
      ];
      
      // Enhanced search with multiple criteria
      const queryLower = query.toLowerCase();
      const filtered = searchableContent
        .filter(item => {
          const nameMatch = item.name.toLowerCase().includes(queryLower);
          const categoryMatch = item.category.toLowerCase().includes(queryLower);
          const descMatch = item.description?.toLowerCase().includes(queryLower);
          return nameMatch || categoryMatch || descMatch;
        })
        .sort((a, b) => {
          // Prioritize exact name matches
          const aNameMatch = a.name.toLowerCase().startsWith(queryLower);
          const bNameMatch = b.name.toLowerCase().startsWith(queryLower);
          if (aNameMatch && !bNameMatch) return -1;
          if (!aNameMatch && bNameMatch) return 1;
          return a.name.localeCompare(b.name);
        })
        .slice(0, 6); // Limit to 6 results for better UX
      
      setSearchResults(filtered);
      setShowSearchResults(true);
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  };

  const handleSearchSelect = (url: string) => {
    window.location.href = url;
    setSearchQuery('');
    setShowSearchResults(false);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchResults.length > 0) {
      handleSearchSelect(searchResults[0].url);
    } else if (e.key === 'Escape') {
      setShowSearchResults(false);
    }
  };

  const menuItems = [
    {
      title: "Consulting",
      items: [
        {
          category: "AI Solutions",
          services: [
            { name: "AI & Automation", url:"/ai-development-services" },
            { name: "Predictive Analytics", url:"/predictive-analytics" },
            { name: "Natural Language Processing", url:"/natural-language-processing" },
            { name: "Machine Learning Development", url:"/machine-learning-development" }
          ]
        },
        {
          category: "Automation",
          services: [
            { name: "Process Automation", url:"/process-automation" },
            { name: "Robotic Process Automation", url:"/robotic-process-automation" },
            { name: "Workflow Optimization", url:"/workflow-optimization" },
            { name: "Business Intelligence", url:"/business-intelligence" }
          ]
        },
        {
          category: "Data Services",
          services: [
            { name: "Real-time Analytics", url:"/real-time-analytics" },
            { name: "Data Analytics", url:"/data-analytics" },
            { name: "Data Migration", url:"/data-migration" },
            { name: "Data Warehousing", url:"/data-warehouse-services" }
          ]
        }
      ]
    },
    {
      title: "Industries",
      items: [
        {
          category: "Financial Services",
          services: [
            { name: "Banking Solutions", url:"/banking-solutions" },
            { name: "Investment Management", url:"/investment-management" },
            { name: "Risk Assessment", url:"/risk-assessment" },
            { name: "Compliance Management", url:"/compliance-management" }
          ]
        },
        {
          category: "Healthcare",
          services: [
            { name: "Revenue Cycle Management", url:"/revenue-cycle-management" },
            { name: "Healthcare Automation", url:"/healthcare-automation" },
            { name: "AI Driven Transformation", url:"/ai-driven-transformation" },
            { name: "HIPAA Compliance", url:"/hipaa-compliant" }
          ]
        },
        {
          category: "Real Estate",
          services: [
            { name: "Market Intelligence", url:"/real-estate-market-analysis" },
            { name: "Real Estate Software", url:"/real-estate-software" },
            { name: "Investment Analysis", url:"/real-estate-investment-analysis" },
            { name: "Property Analysis", url:"/real-estate-property-analysis-with-ai" }
          ]
        }
      ]
    },
    {
      title: "Products",
      items: [
        {
          category: "ImpTrax Products",
          services: [
            { name: "Urdu Dictator", url:"/urdu-dictator" },
            { name: "Voice Typing", url:"/voice-typing" },
            { name: "SQL Toolbelt", url:"/sql-toolbelt" },
            { name: "TinyASR .NET", url:"/tinyasr-dotnet" }
          ]
        },
        {
          category: "TinyASR .NET Languages",
          services: [
            { name: "All 38 Language Packs", url:"/tinyasr-dotnet/languages" },
            { name: "English", url:"/tinyasr-dotnet/languages/english" },
            { name: "British English", url:"/tinyasr-dotnet/languages/british-english" },
            { name: "French", url:"/tinyasr-dotnet/languages/french" },
            { name: "Italian", url:"/tinyasr-dotnet/languages/italian" },
            { name: "Russian", url:"/tinyasr-dotnet/languages/russian" },
            { name: "Arabic", url:"/tinyasr-dotnet/languages/arabic" }
          ]
        }
      ]
    },
    {
      title: "Resources",
      items: [
        {
          category: "Information",
          services: [
            { name: "Knowledge Base", url:"/knowledge-base" },
            { name: "Intelligence Hub", url:"/intelligence-hub" },
            { name: "Case Studies", url:"/case-studies" }
          ]
        },
        {
          category: "AI Pulse",
          services: [
            { name: "Market Pulse", url:"/intelligence-hub/market-pulse" },
            { name: "AI Prompt Library", url:"/ai-plus/ai-prompts-library" }
          ]
        },
        {
          category: "News & Media",
          services: [
            { name: "Industry Trends", url:"/industry-trends" },
            { name: "Insight", url:"/insight" }
          ]
        }
      ]
    }
  ];

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50 shadow-card ">
      {/* Top Utility Bar */}
      <div className="bg-gray-50 border-b border-gray-200 hidden lg:block ">
        <div className="container mx-auto px-4 ">
          <div className="flex items-center justify-between h-10 text-sm ">
            <div className="flex items-center space-x-6 text-gray-600 ">
              <div className="flex items-center space-x-2 ">
                <Phone className="w-4 h-4 " />
                <span>+1 212.233.0300</span>
              </div>
              <div className="flex items-center space-x-2 ">
                <span>info@ImpTrax.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 ">
              <div className="relative flex items-center space-x-2 ">
                <Search className="w-4 h-4 text-gray-400 " />
                <input 
                  type="text" 
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyDown={handleSearchKeyPress}
                  onFocus={() => searchQuery && setShowSearchResults(true)}
                  onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
                  className="bg-transparent border-none outline-none text-sm w-32 focus:w-48 transition-all duration-200"
                />
                
                {/* Enhanced Search Results Dropdown */}
                 {showSearchResults && (
                   <div className="absolute top-full right-0 mt-2 w-96 bg-white/95 backdrop-blur-sm border border-gray-200/50 rounded-xl shadow-2xl z-50 max-h-80 overflow-y-auto ">
                     {searchResults.length > 0 ? (
                       <div className="p-3 ">
                         <div className="flex items-center justify-between mb-3 px-2 ">
                           <div className="text-xs font-medium text-gray-600 uppercase tracking-wide ">Search Results</div>
                           <div className="text-xs text-gray-400 ">{searchResults.length} found</div>
                         </div>
                         <div className="space-y-1 ">
                           {searchResults.map((result, index) => (
                             <button
                               key={`${result.url}-${index}`}
                               onClick={() => handleSearchSelect(result.url)}
                               className="w-full text-left px-3 py-3 hover:bg-primary/5 rounded-lg transition-all duration-200 group border border-transparent hover:border-primary/20"
                             >
                               <div className="flex items-start justify-between ">
                                 <div className="flex-1 min-w-0 ">
                                   <div className="text-sm font-medium text-gray-900 group-hover:text-primary truncate ">
                                     {result.name}
                                   </div>
                                   <div className="text-xs text-gray-500 mt-0.5 ">
                                     {result.category}
                                   </div>
                                   {result.description && (
                                     <div className="text-xs text-gray-400 mt-1 line-clamp-1 ">
                                       {result.description}
                                     </div>
                                   )}
                                 </div>
                                 <div className="ml-3 flex-shrink-0 ">
                                   <div className="w-6 h-6 rounded-full bg-gray-100 group-hover:bg-primary/10 flex items-center justify-center transition-colors ">
                                     <div className="text-xs text-gray-400 group-hover:text-primary ">→</div>
                                   </div>
                                 </div>
                               </div>
                             </button>
                           ))}
                         </div>
                         <div className="mt-3 pt-3 border-t border-gray-100 ">
                           <div className="text-xs text-gray-400 px-2 ">
                             Press <kbd className="px-1.5 py-0.5 text-xs font-mono bg-gray-100 rounded ">Enter</kbd> to select first result
                           </div>
                         </div>
                       </div>
                     ) : searchQuery.length >= 2 ? (
                       <div className="p-4 text-center ">
                         <div className="text-sm text-gray-500 ">No results found for "{searchQuery}"</div>
                         <div className="text-xs text-gray-400 mt-1 ">Try different keywords or browse our services</div>
                       </div>
                     ) : null}
                   </div>
                 )}
              </div>
              <a href="/schedule-consultation" className="text-primary hover:text-primary/80 font-medium ">
                Free Consultation →
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 ">
        <div className="flex items-center justify-between h-16 ">
          {/* Logo */}
          <div className="flex items-center ">
            <a href="/" className="flex items-center ">
              <img 
                src="/ImpTrax-Header-Logo.png" 
                alt="ImpTrax - AI, Automation & Data Solutions " 
                className="h-10 w-auto"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 ">
            <a href="/" className="text-foreground hover:text-primary transition-colors ">
              Home
            </a>
            
            {menuItems.map((item) => (
              <div
                key={item.title}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.title)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  onClick={() => setActiveDropdown(activeDropdown === item.title ? null : item.title)}
                  aria-current={item.title === "Products" && isProductActive ? "page" : undefined}
                  className={`flex items-center space-x-1 transition-colors ${
                    item.title === "Products" && isProductActive
                      ? "relative text-primary font-semibold after:absolute after:left-0 after:right-0 after:-bottom-2 after:h-0.5 after:rounded-full after:bg-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  <span>{item.title}</span>
                  <ChevronDown className="w-4 h-4 " />
                </button>

                {/* Mega Menu Dropdown */}
                {activeDropdown === item.title && (
                  <div className={`absolute top-full left-0 mt-2 bg-white/95 backdrop-blur-sm border border-gray-200/50 rounded-xl shadow-2xl overflow-hidden ${item.title === 'Products' ? 'w-[520px]' : item.title === 'Resources' ? 'w-[630px]' : 'w-[800px]'}`}>
                    {/* Solid Header */}
                    <div className="px-6 py-4 border-b border-gray-100 bg-primary/5 ">
                      <h2 className="text-lg font-semibold text-gray-800 ">{item.title}</h2>
                      <p className="text-sm text-gray-600 mt-1 ">
                        {item.title === 'Products' ? 'Free tools by ImpTrax, a New York-based American software company' :
                         item.title === 'Resources' ? 'Explore our knowledge center and insights' : 
                         item.title === 'Consulting' ? 'Comprehensive AI and automation solutions' :
                         'Industry-specific expertise and solutions'}
                      </p>
                    </div>
                    
                    <div className="p-6 ">
                      <div className={`grid ${item.title === 'Products' ? 'grid-cols-2 gap-6' : item.title === 'Resources' ? 'grid-cols-3 gap-6' : item.title === 'Industries' ? 'grid-cols-[1fr_1fr_1fr] gap-6' : 'grid-cols-3 gap-8'}`}>
                        {item.items.map((category, categoryIndex) => (
                          <div key={category.category} className={`relative ${item.title === 'Resources' && categoryIndex > 0 ? 'border-l border-gray-200 pl-6' : ''} ${item.title === 'Industries' ? '' : item.title !== 'Resources' && categoryIndex > 0 ? 'border-l border-gray-200 pl-8' : ''}`}>
                            <div className="rounded-lg p-4 mb-4 border border-primary/20 bg-primary/5 ">
                              <h3 className="font-semibold text-primary mb-1 text-sm uppercase tracking-wide ">
                                {category.category}
                              </h3>
                              <div className="w-8 h-0.5 rounded-full bg-primary "></div>
                            </div>
                            <ul className="space-y-3 ">
                              {category.services.map((service) => (
                                <li key={service.name}>
                                  <a
                                    href={service.url}
                                    className="group flex items-center text-gray-600 hover:text-primary transition-all duration-200 text-sm py-2 px-3 rounded-lg hover:bg-primary/5 hover:shadow-sm"
                                  >
                                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-3 group-hover:bg-primary transition-colors duration-200 "></div>
                                    <span className="group-hover:translate-x-1 transition-transform duration-200 ">{service.name}</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      
                      {/* Bottom CTA for Resources */}
                      {item.title === 'Resources' && (
                        <div className="mt-6 pt-6 border-t border-gray-100 ">
                          <div className="rounded-lg p-4 text-center bg-primary ">
                            <p className="text-white text-sm font-medium mb-2 ">Need Expert Guidance?</p>
                            <a href="/schedule-consultation" className="inline-flex items-center text-white/90 hover:text-white text-xs font-medium transition-colors ">
                              Schedule a Free Consultation →
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <a href="/schedule-consultation" className="text-foreground hover:text-primary transition-colors ">
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex ">
            <a href="/schedule-consultation?source=header&button=schedule-consultation">
              <Button variant="corporate" size="lg">
                Schedule Consultation
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6 " /> : <Menu className="w-6 h-6 " />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border ">
            {/* Mobile Quick Access */}
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 ">
              <div className="flex items-center justify-between text-sm ">
                <div className="flex items-center space-x-2 text-gray-600 ">
                  <Phone className="w-4 h-4 " />
                  <span>+1 212.233.0300</span>
                </div>
                <a href="/schedule-consultation" className="text-primary font-medium ">
                  Free Consultation
                </a>
              </div>
            </div>
            
            <div className="py-4 space-y-4 ">
              <a href="/" className="block px-4 py-2 hover:text-primary font-medium">Home</a>
              
              {menuItems.map((item) => (
                <div key={item.title}>
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === item.title ? null : item.title)}
                    className="flex items-center justify-between w-full px-4 py-2 text-left font-medium"
                  >
                    <span>{item.title}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.title ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {activeDropdown === item.title && (
                    <div className="px-4 pb-4 bg-gray-50/50 ">
                      {item.items.map((category) => (
                        <div key={category.category} className="mb-4 ">
                          <h4 className="font-medium text-primary mb-2 text-sm uppercase tracking-wide ">{category.category}</h4>
                          <ul className="space-y-2 ml-4 ">
                            {category.services.map((service) => (
                              <li key={service.name}>
                                <a href={service.url} className="text-sm text-muted-foreground hover:text-primary block py-1 transition-colors ">
                                  • {service.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              <div className="border-t border-gray-200 pt-4 ">
                <a href="/schedule-consultation" className="block px-4 py-2 hover:text-primary font-medium">Contact</a>
                <div className="px-4 pt-4 ">
                  <a href="/schedule-consultation?source=header-mobile&button=schedule-consultation">
                    <Button variant="corporate" className="w-full">
                      Schedule Consultation
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;