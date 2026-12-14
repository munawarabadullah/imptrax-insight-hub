import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowRight, BarChart3, TrendingUp, Eye, Shield, Clock, Target, Database, FileText, Users, Zap, AlertTriangle, Brain, Calendar, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const BusinessIntelligence = () => {
 const navigate = useNavigate();
 const [activeTab, setActiveTab] = useState("overview");

 useEffect(() => {
 // SEO Meta Tags
 document.title ="Business Intelligence Services | Data Analytics & BI Solutions | ImpTrax";

 const metaDescription = document.querySelector('meta[name="description"]');
 if (metaDescription) {
 metaDescription.setAttribute('content', 'Transform data into strategic advantage with ImpTrax Business Intelligence services. Expert BI solutions, data analytics, reporting, and visualization for enterprise growth.');
 } else {
 const meta = document.createElement('meta');
 meta.name = 'description';
 meta.content = 'Transform data into strategic advantage with ImpTrax Business Intelligence services. Expert BI solutions, data analytics, reporting, and visualization for enterprise growth.';
 document.head.appendChild(meta);
 }

 // Keywords meta tag
 const metaKeywords = document.querySelector('meta[name="keywords"]');
 if (metaKeywords) {
 metaKeywords.setAttribute('content', 'business intelligence, data analytics, BI solutions, data visualization, reporting, dashboard, data warehouse, predictive analytics, enterprise analytics');
 } else {
 const keywordsMeta = document.createElement('meta');
 keywordsMeta.name = 'keywords';
 keywordsMeta.content = 'business intelligence, data analytics, BI solutions, data visualization, reporting, dashboard, data warehouse, predictive analytics, enterprise analytics';
 document.head.appendChild(keywordsMeta);
 }

 // Open Graph tags
 const ogTitle = document.querySelector('meta[property="og:title"]');
 if (ogTitle) {
 ogTitle.setAttribute('content', 'Business Intelligence Services | Data Analytics & BI Solutions | ImpTrax');
 }

 const ogDescription = document.querySelector('meta[property="og:description"]');
 if (ogDescription) {
 ogDescription.setAttribute('content', 'Transform data into strategic advantage with ImpTrax Business Intelligence services. Expert BI solutions, data analytics, reporting, and visualization for enterprise growth.');
 }
 }, []);

 const handleGetStartedClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'business-intelligence',
 button: 'Tell Us About Your Project'
 }
 });
 };

 const handleScheduleConsultationClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'business-intelligence',
 button: 'Tell Us About Your Project'
 }
 });
 };

 const challenges = [
 {
 icon: <Target className="w-6 h-6 " />,
 title:"Evidence-Based Decision Making",
 description:"Transform your business with accurate insights derived from comprehensive data processing and analysis"
 },
 {
 icon: <Eye className="w-6 h-6 " />,
 title:"Enhanced Business Process Transparency",
 description:"Get full visibility into your enterprise's financial health and performance with comprehensive reports"
 },
 {
 icon: <Shield className="w-6 h-6 " />,
 title:"Preventive Issue Resolution",
 description:"Detect business issues early and take well-planned corrective actions with minimal consequences"
 }
 ];

 const services = [
 {
 icon: <FileText className="w-8 h-8 " />,
 title:"Report Design",
 description:"Custom reports using both off-the-shelf software and web-based solutions. Enable predefined reports or self-service reporting for custom insights.",
 features: ["Custom report creation","Self-service reporting","Web-based solutions","Predefined templates"]
 },
 {
 icon: <BarChart3 className="w-8 h-8 " />,
 title:"Analytical Reporting",
 description:"Advanced analytical algorithms that identify patterns in historical data and calculate key business metrics with predictions.",
 features: ["Pattern identification","Key metrics calculation","Predictive analytics","Process improvement recommendations"]
 },
 {
 icon: <Clock className="w-8 h-8 " />,
 title:"Operational Reporting",
 description:"Continuous monitoring of system states, detecting issues and enabling proactive responses to changes in real-time.",
 features: ["System monitoring","Issue detection","Proactive responses","Operational insights"]
 },
 {
 icon: <Zap className="w-8 h-8 " />,
 title:"Real-Time Reporting",
 description:"Process streaming data for real-time reporting, enabling quick decision-making and rapid response to changes.",
 features: ["Streaming data processing","Real-time insights","Quick decision support","Instant notifications"]
 }
 ];

 const expertise = [
 {
 title:"Data Collection & Processing",
 description:"Comprehensive data gathering from multiple sources with advanced processing capabilities",
 technologies: ["ETL Pipelines","Data Lakes","Cloud Integration","API Connections"]
 },
 {
 title:"Advanced Analytics",
 description:"Sophisticated analytical models and algorithms for deep business insights",
 technologies: ["Machine Learning","Statistical Analysis","Predictive Modeling","Pattern Recognition"]
 },
 {
 title:"Data Visualization",
 description:"Interactive dashboards and visual representations for clear data interpretation",
 technologies: ["Interactive Dashboards","Custom Charts","Mobile Responsive","Real-time Updates"]
 },
 {
 title:"Business Intelligence Strategy",
 description:"Strategic planning and implementation guidance for BI transformation",
 technologies: ["BI Roadmapping","ROI Analysis","Change Management","Training Programs"]
 }
 ];

 const benefits = [
 {
 icon: <TrendingUp className="w-6 h-6 " />,
 title:"Operational Efficiency",
 description:"Unlock new dimensions of operational efficiency through data-driven insights and process optimization"
 },
 {
 icon: <Eye className="w-6 h-6 " />,
 title:"Process Visibility",
 description:"Increase process visibility across your organization with comprehensive monitoring and reporting"
 },
 {
 icon: <Users className="w-6 h-6 " />,
 title:"Enhanced User Experience",
 description:"Improve user experience through better understanding of customer behavior and preferences"
 },
 {
 icon: <Target className="w-6 h-6 " />,
 title:"Strategic Decision Making",
 description:"Make informed strategic decisions based on accurate data analysis and business intelligence"
 },
 {
 icon: <Database className="w-6 h-6 " />,
 title:"Data-Driven Culture",
 description:"Foster a data-driven culture that maximizes the potential of your organizational data"
 },
 {
 icon: <Brain className="w-6 h-6 " />,
 title:"Actionable Insights",
 description:"Generate actionable insights that provide clear guidance for business decisions and growth"
 }
 ];

 const industries = [
 {
 name:"Automotive",
 description:"Supply chain optimization, quality control, and performance analytics"
 },
 {
 name:"Finance",
 description:"Risk assessment, fraud detection, and regulatory compliance reporting"
 },
 {
 name:"Telecommunications",
 description:"Network performance monitoring, customer analytics, and service optimization"
 },
 {
 name:"Retail",
 description:"Customer behavior analysis, inventory management, and sales forecasting"
 },
 {
 name:"Healthcare",
 description:"Patient outcomes analysis, operational efficiency, and compliance monitoring"
 },
 {
 name:"Manufacturing",
 description:"Production optimization, quality metrics, and predictive maintenance"
 }
 ];

 const stats = [
 { number:"85%", label:"Decision Accuracy Improvement " },
 { number:"60%", label:"Faster Data Processing " },
 { number:"40%", label:"Cost Reduction " }
 ];

 return (
 <>
 <Header />
 <div className="min-h-screen bg-white ">
 {/* Hero Section */}
 <section className="relative py-24 overflow-hidden ">
 {/* Enhanced Background with Multiple Gradients */}

 {/* Animated Background Elements */}

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="max-w-5xl mx-auto text-center ">
 {/* Enhanced Badge */}
 <Badge variant="outline" className="mb-8 px-6 py-3 text-sm font-medium border-primary/30 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-lg transition-all duration-300 ">
 <BarChart3 className="w-5 h-5 mr-2 text-primary " />
 Business Intelligence Services
 </Badge>

 {/* Enhanced Title with Better Typography */}
 <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.2] pb-4 text-primary ">
 Business Intelligence Services
 <span className="mt-2 block text-xl md:text-2xl font-medium text-muted-foreground ">
 Transform Data into Strategic Advantage
 </span>
 </h1>

 {/* Enhanced Description */}
 <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed max-w-4xl mx-auto font-light ">
 Make data your business driver with comprehensive business intelligence capabilities.
 <span className="block mt-2 text-lg md:text-xl ">
 Collect, process, analyze, and visualize data across your organization for actionable insights that drive growth.
 </span>
 </p>

 {/* Enhanced Buttons */}
 <div className="flex flex-col sm:flex-row gap-6 justify-center items-center ">
 <Button
 size="lg"
 variant="corporate"
 onClick={handleGetStartedClick}
 className="text-lg px-10 py-7 font-semibold shadow-corporate transition-all duration-300 bg-primary hover: hover: border-0 relative overflow-hidden group"
 >
 <span className="relative z-10 ">Start Your BI Journey</span>
 <ArrowRight className="ml-3 w-5 h-5 relative z-10 group-hover:translate-x-1 transition duration-300 " />
 </Button>
 <Button
 size="lg"
 variant="outline"
 onClick={handleScheduleConsultationClick}
 className="text-lg px-10 py-7 font-semibold border-2 border-primary/30 hover:border-primary/60 hover:bg-primary/5 backdrop-blur-sm bg-white/80 shadow-lg hover:shadow-lg transition-all duration-300"
 >
 Schedule Consultation
 </Button>
 </div>

 {/* Trust Indicators */}
 <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground ">
 <div className="flex items-center gap-2 ">
 <Shield className="w-4 h-4 text-primary " />
 <span>Enterprise Security</span>
 </div>
 <div className="flex items-center gap-2 ">
 <Clock className="w-4 h-4 text-primary " />
 <span>24/7 Support</span>
 </div>
 <div className="flex items-center gap-2 ">
 <Target className="w-4 h-4 text-primary " />
 <span>Proven Results</span>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Statistics Section */}
 <section className="py-20 bg-primary text-white relative overflow-hidden ">
 {/* Background Pattern */}
 <div className="hidden ">
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 {/* Section Header */}
 <div className="text-center mb-12 ">
 <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white ">
 Proven Results That Drive Success
 </h2>
 <p className="text-lg text-white/70 max-w-2xl mx-auto ">
 Our business intelligence solutions deliver measurable improvements across key performance metrics
 </p>
 </div>

 {/* Enhanced Stats Grid */}
 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16 py-12 max-w-6xl mx-auto ">
 {stats.map((stat, index) => (
 <div key={index} className="text-center group ">
 {/* Stat Card */}
 <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:shadow-corporate h-80 flex flex-col justify-center ">
 {/* Icon Background */}
 <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/30 transition-colors duration-300 ">
 {index === 0 && <Target className="w-8 h-8 text-accent " />}
 {index === 1 && <Zap className="w-8 h-8 text-accent " />}
 {index === 2 && <TrendingUp className="w-8 h-8 text-accent " />}
 </div>

 {/* Number */}
 <div className="text-5xl md:text-6xl font-bold text-accent mb-4 tracking-tight leading-none transition duration-300 ">
 {stat.number}
 </div>

 {/* Label */}
 <div className="text-white/70 font-medium text-base md:text-lg tracking-wide leading-tight min-h-[3rem] flex items-center justify-center px-2 ">
 {stat.label}
 </div>

 {/* Decorative Line */}
 <div className="w-12 h-1 bg-accent rounded-full mx-auto mt-4 group-hover:w-16 transition-all duration-300 " />
 </div>
 </div>
 ))}
 </div>

 {/* Bottom CTA */}
 <div className="text-center mt-12 ">
 <p className="text-white/70 text-lg ">
 Join hundreds of companies already transforming their business with our BI solutions
 </p>
 </div>
 </div>
 </section>

 {/* Challenges We Solve */}
 <section className="py-24 relative ">
 {/* Background Elements */}

 <div className="container mx-auto px-4 relative z-10 ">
 {/* Enhanced Section Header */}
 <div className="text-center mb-20 ">
 <Badge variant="outline" className="mb-6 px-4 py-2 border-primary/30 bg-primary/5 ">
 <AlertTriangle className="w-4 h-4 mr-2 text-primary " />
 Business Challenges
 </Badge>
 <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary ">
 Challenges We Solve
 </h2>
 <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed ">
 Transform your business operations with evidence-based insights and comprehensive data intelligence.
 <span className="block mt-2 text-lg text-muted-foreground/80 ">
 Overcome common business intelligence obstacles with our proven solutions.
 </span>
 </p>
 </div>

 {/* Enhanced Cards Grid */}
 <div className="grid md:grid-cols-3 gap-8 lg:gap-12 ">
 {challenges.map((challenge, index) => (
 <Card key={index} className="group text-center hover:shadow-corporate transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:bg-white relative overflow-hidden ">
 {/* Card Background Gradient */}

 <CardHeader className="relative z-10 pb-4 ">
 {/* Enhanced Icon */}
 <div className="mx-auto w-16 h-16 rounded-2xl flex items-center justify-center text-primary mb-6 transition-all duration-300 shadow-lg bg-primary/10 group-hover:bg-primary/20 ">
 <div className="w-8 h-8 flex items-center justify-center ">
 {challenge.icon}
 </div>
 </div>

 {/* Enhanced Title */}
 <CardTitle className="text-xl md:text-2xl font-bold text-primary group-hover:text-accent transition-colors duration-300 ">
 {challenge.title}
 </CardTitle>
 </CardHeader>

 <CardContent className="relative z-10 pt-0 ">
 <p className="text-muted-foreground leading-relaxed text-base group-hover:text-foreground/80 transition-colors duration-300 ">
 {challenge.description}
 </p>

 {/* Decorative Element */}
 <div className="w-12 h-1 bg-primary rounded-full mx-auto mt-6 group-hover:w-16 transition-all duration-300 " />
 </CardContent>

 {/* Hover Border Effect */}
 </Card>
 ))}
 </div>

 {/* Bottom Section */}
 <div className="text-center mt-16 ">
 <p className="text-lg text-muted-foreground max-w-2xl mx-auto ">
 Ready to overcome these challenges? Our expert team is here to guide you through every step of your BI transformation.
 </p>
 </div>
 </div>
 </section>

 {/* Our Business Intelligence Services */}
 <section className="py-24 bg-secondary relative overflow-hidden ">
 {/* Background Pattern */}
 <div className="hidden ">
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 {/* Enhanced Section Header */}
 <div className="text-center mb-20 ">
 <Badge variant="outline" className="mb-6 px-4 py-2 border-accent/30 bg-accent/5 ">
 <Database className="w-4 h-4 mr-2 text-accent " />
 BI Services Portfolio
 </Badge>
 <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary ">
 Our Business Intelligence Services
 </h2>
 <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed ">
 Unlock the full potential of business intelligence with our comprehensive suite of BI solutions and services.
 <span className="block mt-2 text-lg text-muted-foreground/80 ">
 From data collection to actionable insights, we cover every aspect of your BI journey.
 </span>
 </p>
 </div>

 {/* Enhanced Services Grid */}
 <div className="grid md:grid-cols-2 gap-8 lg:gap-12 ">
 {services.map((service, index) => (
 <Card key={index} className="group hover:shadow-corporate transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm hover:bg-white relative overflow-hidden ">
 {/* Card Background Effects */}

 <CardHeader className="relative z-10 pb-6 ">
 {/* Enhanced Header with Icon */}
 <div className="flex items-start mb-6 ">
 <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-primary mr-6 transition-all duration-300 shadow-lg flex-shrink-0 bg-primary/10 group-hover:bg-primary/20 ">
 <div className="w-8 h-8 flex items-center justify-center ">
 {service.icon}
 </div>
 </div>
 <div className="flex-1 ">
 <CardTitle className="text-xl md:text-2xl font-bold text-primary group-hover:text-accent transition-colors duration-300 mb-3 ">
 {service.title}
 </CardTitle>
 <CardDescription className="text-base md:text-lg text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300 ">
 {service.description}
 </CardDescription>
 </div>
 </div>
 </CardHeader>

 <CardContent className="relative z-10 pt-0 ">
 {/* Enhanced Features List */}
 <div className="bg-muted/30 rounded-xl p-6 group-hover:bg-muted/20 transition-colors duration-300 ">
 <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide ">Key Features</h4>
 <ul className="space-y-3 ">
 {service.features.map((feature, idx) => (
 <li key={idx} className="flex items-start group/item ">
 <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition duration-200 " />
 <span className="text-sm md:text-base text-foreground/80 group-hover/item:text-foreground transition-colors duration-200 leading-relaxed ">
 {feature}
 </span>
 </li>
 ))}
 </ul>
 </div>


 </CardContent>

 {/* Hover Border Effect */}
 </Card>
 ))}
 </div>

 {/* Bottom CTA */}
 <div className="text-center mt-16 ">
 <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6 ">
 Need a custom BI solution? Our team can design and implement tailored business intelligence systems that perfectly match your unique requirements.
 </p>
 <a href="/schedule-consultation">
 <Button variant="outline" className="px-6 py-3 border-primary/30 hover:bg-primary/5 ">
 Discuss Custom Solutions
 <ArrowRight className="ml-2 w-4 h-4 " />
 </Button>
 </a>
 </div>
 </div>
 </section>

 {/* Our BI Expertise */}
 <section className="py-24 relative overflow-hidden ">
 {/* Background Elements */}

 <div className="container mx-auto px-4 relative z-10 ">
 {/* Enhanced Section Header */}
 <div className="text-center mb-20 ">
 <Badge variant="outline" className="mb-6 px-4 py-2 border-primary/30 bg-primary/5 ">
 <Brain className="w-4 h-4 mr-2 text-primary " />
 Technical Excellence
 </Badge>
 <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary ">
 Our BI Expertise
 </h2>
 <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed ">
 Partner with ImpTrax to tap into solid professional expertise in business intelligence engineering and consultancy.
 <span className="block mt-2 text-lg text-muted-foreground/80 ">
 Deep technical knowledge across the entire business intelligence ecosystem.
 </span>
 </p>
 </div>

 {/* Enhanced Expertise Grid */}
 <div className="grid md:grid-cols-2 gap-8 lg:gap-12 ">
 {expertise.map((area, index) => (
 <Card key={index} className="group hover:shadow-corporate transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm hover:bg-white relative overflow-hidden ">
 {/* Card Background Effects */}

 <CardHeader className="relative z-10 pb-6 ">
 {/* Enhanced Icon */}
 <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-primary mb-6 transition-all duration-300 shadow-lg bg-primary/10 group-hover:bg-primary/20 ">
 <Database className="w-8 h-8 " />
 </div>

 <CardTitle className="text-xl md:text-2xl font-bold text-primary group-hover:text-accent transition-colors duration-300 mb-3 ">
 {area.title}
 </CardTitle>
 <CardDescription className="text-base md:text-lg text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300 ">
 {area.description}
 </CardDescription>
 </CardHeader>

 <CardContent className="relative z-10 pt-0 ">
 {/* Enhanced Technologies */}
 <div className="bg-muted/30 rounded-xl p-6 group-hover:bg-muted/20 transition-colors duration-300 ">
 <h4 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide ">Technologies & Tools</h4>
 <div className="flex flex-wrap gap-2 ">
 {area.technologies.map((tech, idx) => (
 <Badge key={idx} variant="secondary" className="text-xs px-3 py-1 bg-white/80 hover:bg-primary/10 hover:text-primary transition-all duration-200 cursor-default ">
 {tech}
 </Badge>
 ))}
 </div>
 </div>


 </CardContent>

 {/* Hover Border Effect */}
 </Card>
 ))}
 </div>

 {/* Bottom CTA */}
 <div className="text-center mt-16 ">
 <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6 ">
 Ready to leverage our expertise for your business intelligence transformation? Let's discuss how our technical capabilities can drive your success.
 </p>
 <a href="/knowledge-base">
 <Button variant="outline" className="px-6 py-3 border-primary/30 hover:bg-primary/5 ">
 Explore Our Technical Capabilities
 <ArrowRight className="ml-2 w-4 h-4 " />
 </Button>
 </a>
 </div>
 </div>
 </section>

 {/* Benefits Section */}
 <section className="py-24 relative overflow-hidden ">
 {/* Background Elements */}

 <div className="container mx-auto px-4 relative ">
 {/* Enhanced Section Header */}
 <div className="text-center mb-20 ">
 <Badge variant="outline" className="mb-6 px-4 py-2 border-primary/30 bg-primary/5 ">
 <TrendingUp className="w-4 h-4 mr-2 text-primary " />
 Business Value
 </Badge>
 <h2 className="text-4xl md:text-5xl font-bold mb-6 ">
 <span className="text-primary ">
 Benefits of Our BI Solutions
 </span>
 </h2>
 <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed ">
 Experience measurable improvements in operational efficiency, decision-making, and business performance that delivers real results
 </p>
 </div>

 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {benefits.map((benefit, index) => (
 <Card key={index} className="group relative text-center hover:shadow-corporate transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm hover:bg-white overflow-hidden ">
 {/* Card Background Effects */}

 {/* Decorative Corner Elements */}

 <CardHeader className="relative z-10 ">
 {/* Enhanced Icon with Floating Effect */}
 <div className="relative mb-6 ">
 <div className="relative mx-auto w-16 h-16 rounded-2xl flex items-center justify-center text-primary transition-all duration-300 shadow-lg bg-primary/10 group-hover:bg-primary/20 ">
 <div className="w-8 h-8 flex items-center justify-center ">
 {benefit.icon}
 </div>
 </div>
 {/* Floating particles */}
 </div>

 <CardTitle className="text-xl md:text-2xl font-bold text-primary group-hover:text-accent transition-colors duration-300 ">
 {benefit.title}
 </CardTitle>
 </CardHeader>

 <CardContent className="relative z-10 ">
 <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300 ">
 {benefit.description}
 </p>

 {/* Progress indicator */}
 <div className="mt-6 h-1 bg-muted rounded-full overflow-hidden ">
 <div className="h-full bg-primary rounded-full -translate-x-full group-hover:translate-x-0 transition duration-300 ease-out "></div>
 </div>
 </CardContent>

 {/* Hover Border Effect */}
 </Card>
 ))}
 </div>

 {/* Enhanced Bottom Section */}
 <div className="mt-20 text-center ">
 <div className="bg-secondary rounded-3xl p-8 md:p-12 border border-primary/10 ">
 <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4 ">
 Ready to Transform Your Business?
 </h3>
 <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto ">
 Join hundreds of companies that have revolutionized their decision-making with our BI solutions
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center ">
 <Button
 size="lg"
 variant="corporate"
 onClick={handleGetStartedClick}
 className="px-8 py-4 bg-primary hover:shadow-lg transition-all duration-300"
 >
 Start Your BI Journey
 <ArrowRight className="ml-2 w-5 h-5 " />
 </Button>
 <Button
 size="lg"
 variant="outline"
 onClick={() => navigate('/schedule-consultation', {
 state: {
 source: 'business-intelligence',
 button: 'Tell Us About Your Project'
 }
 })}
 className="px-8 py-4 border-2 border-primary/30 hover:bg-primary/5 transition-all duration-300"
 >
 Tell Us About Your Project
 </Button>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Industries We Serve */}
 <section className="py-24 relative overflow-hidden ">
 {/* Background Elements */}

 <div className="container mx-auto px-4 relative ">
 {/* Enhanced Section Header */}
 <div className="text-center mb-20 ">
 <Badge variant="outline" className="mb-6 px-4 py-2 border-primary/30 bg-primary/5 ">
 <Users className="w-4 h-4 mr-2 text-primary " />
 Industry Expertise
 </Badge>
 <h2 className="text-4xl md:text-5xl font-bold mb-6 ">
 <span className="text-primary ">
 Industries We Serve
 </span>
 </h2>
 <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed ">
 Delivering tailored business intelligence solutions adapted to the unique requirements and challenges of key industries.
 </p>
 </div>

 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {industries.map((industry, index) => (
 <Card key={index} className="group relative hover:shadow-corporate transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm hover:bg-white overflow-hidden ">
 {/* Card Background Effects */}

 {/* Decorative Corner */}

 <CardHeader className="relative z-10 ">
 {/* Enhanced Icon */}
 <div className="w-12 h-12 rounded-xl flex items-center justify-center text-primary mb-4 transition-all duration-300 shadow-lg bg-primary/10 group-hover:bg-primary/20 ">
 <Database className="w-6 h-6 " />
 </div>

 <CardTitle className="text-xl font-bold text-primary group-hover:text-accent transition-colors duration-300 mb-3 ">
 {industry.name}
 </CardTitle>
 </CardHeader>

 <CardContent className="relative z-10 ">
 <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300 ">
 {industry.description}
 </p>

 {/* Progress indicator */}
 <div className="mt-6 h-1 bg-muted rounded-full overflow-hidden ">
 <div className="h-full bg-primary rounded-full -translate-x-full group-hover:translate-x-0 transition duration-300 ease-out "></div>
 </div>
 </CardContent>

 {/* Hover Border Effect */}
 </Card>
 ))}
 </div>

 {/* Enhanced Bottom Section */}
 <div className="mt-20 text-center ">
 <div className="bg-secondary rounded-3xl p-8 md:p-12 border border-primary/10 ">
 <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4 ">
 Don't See Your Industry?
 </h3>
 <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto ">
 We adapt our BI solutions to meet the unique challenges of any industry. Let's discuss your specific requirements.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center ">
 <a href="/schedule-consultation">
 <Button
 size="lg"
 variant="corporate"
 className="px-8 py-4 bg-primary hover:shadow-lg transition-all duration-300"
 >
 Discuss Your Industry
 <ArrowRight className="ml-2 w-5 h-5 " />
 </Button>
 </a>
 <Button
 size="lg"
 variant="outline"
 onClick={() => navigate('/case-studies')}
 className="px-8 py-4 border-2 border-primary/30 hover:bg-primary/5 transition-all duration-300"
 >
 Review Case Studies
 </Button>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Why Choose ImpTrax */}
 <section className="py-24 relative overflow-hidden ">
 {/* Background Elements */}

 <div className="container mx-auto px-4 relative ">
 {/* Enhanced Section Header */}
 <div className="text-center mb-20 ">
 <Badge variant="outline" className="mb-6 px-4 py-2 border-primary/30 bg-primary/5 ">
 <CheckCircle className="w-4 h-4 mr-2 text-primary " />
 Why ImpTrax
 </Badge>
 <h2 className="text-4xl md:text-5xl font-bold mb-6 ">
 <span className="text-primary ">
 Why Choose ImpTrax for Business Intelligence?
 </span>
 </h2>
 <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8 ">
 Your trusted partner for comprehensive business intelligence transformation with proven expertise and unwavering commitment
 </p>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 ">
 {/* Proven Track Record */}
 <Card className="group relative hover:shadow-corporate transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm hover:bg-white overflow-hidden ">

 <CardHeader className="relative z-10 ">
 <div className="relative mb-6 ">
 <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-primary transition-all duration-300 shadow-lg bg-primary/10 group-hover:bg-primary/20 ">
 <CheckCircle className="w-8 h-8 " />
 </div>
 </div>

 <CardTitle className="text-xl font-bold text-primary group-hover:text-accent transition-colors duration-300 mb-3 ">
 Proven Track Record
 </CardTitle>
 </CardHeader>

 <CardContent className="relative z-10 ">
 <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300 ">
 Successfully delivered 500+ BI projects across various industries with 98% client satisfaction rate.
 </p>

 <div className="mt-6 h-1 bg-muted rounded-full overflow-hidden ">
 <div className="h-full bg-primary rounded-full -translate-x-full group-hover:translate-x-0 transition duration-300 ease-out "></div>
 </div>
 </CardContent>
 </Card>

 {/* Rapid Implementation */}
 <Card className="group relative hover:shadow-corporate transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm hover:bg-white overflow-hidden ">

 <CardHeader className="relative z-10 ">
 <div className="relative mb-6 ">
 <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-accent transition-all duration-300 shadow-lg bg-accent/10 group-hover:bg-accent/20 ">
 <Zap className="w-8 h-8 " />
 </div>
 </div>

 <CardTitle className="text-xl font-bold text-primary group-hover:text-accent transition-colors duration-300 mb-3 ">
 Rapid Implementation
 </CardTitle>
 </CardHeader>

 <CardContent className="relative z-10 ">
 <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300 ">
 Get your BI solution up and running in weeks, not months, with our streamlined implementation process.
 </p>

 <div className="mt-6 h-1 bg-muted rounded-full overflow-hidden ">
 <div className="h-full bg-accent rounded-full -translate-x-full group-hover:translate-x-0 transition duration-300 ease-out "></div>
 </div>
 </CardContent>
 </Card>

 {/* 24/7 Support */}
 <Card className="group relative hover:shadow-corporate transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm hover:bg-white overflow-hidden ">

 <CardHeader className="relative z-10 ">
 <div className="relative mb-6 ">
 <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-primary transition-all duration-300 shadow-lg bg-primary/10 group-hover:bg-primary/20 ">
 <Shield className="w-8 h-8 " />
 </div>
 </div>

 <CardTitle className="text-xl font-bold text-primary group-hover:text-accent transition-colors duration-300 mb-3 ">
 24/7 Support
 </CardTitle>
 </CardHeader>

 <CardContent className="relative z-10 ">
 <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300 ">
 Round-the-clock technical support and maintenance to ensure your BI systems run smoothly.
 </p>

 <div className="mt-6 h-1 bg-muted rounded-full overflow-hidden ">
 <div className="h-full bg-primary rounded-full -translate-x-full group-hover:translate-x-0 transition duration-300 ease-out "></div>
 </div>
 </CardContent>
 </Card>
 </div>

 {/* Enhanced Content Section */}
 <div className="bg-secondary rounded-3xl p-8 md:p-12 border border-primary/10 ">
 <div className="max-w-4xl mx-auto text-center ">
 <div className="prose prose-lg max-w-none ">
 <p className="text-xl leading-relaxed mb-6 text-foreground ">
 ImpTrax is your trusted partner for business analytics services, delivering tailored business intelligence
 solutions with over 20 years of industry expertise. We help you unlock new dimensions of operational
 efficiency, increase process visibility, and enhance user experience.
 </p>
 <p className="text-lg leading-relaxed mb-6 text-muted-foreground ">
 Our BI experts help you define business goals achievable with BI solutions, create effective business
 intelligence strategies, and plan practical implementation steps. We ensure your data becomes a true
 business driver that maximizes organizational potential.
 </p>
 <p className="text-lg leading-relaxed text-muted-foreground ">
 From comprehensive data processing and analysis to actionable guidance for business decisions,
 we provide end-to-end business intelligence capabilities that how you operate and compete.
 </p>
 </div>

 <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 ">
 <Button
 size="lg"
 variant="corporate"
 onClick={handleGetStartedClick}
 className="px-8 py-4 bg-primary hover:shadow-lg transition-all duration-300"
 >
 Experience the Difference
 <ArrowRight className="ml-2 w-5 h-5 " />
 </Button>
 <Button
 size="lg"
 variant="outline"
 onClick={handleScheduleConsultationClick}
 className="px-8 py-4 border-2 border-primary/30 hover:bg-primary/5 transition-all duration-300"
 >
 Learn More
 </Button>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Enhanced CTA Section */}
 <section className="py-24 relative overflow-hidden ">
 {/* Animated Background Elements */}
 <div className="absolute inset-0 bg-primary ">
 </div>

 {/* Floating Elements */}

 <div className="container mx-auto px-4 text-center relative z-10 ">
 {/* Enhanced Header */}
 <div className="mb-12 ">
 <Badge variant="outline" className="mb-6 px-6 py-3 border-white/30 bg-white/10 text-white backdrop-blur-sm ">
 <Zap className="w-4 h-4 mr-2 " />
 Transform Your Business Today
 </Badge>

 <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white ">
 <span className="block mb-2 ">Ready to Transform Your Data</span>
 <span className="text-white ">
 into Strategic Advantage?
 </span>
 </h2>

 <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto text-white/90 leading-relaxed ">
 Partner with ImpTrax to unlock the full potential of your business data. Let's discuss how our
 comprehensive business intelligence solutions can drive your organization's growth and success.
 </p>
 </div>

 {/* Enhanced CTA Buttons */}
 <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 ">
 <Button
 size="lg"
 variant="secondary"
 onClick={handleGetStartedClick}
 className="group text-lg px-10 py-6 bg-white text-primary hover:bg-gray-50 hover:shadow-corporate transition-all duration-300 border-0 font-semibold"
 >
 <Zap className="mr-3 w-5 h-5 group-hover:" />
 Start Your BI Transformation
 <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-" />
 </Button>

 <Button
 size="lg"
 variant="outline"
 onClick={handleScheduleConsultationClick}
 className="bg-transparent group text-lg px-10 py-6 border-2 border-white/50 text-white hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm font-semibold"
 >
 <Calendar className="mr-3 w-5 h-5 " />
 Schedule Free Consultation
 <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-" />
 </Button>
 </div>

 {/* Trust Indicators */}
 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto ">
 <div className="group text-center ">
 <div className="relative mb-4 ">
 <div className="relative w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm transition duration-300 ">
 <CheckCircle className="w-8 h-8 text-white " />
 </div>
 </div>
 <div className="text-3xl font-bold text-white mb-2 ">500+</div>
 <div className="text-white/80 font-medium ">Projects Delivered</div>
 </div>

 <div className="group text-center ">
 <div className="relative mb-4 ">
 <div className="relative w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm transition duration-300 ">
 <Star className="w-8 h-8 text-white " />
 </div>
 </div>
 <div className="text-3xl font-bold text-white mb-2 ">98%</div>
 <div className="text-white/80 font-medium ">Client Satisfaction</div>
 </div>

 <div className="group text-center ">
 <div className="relative mb-4 ">
 <div className="relative w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm transition duration-300 ">
 <Shield className="w-8 h-8 text-white " />
 </div>
 </div>
 <div className="text-3xl font-bold text-white mb-2 ">24/7</div>
 <div className="text-white/80 font-medium ">Expert Support</div>
 </div>
 </div>
 </div>
 </section>
 </div>
 <Footer />
 </>
 );
};

export default BusinessIntelligence;