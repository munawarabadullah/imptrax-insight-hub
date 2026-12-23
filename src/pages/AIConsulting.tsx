import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Users, Award, Shield, CheckCircle, Star, TrendingUp, Zap, Target, Clock, BarChart3, Heart, Building2, Home, Sparkles, MessageSquare, Bot, Eye, Cog, FileText } from "lucide-react";

const AIConsulting = () => {
 const navigate = useNavigate();

 useEffect(() => {
 // SEO Meta Tags
 document.title ="AI Consulting Services | ImpTrax - Expert Artificial Intelligence Guidance";

 const metaDescription = document.querySelector('meta[name="description"]');
 if (metaDescription) {
 metaDescription.setAttribute('content', 'Expert AI consulting services from ImpTrax. Get strategic guidance on AI implementation, model design, and digital transformation with 23+ years of experience.');
 } else {
 const meta = document.createElement('meta');
 meta.name = 'description';
 meta.content = 'Expert AI consulting services from ImpTrax. Get strategic guidance on AI implementation, model design, and digital transformation with 23+ years of experience.';
 document.head.appendChild(meta);
 }
 }, []);

 const handleGetAIConsultationClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'AI Consulting',
 button: 'get-ai-consultation'
 }
 });
 };

 const handleScheduleConsultationClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'AI Consulting',
 button: 'schedule-consultation'
 }
 });
 };

 const handleDownloadAIGuideClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'AI Consulting',
 button: 'download-ai-guide'
 }
 });
 };

 const stats = [
 { number:"23+", label:"Years of Experience " },
 { number:"500+", label:"Projects Delivered " },
 { number:"150+", label:"AI Specialists " },
 { number:"95%", label:"Client Satisfaction " }
 ];

 const services = [
 {
 icon: Brain,
 title:"AI Strategy Consulting",
 description:"We deliver tailored AI launch strategies, define scalable architectures, and assess economic viability. Our services include expert guidance on model selection, security, compliance, and cost optimization."
 },
 {
 icon: Target,
 title:"Proof of Concept Development",
 description:"We develop and train modular AI components as proof of concept to validate technical feasibility and mitigate implementation risks early in the development process."
 },
 {
 icon: Zap,
 title:"MVP Development",
 description:"An AI MVP enables faster rollout and early ROI with reduced risk. We deliver functional MVPs covering full-cycle development, AI model design, and comprehensive quality assurance."
 },
 {
 icon: TrendingUp,
 title:"AI Model Design & Training",
 description:"We design and train proprietary AI/ML models including CNNs, RNNs, and GANs for tasks such as NLP, image recognition, and content generation with >95% accuracy."
 },
 {
 icon: Shield,
 title:"AI Support & Optimization",
 description:"We ensure continuous AI performance through real-time monitoring, model tuning, and integration of new data sources to maximize business value."
 },
 {
 icon: BarChart3,
 title:"AI Audit & Assessment",
 description:"Our experts conduct in-depth audits to diagnose issues, optimize model performance, and upgrade AI components for enhanced business outcomes."
 }
 ];

 const capabilities = [
 {
 icon: Sparkles,
 title:"Generative AI",
 description:"Solutions that produce new forms of creative content including text, images, 3D models, audio, video, and computer code based on specified parameters."
 },
 {
 icon: FileText,
 title:"Natural Language Processing",
 description:"AI systems that understand, interpret, and generate human language for text classification, sentiment analysis, entity recognition, and translation."
 },
 {
 icon: Bot,
 title:"Conversational AI",
 description:"Chatbots and virtual assistants that rely on NLP and machine learning to understand and respond in natural, contextually relevant ways."
 },
 {
 icon: BarChart3,
 title:"Predictive Analytics",
 description:"Software designed to handle data aggregation, processing, and analysis tasks to produce accurate forecasts and intelligent prescriptions."
 },
 {
 icon: Eye,
 title:"Computer Vision",
 description:"Software that automatically captures and interprets information from image and video data with user-defined actions for visual recognition."
 },
 {
 icon: Cog,
 title:"Business Automation",
 description:"Software employing machine learning and deep learning techniques to automate complex business workflows from data intake to decision making."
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
 <section className="relative py-24 overflow-hidden bg-muted/40 ">

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="mx-auto max-w-4xl text-center ">
 <h1 className="mb-6 text-foreground ">
 Artificial Intelligence{""}
 <span className="text-primary ">
 Consulting Services
 </span>
 </h1>
 <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground ">
 Leverage expert guidance on AI technologies and effective integration into business operations.
 ImpTrax designs state-of-the-art solutions tailored to your unique needs, ensuring optimal project cost and minimized risks.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center ">
 <Button size="lg" onClick={handleGetAIConsultationClick}>
 Get AI Consultation
 <ArrowRight className="ml-2 h-4 w-4 " />
 </Button>
 </div>
 </div>
 </div>
 </section>

 {/* Stats Section */}
 <section className="py-12 bg-background ">
 <div className="container mx-auto px-4 ">
 <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 ">
 {stats.map((stat, index) => (
 <div key={index} className="text-center ">
 <div className="mb-2 text-2xl font-medium tabular-nums text-primary ">
 {stat.number}
 </div>
 <div className="text-sm text-muted-foreground ">
 {stat.label}
 </div>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* How We Help Section */}
 <section className="py-24 ">
 <div className="container mx-auto px-4 ">
 <div className="mx-auto mb-12 max-w-2xl text-center ">
 <h2 className="mb-4 text-foreground ">
 How We Help
 </h2>
 <p className="text-lg text-muted-foreground ">
 With 23+ years of experience in artificial intelligence and 150+ IT professionals on board,
 ImpTrax provides comprehensive assistance across AI implementation to help businesses design,
 develop, and seamlessly maintain cutting-edge AI solutions.
 </p>
 </div>

 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
 {services.map((service, index) => {
 const IconComponent = service.icon;
 return (
 <div key={index}>
 <div className="h-full rounded-xl border border-border bg-card p-6 ">
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <IconComponent className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">
 {service.title}
 </h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 {service.description}
 </p>
 </div>
 </div>
 );
 })}
 </div>
 </div>
 </section>

 {/* AI Capabilities Section */}
 <section className="py-24 bg-muted/40 ">

 <div className="container mx-auto px-4 ">
 <div className="mx-auto mb-12 max-w-2xl text-center ">
 <h2 className="mb-4 text-foreground ">
 AI Software and Capabilities We{""}
 <span className="text-primary ">
 Specialize In
 </span>
 </h2>
 <p className="text-lg text-muted-foreground ">
 With practical experience across multiple industries, ImpTrax tailors AI solutions
 to the specific needs of each domain, delivering cutting-edge capabilities.
 </p>
 </div>

 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
 {capabilities.map((capability, index) => {
 const IconComponent = capability.icon;
 return (
 <div key={index}>
 <div className="h-full rounded-xl border border-border bg-card p-6 ">
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <IconComponent className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">
 {capability.title}
 </h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 {capability.description}
 </p>
 </div>
 </div>
 );
 })}
 </div>
 </div>
 </section>

 {/* Industries Section */}
 <section className="py-24 ">
 <div className="container mx-auto px-4 ">
 <div className="mx-auto mb-12 max-w-2xl text-center ">
 <h2 className="mb-4 text-foreground ">
 Industries We{""}
 <span className="text-primary ">
 Transform
 </span>
 </h2>
 <p className="text-lg text-muted-foreground ">
 ImpTrax delivers specialized AI solutions across key industries,
 understanding unique challenges and regulatory requirements.
 </p>
 </div>

 <div className="grid gap-6 md:grid-cols-3 ">
 {industries.map((industry, index) => {
 const IconComponent = industry.icon;
 return (
 <div key={index} className="text-center ">
 <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <IconComponent className="h-5 w-5 text-primary " />
 </div>
 <h3 className="text-sm font-medium text-foreground ">
 {industry.name}
 </h3>
 </div>
 );
 })}
 </div>
 </div>
 </section>

 {/* CTA Section */}
 <section className="py-24 bg-primary ">
 <div className="container mx-auto px-4 ">
 <div className="mx-auto max-w-3xl text-center ">
 <h2 className="mb-4 text-primary-foreground ">
 Ready to Transform Your Business with AI?
 </h2>
 <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/85 ">
 Get expert AI consulting from ImpTrax and put artificial intelligence to work
 for your organization. Let's discuss your AI strategy today.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center ">
 <Button size="lg" className="bg-white text-primary hover:bg-white/90 " onClick={handleScheduleConsultationClick}>
 Schedule Consultation
 <ArrowRight className="ml-2 h-4 w-4 " />
 </Button>
 <Button variant="outline" size="lg" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-white hover:text-primary " onClick={handleDownloadAIGuideClick}>
 Download AI Guide
 </Button>
 </div>
 </div>
 </div>
 </section>

 <Footer />
 </div>
 );
};

export default AIConsulting;