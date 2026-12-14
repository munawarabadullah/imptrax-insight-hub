import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const handleConsultNowClick = () => {
    navigate("/schedule-consultation", {
      state: {
        source: "Home",
        button: "consult-now",
      },
    });
  };

  const handleStartTransformationClick = () => {
    navigate("/schedule-consultation", {
      state: {
        source: "Home",
        button: "start-transformation",
      },
    });
  };

  return (
    <section className="relative bg-gradient-hero text-primary-foreground py-16 sm:py-20 lg:py-28 overflow-hidden ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center ">
          <div className="space-y-7 sm:space-y-8 ">
            <div className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 ">
              <span className="text-sm font-medium text-primary-foreground/90 ">
                Trusted by 100+ enterprises
              </span>
            </div>

            <div className="space-y-4 sm:space-y-5 ">
              <h1 className="font-bold tracking-tight text-primary-foreground ">
                <span>Transform Your Business with</span>
                <span>AI &amp; Automation</span>
              </h1>
              <p className="text-lg sm:text-xl text-primary-foreground/85 leading-relaxed max-w-xl ">
                ImpTrax delivers AI solutions, intelligent automation, and data
                analytics for Financial Services, Healthcare, and Real Estate.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 ">
              <Button
                variant="accent"
                size="xl"
                className="group bg-white text-primary hover:bg-white/90"
                onClick={handleStartTransformationClick}
              >
                <span>Start Your Digital Transformation</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:translate-x-0.5 " />
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={handleConsultNowClick}
              >
                Consult Now
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-primary-foreground/20 ">
              <div className="text-center sm:text-left ">
                <div className="text-2xl sm:text-3xl font-semibold text-primary-foreground ">23+</div>
                <div className="text-xs sm:text-sm text-primary-foreground/75 leading-tight ">
                  Years of Experience
                </div>
              </div>
              <div className="text-center sm:text-left ">
                <div className="text-2xl sm:text-3xl font-semibold text-primary-foreground ">500+</div>
                <div className="text-xs sm:text-sm text-primary-foreground/75 leading-tight ">
                  Projects Delivered
                </div>
              </div>
              <div className="text-center sm:text-left ">
                <div className="text-2xl sm:text-3xl font-semibold text-primary-foreground ">98%</div>
                <div className="text-xs sm:text-sm text-primary-foreground/75 leading-tight ">
                  Client Satisfaction
                </div>
              </div>
              <div className="text-center sm:text-left ">
                <div className="text-2xl sm:text-3xl font-semibold text-primary-foreground ">24/7</div>
                <div className="text-xs sm:text-sm text-primary-foreground/75 leading-tight ">
                  Support
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-4 lg:mt-0 ">
            <div className="rounded-xl border border-primary-foreground/20 bg-primary/40 p-6 sm:p-8 shadow-elegant ">
              <div className="space-y-5 sm:space-y-6 ">
                <div className="flex items-center justify-between ">
                  <div className="flex items-center gap-2 ">
                    <span className="w-2 h-2 rounded-full bg-accent " />
                    <span className="text-xs font-medium tracking-wide text-primary-foreground/80 ">
                      Online
                    </span>
                  </div>
                  <div className="text-xs tracking-wider text-primary-foreground/70 uppercase ">
                    Live Dashboard
                  </div>
                </div>

                <div className="space-y-4 ">
                  <div className="space-y-2 ">
                    <div className="flex justify-between items-center ">
                      <span className="text-xs text-primary-foreground/80 ">Neural Network</span>
                      <span className="text-xs text-primary-foreground/90 ">87%</span>
                    </div>
                    <div className="h-2 rounded-full bg-primary-foreground/15 overflow-hidden ">
                      <div className="h-full w-[87%] rounded-full bg-accent " />
                    </div>
                  </div>

                  <div className="space-y-2 ">
                    <div className="flex justify-between items-center ">
                      <span className="text-xs text-primary-foreground/80 ">Data Processing</span>
                      <span className="text-xs text-primary-foreground/90 ">95%</span>
                    </div>
                    <div className="h-2 rounded-full bg-primary-foreground/15 overflow-hidden ">
                      <div className="h-full w-[95%] rounded-full bg-secondary " />
                    </div>
                  </div>

                  <div className="space-y-2 ">
                    <div className="flex justify-between items-center ">
                      <span className="text-xs text-primary-foreground/80 ">Model Training</span>
                      <span className="text-xs text-primary-foreground/90 ">73%</span>
                    </div>
                    <div className="h-2 rounded-full bg-primary-foreground/15 overflow-hidden ">
                      <div className="h-full w-[73%] rounded-full bg-primary-foreground/70 " />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-4 border-t border-primary-foreground/15 ">
                  <div className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/10 p-3 sm:p-4 ">
                    <div className="text-xs text-primary-foreground/70 mb-1 ">Accuracy</div>
                    <div className="text-xl sm:text-2xl font-semibold text-primary-foreground ">98.7%</div>
                  </div>
                  <div className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/10 p-3 sm:p-4 ">
                    <div className="text-xs text-primary-foreground/70 mb-1 ">Throughput</div>
                    <div className="text-xl sm:text-2xl font-semibold text-primary-foreground ">1.2K/s</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
