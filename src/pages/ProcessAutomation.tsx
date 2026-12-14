import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowRight, Zap, Target, TrendingUp, Shield, Clock, DollarSign } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Custom CSS animations
const customStyles = `
 @keyframes float {
 0%, 100% { : translateY(0px); }
 50% { : translateY(-20px); }
 }

 @keyframes shimmer {
 0% { : translateX(-100%); }
 100% { : translateX(100%); }
 }

 @keyframes fade-in-up {
 0% {
 opacity: 0;
 : translateY(30px);
 }
 100% {
 opacity: 1;
 : translateY(0);
 }
 }

 . {
 animation: float 6s ease-in-out infinite;
 }

 . {
 animation: shimmer 3s ease-in-out infinite;
 }

 .animate-fade-in-up {
 animation: fade-in-up 0.8s ease-out forwards;
 }

 . {
 animation-delay: 0.2s;
 }

 . {
 animation-delay: 0.4s;
 }

 . {
 animation-delay: 0.7s;
 }

 . {
 animation-delay: 1s;
 }
`;

const ProcessAutomation = () => {
 const navigate = useNavigate();
 const [activeTab, setActiveTab] = useState("overview");
 const [isVisible, setIsVisible] = useState(false);

 useEffect(() => {
 setIsVisible(true);

 // SEO Meta Tags
 document.title = "Process Automation Solutions | Business Process Automation | ImpTrax";

 const metaDescription = document.querySelector('meta[name="description"]');
 if (metaDescription) {
 metaDescription.setAttribute('content', 'Transform your business with ImpTrax intelligent process automation solutions. Streamline operations, reduce costs, and eliminate errors with RPA and workflow automation.');
 } else {
 const meta = document.createElement('meta');
 meta.name = 'description';
 meta.content = 'Transform your business with ImpTrax intelligent process automation solutions. Streamline operations, reduce costs, and eliminate errors with RPA and workflow automation.';
 document.head.appendChild(meta);
 }

 // Keywords meta tag
 const metaKeywords = document.querySelector('meta[name="keywords"]');
 if (metaKeywords) {
 metaKeywords.setAttribute('content', 'process automation, business process automation, RPA, robotic process automation, workflow automation, intelligent automation, business efficiency');
 } else {
 const keywordsMeta = document.createElement('meta');
 keywordsMeta.name = 'keywords';
 keywordsMeta.content = 'process automation, business process automation, RPA, robotic process automation, workflow automation, intelligent automation, business efficiency';
 document.head.appendChild(keywordsMeta);
 }

 // Open Graph tags
 const ogTitle = document.querySelector('meta[property="og:title"]');
 if (ogTitle) {
 ogTitle.setAttribute('content', 'Process Automation Solutions | Business Process Automation | ImpTrax');
 }

 const ogDescription = document.querySelector('meta[property="og:description"]');
 if (ogDescription) {
 ogDescription.setAttribute('content', 'Transform your business with ImpTrax intelligent process automation solutions. Streamline operations, reduce costs, and eliminate errors with RPA and workflow automation.');
 }
 }, []);

 const handleGetStartedClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'Process Automation',
 button: 'Tell Us About Your Project'
 }
 });
 };

 const handleScheduleConsultationClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'Process Automation',
 button: 'schedule-consultation'
 }
 });
 };

 const handleLearnMoreClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'Process Automation',
 button: 'learn-more'
 }
 });
 };

 const benefits = [
 {
 icon: <Clock className="w-6 h-6 " />,
 title: "Increased Speed",
 description: "Eliminate manual bottlenecks and accelerate your business processes by up to 80%"
 },
 {
 icon: <DollarSign className="w-6 h-6 " />,
 title: "Cost Reduction",
 description: "Reduce operational costs through streamlined workflows and reduced human intervention"
 },
 {
 icon: <Shield className="w-6 h-6 " />,
 title: "Error Reduction",
 description: "Minimize human errors and ensure consistent, reliable process execution"
 },
 {
 icon: <TrendingUp className="w-6 h-6 " />,
 title: "Quality Improvement",
 description: "Enhance output quality through standardized, repeatable automated processes"
 }
 ];

 const automationTypes = [
 {
 title: "Business Process Automation",
 description: "Comprehensive automation covering end-to-end business workflows",
 features: ["Data management", "Workflow optimization", "System integration", "Reporting automation"]
 },
 {
 title: "Robotic Process Automation (RPA)",
 description: "Front-end automation that emulates human interactions with systems",
 features: ["Email processing", "Data extraction", "Form filling", "System queries"]
 },
 {
 title: "Intelligent Automation",
 description: "AI-powered automation that learns and adapts to complex scenarios",
 features: ["Decision making", "Pattern recognition", "Predictive analysis", "Adaptive workflows"]
 }
 ];

 const useCases = [
 {
 industry: "Financial Services",
 processes: ["Invoice processing", "Loan approvals", "Compliance reporting", "Customer onboarding"]
 },
 {
 industry: "Healthcare",
 processes: ["Patient registration", "Claims processing", "Appointment scheduling", "Medical records management"]
 },
 {
 industry: "Manufacturing",
 processes: ["Inventory management", "Quality control", "Supply chain optimization", "Production scheduling"]
 },
 {
 industry: "Retail",
 processes: ["Order processing", "Customer service", "Inventory tracking", "Price optimization"]
 }
 ];

 return (
 <>
 <style dangerouslySetInnerHTML={{ __html: customStyles }} />
 <Header />
 <div className="min-h-screen bg-white ">
 {/* Hero Section */}
 <section className="relative py-20 overflow-hidden ">
 {/* Animated Background Elements */}
 <div className="hidden ">
 </div>

 <div className="container mx-auto px-4 relative ">
 <div className={`max-w-4xl mx-auto text-center transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
 <Badge variant="outline" className="mb-6 px-4 py-2 hover:animate-none transition-all duration-300 ">
 <Zap className="w-4 h-4 mr-2 " />
 Process Automation Solutions
 </Badge>
 <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary ">
 Process Automation Solutions - Transform Your Business with Intelligent Automation
 </h1>
 <p className={`text-xl text-muted-foreground mb-8 leading-relaxed transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
 Streamline operations, reduce costs, and eliminate errors with ImpTrax's comprehensive process automation solutions.
 From simple task automation to complex workflow orchestration, we help businesses achieve operational excellence.
 </p>
 <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
 <Button
 size="lg"
 variant="corporate"
 onClick={handleGetStartedClick}
 className="text-lg px-8 py-6 transition-all duration-300 hover:shadow-lg group"
 >
 Tell Us About Your Project
 <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition duration-300 " />
 </Button>
 <Button
 size="lg"
 variant="outline"
 onClick={handleScheduleConsultationClick}
 className="text-lg px-8 py-6 transition-all duration-300 hover:shadow-lg hover:bg-primary/5"
 >
 Schedule Consultation
 </Button>
 </div>
 </div>
 </div>
 </section>

 {/* What is Process Automation */}
 <section className="py-20 bg-muted/30 relative overflow-hidden ">
 {/* Floating Elements */}

 <div className="container mx-auto px-4 ">
 <div className="max-w-4xl mx-auto ">
 <h2 className="text-4xl font-bold text-center mb-12 hover:text-primary transition-colors duration-300 ">What is Process Automation?</h2>
 <div className="prose prose-lg max-w-none text-muted-foreground space-y-6 ">
 <div className="transition-all duration-300 hover:shadow-lg bg-white/50 backdrop-blur-sm rounded-lg p-6 border border-primary/10 ">
 <p className="text-xl leading-relaxed mb-0 ">
 Process automation streamlines business operations by removing manual inputs, which decreases errors,
 increases delivery speed, boosts quality, minimizes costs, and simplifies workflows. It incorporates
 software tools, people, and processes to create completely automated workflows.
 </p>
 </div>
 <div className="transition-all duration-300 hover:shadow-lg bg-white/50 backdrop-blur-sm rounded-lg p-6 border border-accent/10 ">
 <p className="text-lg leading-relaxed mb-0 ">
 Think of it like a modern car wash system - from payment processing to the final rinse, every step
 is seamlessly automated using sensors, software, and mechanical systems. Similarly, ImpTrax helps
 businesses automate their complex processes, creating efficient, error-free operations.
 </p>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Benefits Section */}
 <section className="py-20 relative ">
 <div className="container mx-auto px-4 ">
 <div className="text-center mb-16 ">
 <h2 className="text-4xl font-bold mb-6 hover:text-primary transition-colors duration-300 ">Why Choose Process Automation?</h2>
 <p className="text-xl text-muted-foreground max-w-3xl mx-auto ">
 Transform your business operations with measurable benefits that drive growth and efficiency.
 </p>
 </div>
 <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 ">
 {benefits.map((benefit, index) => (
 <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 group border-0 bg-white hover: hover:">
 <CardHeader>
 <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300 ">
 {benefit.icon}
 </div>
 <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300 ">{benefit.title}</CardTitle>
 </CardHeader>
 <CardContent>
 <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300 ">{benefit.description}</p>
 </CardContent>
 </Card>
 ))}
 </div>
 </div>
 </section>

 {/* Types of Automation */}
 <section className="py-20 bg-muted/30 relative overflow-hidden ">
 {/* Animated Background Pattern */}
 <div className="absolute inset-0 opacity-30 ">
 </div>

 <div className="container mx-auto px-4 relative ">
 <div className="text-center mb-16 ">
 <h2 className="text-4xl font-bold mb-6 hover:text-primary transition-colors duration-300 ">Our Automation Solutions</h2>
 <p className="text-xl text-muted-foreground max-w-3xl mx-auto ">
 From basic task automation to intelligent AI-powered workflows, we offer comprehensive solutions.
 </p>
 </div>
 <div className="grid lg:grid-cols-3 gap-8 ">
 {automationTypes.map((type, index) => (
 <Card key={index} className="hover:shadow-lg transition-all duration-300 group border-0 bg-white hover: hover: backdrop-blur-sm ">
 <CardHeader className="relative ">
 <CardTitle className="text-xl text-primary group-hover:text-accent transition-colors duration-300 relative z-10 ">{type.title}</CardTitle>
 <CardDescription className="text-base group-hover:text-foreground transition-colors duration-300 relative z-10 ">{type.description}</CardDescription>
 </CardHeader>
 <CardContent className="relative z-10 ">
 <ul className="space-y-3 ">
 {type.features.map((feature, idx) => (
 <li key={idx} className="flex items-center group-hover:translate-x-2 transition duration-300 " style={{transitionDelay: `${idx * 100}ms`}}>
 <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0 group-hover:text-primary transition-all duration-300 " />
 <span className="text-sm group-hover:text-foreground transition-colors duration-300 ">{feature}</span>
 </li>
 ))}
 </ul>
 </CardContent>
 </Card>
 ))}
 </div>
 </div>
 </section>

 {/* Use Cases by Industry */}
 <section className="py-20 relative ">
 {/* Floating Geometric Shapes */}

 <div className="container mx-auto px-4 ">
 <div className="text-center mb-16 ">
 <h2 className="text-4xl font-bold mb-6 hover:text-primary transition-colors duration-300 ">Industry Applications</h2>
 <p className="text-xl text-muted-foreground max-w-3xl mx-auto ">
 Process automation delivers value across every industry. See how ImpTrax can your sector.
 </p>
 </div>
 <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 ">
 {useCases.map((useCase, index) => (
 <Card key={index} className="hover:shadow-lg transition-all duration-300 group border-0 bg-white hover: hover: relative overflow-hidden ">
 {/* Card Background Animation */}

 <CardHeader className="relative z-10 ">
 <CardTitle className="text-lg text-primary group-hover:text-accent transition-colors duration-300 ">{useCase.industry}</CardTitle>
 </CardHeader>
 <CardContent className="relative z-10 ">
 <ul className="space-y-3 ">
 {useCase.processes.map((process, idx) => (
 <li key={idx} className="flex items-start group-hover:translate-x-1 transition duration-300 " style={{transitionDelay: `${idx * 75}ms`}}>
 <Target className="w-4 h-4 text-accent mr-3 mt-0.5 flex-shrink-0 group-hover:text-primary transition-all duration-300 " />
 <span className="text-sm group-hover:text-foreground transition-colors duration-300 ">{process}</span>
 </li>
 ))}
 </ul>
 </CardContent>
 </Card>
 ))}
 </div>
 </div>
 </section>

 {/* Implementation Process */}
 <section className="py-20 bg-muted/30 relative overflow-hidden ">
 {/* Animated Connection Lines */}
 <div className="absolute inset-0 opacity-20 ">
 <svg className="w-full h-full " viewBox="0 0 1200 400 ">
 <path d="M100 200 Q300 100 500 200 T900 200 L1100 200 " stroke="currentColor " strokeWidth="2 " fill="none " className="text-primary " />
 </svg>
 </div>

 <div className="container mx-auto px-4 relative ">
 <div className="text-center mb-16 ">
 <h2 className="text-4xl font-bold mb-6 hover:text-primary transition-colors duration-300 ">Our Implementation Process</h2>
 <p className="text-xl text-muted-foreground max-w-3xl mx-auto ">
 ImpTrax follows a proven methodology to ensure successful automation implementation.
 </p>
 </div>
 <div className="max-w-6xl mx-auto ">
 <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 ">
 {[
 { step: "1", title: "Identify", desc: "Analyze current processes and identify automation opportunities " },
 { step: "2", title: "Design", desc: "Create detailed automation workflows and system architecture " },
 { step: "3", title: "Develop", desc: "Build and configure automation solutions using best practices " },
 { step: "4", title: "Test", desc: "Thoroughly test all automated processes before deployment " },
 { step: "5", title: "Deploy", desc: "Implement solutions with minimal disruption to operations " }
 ].map((phase, index) => (
 <div key={index} className="text-center group ">
 <div className="w-16 h-16 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 transition-all duration-300 shadow-lg group-hover:shadow-lg relative bg-primary ">
 <span className="relative z-10 ">{phase.step}</span>
 </div>
 <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300 ">{phase.title}</h3>
 <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300 ">{phase.desc}</p>
 </div>
 ))}
 </div>
 </div>
 </div>
 </section>

 {/* CTA Section */}
 <section className="py-20 bg-primary text-white relative overflow-hidden ">
 {/* Animated Background Elements */}
 <div className="hidden ">
 </div>

 <div className="container mx-auto px-4 text-center relative ">
 <h2 className="text-4xl font-bold mb-6 animate-fade-in-up ">Ready to Automate Your Processes?</h2>
 <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90 animate-fade-in-up ">
 Join hundreds of businesses that have transformed their operations with ImpTrax process automation solutions.
 Let's discuss how we can streamline your workflows and boost your efficiency.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up ">
 <Button
 size="lg"
 variant="secondary"
 onClick={handleScheduleConsultationClick}
 className="text-lg px-8 py-6 transition-all duration-300 hover:shadow-lg group"
 >
 Schedule Free Consultation
 <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition duration-300 " />
 </Button>
 <Button
 size="lg"
 variant="outline"
 onClick={handleLearnMoreClick}
 className="text-lg px-8 py-6 border-white text-white bg-white/10 backdrop-blur-sm hover:bg-white hover:text-primary transition-all duration-300 hover:shadow-lg"
 >
 Learn More
 </Button>
 </div>
 </div>
 </section>
 </div>
 <Footer />
 </>
 );
};

export default ProcessAutomation;