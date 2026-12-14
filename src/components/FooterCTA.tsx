import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Headphones, Zap, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FooterCTA = () => {
  const navigate = useNavigate();

  const handleConsultationClick = () => {
    navigate("/schedule-consultation", {
      state: {
        source: "Footer",
        button: "get-free-consultation",
      },
    });
  };

  const handleCaseStudiesClick = () => {
    navigate("/case-studies");
  };

  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground ">
      <div className="container mx-auto px-4 relative z-10 ">
        <div className="py-16 sm:py-20 ">
          <div className="text-center space-y-8 max-w-4xl mx-auto ">
            <div className="inline-flex items-center px-4 py-2 bg-primary-foreground/10 rounded-full border border-primary-foreground/20 ">
              <CheckCircle2 className="w-4 h-4 mr-2 text-accent " />
              <span className="text-sm font-medium ">Transform Your Business Today</span>
            </div>

            <h2 className="font-bold leading-tight text-primary-foreground ">
              Ready to Transform Your Business?
            </h2>

            <p className="text-lg sm:text-xl text-primary-foreground/85 max-w-3xl mx-auto leading-relaxed ">
              Let&apos;s discuss how our AI and automation solutions can drive innovation
              and growth for your organization.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mt-10 mb-10 ">
              <div className="flex items-center justify-center space-x-3 p-4 bg-primary-foreground/5 rounded-lg border border-primary-foreground/10 ">
                <Zap className="w-5 h-5 text-accent " />
                <span className="text-primary-foreground/90 font-medium ">Fast Implementation</span>
              </div>
              <div className="flex items-center justify-center space-x-3 p-4 bg-primary-foreground/5 rounded-lg border border-primary-foreground/10 ">
                <TrendingUp className="w-5 h-5 text-accent " />
                <span className="text-primary-foreground/90 font-medium ">Proven ROI</span>
              </div>
              <div className="flex items-center justify-center space-x-3 p-4 bg-primary-foreground/5 rounded-lg border border-primary-foreground/10 ">
                <Headphones className="w-5 h-5 text-secondary " />
                <span className="text-primary-foreground/90 font-medium ">Expert Support</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center ">
              <Button
                variant="accent"
                size="xl"
                className="group bg-primary-foreground text-primary hover:bg-primary-foreground/90 border-0"
                onClick={handleConsultationClick}
              >
                <span className="flex items-center font-semibold ">
                  Get Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 " />
                </span>
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="bg-transparent border-2 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={handleCaseStudiesClick}
              >
                <span className="flex items-center font-semibold ">Review Case Studies</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterCTA;
