import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Heart, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Industries = () => {
  const navigate = useNavigate();

  const handleExploreMoreClick = (industryTitle: string) => {
    if (industryTitle === "Financial Services") {
      navigate('/knowledge-base#financial-services');
    } else if (industryTitle === "Healthcare") {
      navigate('/knowledge-base#healthcare');
    } else if (industryTitle === "Real Estate") {
      navigate('/knowledge-base#real-estate');
    } else {
      navigate('/knowledge-base');
    }
  };

  const handleScheduleConsultationClick = () => {
    navigate('/schedule-consultation?source=industries&button=schedule-consultation');
  };
  const industries = [
    {
      icon: Building2,
      title: "Financial Services",
      description: "Empowering banks, investment firms, and fintech companies with AI-driven risk assessment, automated compliance, and intelligent trading systems.",
      solutions: [
        "Automated Risk Assessment",
        "Fraud Detection Systems",
        "Algorithmic Trading",
        "Compliance Automation",
        "Customer Analytics",
        "Portfolio Optimization"
      ],
      stats: { projects: "150+", efficiency: "65%" }
    },
    {
      icon: Heart,
      title: "Healthcare",
      description: "Revolutionizing patient care with AI diagnostics, automated administrative processes, and data-driven medical insights.",
      solutions: [
        "AI Diagnostic Tools",
        "Patient Data Analytics",
        "Treatment Optimization",
        "Administrative Automation",
        "Medical Imaging AI",
        "Predictive Health Analytics"
      ],
      stats: { projects: "200+", efficiency: "45%" }
    },
    {
      icon: Home,
      title: "Real Estate",
      description: "Transforming property markets with intelligent valuation models, market analytics, and automated property management systems.",
      solutions: [
        "Property Valuation AI",
        "Market Intelligence",
        "Investment Analysis",
        "Portfolio Management",
        "Tenant Analytics",
        "Property Automation"
      ],
      stats: { projects: "180+", efficiency: "55%" }
    }
  ];

  return (
    <section className="py-24 bg-background ">
      <div className="container mx-auto px-4 ">
        <div className="mb-12 text-center ">
          <h2 className="mb-4 text-foreground ">
            Industry-Specific Solutions
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground ">
            Domain expertise across key industries, with AI and automation solutions
            that address the challenges each one actually has.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 ">
          {industries.map((industry, index) => {
            const IconComponent = industry.icon;
            return (
              <Card key={index} className="border-border bg-card ">
                <CardHeader className="space-y-4 p-6 pb-0 text-center ">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ">
                    <IconComponent className="h-6 w-6 text-primary " />
                  </div>
                  <div>
                    <CardTitle className="mb-3 text-lg font-medium text-foreground ">
                      {industry.title}
                    </CardTitle>
                    <p className="text-muted-foreground leading-relaxed ">
                      {industry.description}
                    </p>
                  </div>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 border-t border-border pt-4 ">
                    <div className="text-center ">
                      <div className="text-xl font-medium tabular-nums text-foreground ">{industry.stats.projects}</div>
                      <div className="text-xs text-muted-foreground ">Projects</div>
                    </div>
                    <div className="text-center ">
                      <div className="text-xl font-medium tabular-nums text-foreground ">+{industry.stats.efficiency}</div>
                      <div className="text-xs text-muted-foreground ">Efficiency</div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6 ">
                  <div>
                    <h4 className="font-semibold text-foreground mb-4 ">Key Solutions</h4>
                    <div className="grid grid-cols-2 gap-2 ">
                      {industry.solutions.map((solution, solutionIndex) => (
                        <div key={solutionIndex} className="flex items-center text-sm text-muted-foreground ">
                          <div className="mr-2 h-1 w-1 flex-shrink-0 rounded-full bg-muted-foreground "></div>
                          <span className="leading-tight ">{solution}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => handleExploreMoreClick(industry.title)}
                  >
                    Explore More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center ">
          <p className="mb-6 text-muted-foreground ">
            Ready to transform your industry with cutting-edge technology?
          </p>
          <Button 
            variant="corporate" 
            size="xl"
            onClick={handleScheduleConsultationClick}
          >
            Schedule a Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Industries;