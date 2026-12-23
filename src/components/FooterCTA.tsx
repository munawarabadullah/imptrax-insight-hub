import { Button } from "@/components/ui/button";
import { ArrowRight, Headphones, Zap, TrendingUp } from "lucide-react";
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
        <div className="py-20 ">
          <div className="mx-auto max-w-4xl text-center space-y-6 ">
            <h2 className="leading-tight text-primary-foreground ">
              Ready to Transform Your Business?
            </h2>

            <p className="mx-auto max-w-2xl text-lg text-primary-foreground/85 ">
              Let&apos;s discuss how our AI and automation solutions can drive innovation
              and growth for your organization.
            </p>

            <div className="flex flex-col items-center justify-center gap-6 text-sm text-primary-foreground/80 sm:flex-row ">
              <span className="flex items-center gap-2 ">
                <Zap className="h-4 w-4 " />
                Fast implementation
              </span>
              <span className="flex items-center gap-2 ">
                <TrendingUp className="h-4 w-4 " />
                Proven ROI
              </span>
              <span className="flex items-center gap-2 ">
                <Headphones className="h-4 w-4 " />
                Expert support
              </span>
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
                className="bg-transparent border border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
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
