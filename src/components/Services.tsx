import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Cog, Database, TrendingUp, Shield, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const handleLearnMoreClick = (serviceTitle: string) => {
    if (serviceTitle === "Artificial Intelligence") {
      navigate('/ai-consulting-services');
    } else if (serviceTitle === "Intelligent Automation") {
      navigate('/process-automation');
    } else if (serviceTitle === "Data Analytics & Insights") {
      navigate('/data-analytics');
    } else if (serviceTitle === "Business Intelligence") {
      navigate('/business-intelligence');
    } else if (serviceTitle === "Digital Transformation") {
      navigate('/ai-driven-transformation');
    } else if (serviceTitle === "Compliance & Security") {
      navigate('/compliance-management');
    } else {
      navigate(`/schedule-consultation?source=consulting&button=learn-more&service=${encodeURIComponent(serviceTitle)}`);
    }
  };

  const handleExploreAllClick = () => {
    navigate('/knowledge-base');
  };
  const services = [
    {
      icon: Brain,
      title: "Artificial Intelligence",
      description: "Advanced machine learning algorithms, natural language processing, and computer vision solutions tailored for enterprise needs.",
      features: ["Machine Learning Models", "NLP & Chatbots", "Computer Vision", "Predictive Analytics"]
    },
    {
      icon: Cog,
      title: "Intelligent Automation",
      description: "Streamline operations with robotic process automation and intelligent workflow optimization across all business functions.",
      features: ["Process Automation", "RPA Implementation", "Workflow Optimization", "Business Intelligence"]
    },
    {
      icon: Database,
      title: "Data Analytics & Insights",
      description: "Transform raw data into actionable insights with advanced analytics, real-time dashboards, and comprehensive reporting.",
      features: ["Data Warehousing", "Real-time Analytics", "Custom Dashboards", "Data Migration"]
    },
    {
      icon: TrendingUp,
      title: "Business Intelligence",
      description: "Make data-driven decisions with comprehensive BI solutions, performance monitoring, and strategic analytics.",
      features: ["Performance Tracking", "Strategic Analytics", "Market Intelligence", "Competitive Analysis"]
    },
    {
      icon: Shield,
      title: "Compliance & Security",
      description: "Ensure regulatory compliance and data security with automated monitoring, risk assessment, and audit trails.",
      features: ["Regulatory Compliance", "Risk Assessment", "Security Monitoring", "Audit Automation"]
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      description: "End-to-end digital transformation services to modernize your technology stack and optimize business processes.",
      features: ["Legacy Modernization", "Cloud Migration", "API Integration", "System Optimization"]
    }
  ];

  return (
    <section className="py-24 bg-muted/40 ">
      <div className="container mx-auto px-4 ">
        <div className="mb-12 text-center ">
          <h2 className="mb-4 text-foreground ">
            Comprehensive IT Solutions for Modern Enterprises
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground ">
            We deliver technology solutions that drive innovation and efficiency
            for businesses across Financial Services, Healthcare, and Real Estate.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="border-border bg-card ">
                <CardHeader className="space-y-4 ">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ">
                    <IconComponent className="h-6 w-6 text-primary " />
                  </div>
                  <div>
                    <CardTitle className="mb-2 text-lg font-medium text-foreground ">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground ">
                      {service.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 ">
                  <ul className="space-y-2 ">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground ">
                        <div className="mr-3 h-1 w-1 rounded-full bg-muted-foreground "></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant="outline" 
                    className="mt-4 w-full"
                    onClick={() => handleLearnMoreClick(service.title)}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center ">
          <Button 
            variant="corporate" 
            size="xl"
            onClick={handleExploreAllClick}
          >
            Explore All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;