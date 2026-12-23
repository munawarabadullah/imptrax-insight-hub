import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Eye, MessageSquare, BarChart3, Heart, Building2, Home, Users, Zap, Cog, Shield, Target, Lightbulb, TrendingUp, CheckCircle, Settings, Bot, Database } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const AIDevelopmentServices = () => {
 const navigate = useNavigate();

 useEffect(() => {
 // SEO Meta Tags
 document.title ="AI & Automation Services | ImpTrax - Artificial Intelligence Solutions";

 const metaDescription = document.querySelector('meta[name="description"]');
 if (metaDescription) {
 metaDescription.setAttribute('content', 'Transform your business with ImpTrax AI and automation services. Expert solutions in generative AI, machine learning, MLOps, RPA, computer vision, and NLP for enterprise success.');
 } else {
 const meta = document.createElement('meta');
 meta.name = 'description';
 meta.content = 'Transform your business with ImpTrax AI and automation services. Expert solutions in generative AI, machine learning, MLOps, RPA, computer vision, and NLP for enterprise success.';
 document.head.appendChild(meta);
 }
 }, []);

 const handleStartAIJourneyClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'AI Development Services',
 button: 'start-ai-journey'
 }
 });
 };

 const handleConsultExpertsClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'AI Development Services',
 button: 'consult-experts'
 }
 });
 };

 const handleGetStartedTodayClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'AI Development Services',
 button: 'Tell Us About Your Project'
 }
 });
 };

 const handleScheduleConsultationClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'AI Development Services',
 button: 'schedule-consultation'
 }
 });
 };

 const services = [
 {
 icon: Brain,
 title:"Generative AI",
 description:"We employ generative AI to develop technologically advanced automation solutions to meet the specific needs of businesses. We develop generative AI solutions that benefit businesses and consumers alike."
 },
 {
 icon: TrendingUp,
 title:"Machine Learning",
 description:"ImpTrax helps businesses adapt to transformative business practices to elevate products or services by identifying trends, detecting patterns, and decoding complex data to enhance efficiency and profitability."
 },
 {
 icon: Settings,
 title:"MLOps",
 description:"ImpTrax offers MLOps solutions to ensure businesses operationalize their machine learning models through pre-built accelerators, automated workflows, and best-in-class frameworks for greater operational efficiency."
 },
 {
 icon: Zap,
 title:"AIOps",
 description:"We at ImpTrax have developed expertise in combining natural language processing, machine learning, and data analytics to automate workflows in highly competitive IT environments to reduce downtime and costs."
 },
 {
 icon: Eye,
 title:"Computer Vision",
 description:"Whether you need to analyze images, recognize video content, or identify objects, ImpTrax helps you gain meaningful information for data extraction, collection, analytics, or security reasons."
 },
 {
 icon: MessageSquare,
 title:"Natural Language Processing (NLP)",
 description:"Develop chatbots, recognize speeches, evaluate texts, or translate with ImpTrax's Natural Language Processing (NLP) solutions to structure data for downstream applications to eliminate ambiguity and enhance creativity."
 },
 {
 icon: Brain,
 title:"Cognitive Services",
 description:"We ensure businesses have the latest functionalities to enhance customer experiences. We leverage cognitive AI to build virtual assistants to deliver personalized recommendations and enhance user experiences."
 },
 {
 icon: Bot,
 title:"RPA (Robotic Process Automation)",
 description:"Improve employee productivity and streamline business processes by automating repetitive tasks to reduce operational costs and improve revenue with ImpTrax's Robotic Process Automation (RPA) solutions."
 }
 ];

 const differentiators = [
 {
 icon: Target,
 title:"Tailored Solutions",
 description:"We craft customized AI and automation solutions, aligning technology with your unique business needs to drive efficiency, innovation, and a competitive edge."
 },
 {
 icon: CheckCircle,
 title:"End-to-End Expertise",
 description:"Our inclusive approach encompasses the entire project lifecycle, from discovery to development and beyond, ensuring flawless integration and lasting performance."
 },
 {
 icon: Database,
 title:"Diverse Technologies",
 description:"Ours is a versatile suite of technologies that cater to the broad spectrum of business services across industries to eliminate bottlenecks and improve efficiency."
 },
 {
 icon: Shield,
 title:"Proactive MLOps",
 description:"The best-in-class development practices ensure we deploy, manage, maintain, and secure the complete life-cycle of the solutions for concurrent improvement and reliability."
 },
 {
 icon: Users,
 title:"Human-Centric Design",
 description:"The user experience remains at the core of what we build. While developing automation solutions, we prioritize adaptability, customer experience, and intuitive interfaces."
 }
 ];

 const benefits = [
 {
 icon: TrendingUp,
 title:"Enhanced Efficiency",
 description:"Streamline operations and eliminate bottlenecks with intelligent automation solutions that work around the clock."
 },
 {
 icon: Target,
 title:"Competitive Advantage",
 description:"Stay ahead of the competition with cutting-edge AI technologies that how you operate and engage with customers."
 },
 {
 icon: BarChart3,
 title:"Data-Driven Insights",
 description:"Make informed decisions with powerful analytics that reveal patterns and opportunities hidden in your data."
 },
 {
 icon: Cog,
 title:"Cost Reduction",
 description:"Reduce operational costs through intelligent automation of repetitive tasks and optimized resource allocation."
 },
 {
 icon: Lightbulb,
 title:"Innovation Acceleration",
 description:"Accelerate innovation cycles and bring new products to market faster with AI-powered development processes."
 },
 {
 icon: Shield,
 title:"Risk Mitigation",
 description:"Minimize risks through predictive analytics and intelligent monitoring systems that identify issues before they impact your business."
 }
 ];

 const industries = [
 { name:"Healthcare", icon: Heart },
 { name:"Financial Services", icon: Building2 },
 { name:"Real Estate", icon: Home }
 ];

 return (
 <div className="min-h-screen bg-background ">
 <Header />
 {/* Hero Section */}
 <section className="relative bg-primary text-white py-24 overflow-hidden ">

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="mx-auto max-w-3xl animate-fade-in-up text-center space-y-6 ">

 {/* Main Heading */}
 <h1 className="leading-tight ">
 <span className="block ">Artificial Intelligence</span>
 <span>
 Development Services
 </span>
 </h1>

 {/* Subtitle */}
 <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/85 ">
 Enterprise AI and automation services: we help organizations reduce costs,
 grow revenue and keep a competitive edge through intelligent process automation.
 </p>

 {/* Stats Row */}
 <div className="flex flex-wrap justify-center gap-10 border-t border-white/15 pt-8 ">
 <div className="text-center">
 <div className="text-2xl font-medium tabular-nums text-white ">500+</div>
 <div className="text-sm text-white/70 ">Projects Delivered</div>
 </div>
 <div className="text-center">
 <div className="text-2xl font-medium tabular-nums text-white ">98%</div>
 <div className="text-sm text-white/70 ">Client Satisfaction</div>
 </div>
 <div className="text-center">
 <div className="text-2xl font-medium tabular-nums text-white ">24/7</div>
 <div className="text-sm text-white/70 ">Expert Support</div>
 </div>
 </div>

 {/* CTA Buttons */}
 <div className="flex flex-col justify-center gap-3 sm:flex-row ">
 <Button
 size="xl"
 className="group bg-white text-primary hover:bg-white/90"
 onClick={handleStartAIJourneyClick}
 >
 <span className="flex items-center ">
 Start your AI journey
 <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 " />
 </span>
 </Button>
 <Button
 variant="outline"
 size="xl"
 className="border-white/40 bg-transparent text-white hover:bg-white hover:text-primary"
 onClick={handleConsultExpertsClick}
 >
 <span className="flex items-center ">
 Consult our experts
 <MessageSquare className="ml-2 h-4 w-4 " />
 </span>
 </Button>
 </div>

 {/* Trust Indicators */}
 <div className="pt-8 ">
 <p className="mb-4 text-sm text-white/60 ">Industries we serve</p>
 <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/80 ">
 <span>Financial services</span>
 <span>Banking</span>
 <span>Healthcare</span>
 <span>Real estate</span>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Services Section */}
 <section className="py-24 bg-muted/40 ">
 <div className="container mx-auto px-4 ">
 {/* Section Header */}
 <div className="mb-12 space-y-4 text-center ">
 <h2 className="text-foreground ">
 AI &amp; automation services
 </h2>
 <p className="mx-auto max-w-2xl text-lg text-muted-foreground ">
 AI and automation solutions for enterprise operations, built to improve efficiency and growth.
 </p>
 </div>

 {/* Services Grid */}
 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
 {services.map((service, index) => {
 const IconComponent = service.icon;
 return (
 <div key={index} className="bg-card rounded-xl border border-border p-6 ">
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <IconComponent className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">{service.title}</h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">{service.description}</p>
 </div>
 );
 })}
 </div>
 </div>
 </section>

 {/* ImpTrax Differentiators Section */}
 <section className="py-24 bg-background ">
 <div className="container mx-auto px-4 ">
 <div className="mb-12 space-y-4 text-center ">
 <h2 className="text-foreground ">
 ImpTrax differentiators
 </h2>
 <p className="mx-auto max-w-2xl text-lg text-muted-foreground ">
 What sets ImpTrax apart in delivering AI and automation solutions that drive real business value.
 </p>
 </div>

 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {differentiators.map((differentiator, index) => {
 const IconComponent = differentiator.icon;
 return (
 <div key={index} className="rounded-xl border border-border bg-card p-6 ">
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <IconComponent className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">{differentiator.title}</h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">{differentiator.description}</p>
 </div>
 );
 })}
 </div>
 </div>
 </section>

 {/* Benefits of AI Automation Section */}
 <section className="py-24 bg-muted/40 ">
 <div className="container mx-auto px-4 ">
 <div className="mb-12 space-y-4 text-center ">
 <h2 className="text-foreground ">
 Benefits of AI automation
 </h2>
 <p className="mx-auto max-w-2xl text-lg text-muted-foreground ">
 AI-enabled machine learning, coupled with process automation, is fueling growth. The key benefits for your business.
 </p>
 </div>

 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {benefits.map((benefit, index) => {
 const IconComponent = benefit.icon;
 return (
 <div key={index} className="rounded-xl border border-border bg-card p-6 ">
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <IconComponent className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">{benefit.title}</h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">{benefit.description}</p>
 </div>
 );
 })}
 </div>
 </div>
 </section>

 {/* Industries Section */}
 <section className="py-24 ">
 <div className="container mx-auto px-4 ">
 <div className="mb-12 space-y-4 text-center ">
 <h2 className="text-foreground ">
 Industries we transform
 </h2>
 <p className="mx-auto max-w-2xl text-lg text-muted-foreground ">
 ImpTrax is transforming industries with AI. Take your industry to the next level with our AI solutions.
 </p>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
 {industries.map((industry, index) => {
 const IconComponent = industry.icon;
 return (
 <div key={index} className="rounded-xl border border-border bg-card p-6 text-center ">
 <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <IconComponent className="h-5 w-5 text-primary " />
 </div>
 <h3 className="text-sm font-medium text-foreground ">{industry.name}</h3>
 </div>
 );
 })}
 </div>
 </div>
 </section>

 {/* CTA Section */}
 <section className="py-24 ">
 <div className="container mx-auto px-4 ">
 <div className="rounded-xl bg-primary px-6 py-16 text-center text-primary-foreground ">
 <h2 className="mb-4 ">
 Ready to Transform Your Business with AI &amp; Automation?
 </h2>
 <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/85 ">
 Partner with ImpTrax to put artificial intelligence and automation to work for your
 organization. Our team delivers business outcomes quickly and adds strategic value.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center ">
 <Button size="xl" className="group bg-white text-primary hover:bg-white/90" onClick={handleGetStartedTodayClick}>
 Tell Us About Your Project
 <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 " />
 </Button>
 <Button variant="outline" size="xl" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-white hover:text-primary " onClick={handleScheduleConsultationClick}>
 Schedule Consultation
 </Button>
 </div>
 </div>
 </div>
 </section>
 <Footer />
 </div>
 );
};

export default AIDevelopmentServices;