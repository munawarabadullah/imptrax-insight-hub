import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BarChart3, TrendingUp, Target, Zap, Shield, CheckCircle, Brain, Database, LineChart, PieChart, Activity, Users, Settings } from "lucide-react";

const PredictiveAnalytics = () => {
 const navigate = useNavigate();

 const handleExploreCustomSolutionsClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'Predictive Analytics',
 button: 'explore-custom-solutions'
 }
 });
 };

 const handleViewSuccessStoriesClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'Predictive Analytics',
 button: 'view-success-stories'
 }
 });
 };

 const handleStartProjectClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'Predictive Analytics',
 button: 'start-project'
 }
 });
 };

 const handleViewCaseStudiesClick = () => {
 navigate('/case-studies');
 };

 const handleGetAnalyticsConsultationClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'Predictive Analytics',
 button: 'Tell Us About Your Project'
 }
 });
 };

 useEffect(() => {
 // SEO Meta Tags
 document.title = "Predictive Analytics Solutions | ImpTrax - Transform Data Into Insights";

 const metaDescription = document.querySelector('meta[name="description"]');
 if (metaDescription) {
 metaDescription.setAttribute('content', 'Transform your data into predictive insights with ImpTrax custom predictive analytics solutions. Expert development of forecasting models, risk assessment, and business intelligence systems.');
 } else {
 const meta = document.createElement('meta');
 meta.name = 'description';
 meta.content = 'Transform your data into predictive insights with ImpTrax custom predictive analytics solutions. Expert development of forecasting models, risk assessment, and business intelligence systems.';
 document.head.appendChild(meta);
 }
 }, []);

 const stats = [
 { number: "95%", label: "Prediction Accuracy " },
 { number: "300+", label: "Models Deployed " },
 { number: "50+", label: "Industries Served " },
 { number: "40%", label: "Average ROI Increase " }
 ];

 const services = [
 {
 icon: TrendingUp,
 title: "Demand Forecasting",
 description: "Predict future demand patterns with advanced time series analysis and machine learning algorithms to optimize inventory and resource planning."
 },
 {
 icon: Target,
 title: "Risk Assessment Models",
 description: "Develop sophisticated risk prediction models to identify potential threats, fraud detection, and credit risk assessment for informed decision-making."
 },
 {
 icon: Database,
 title: "Customer Analytics",
 description: "Predict customer behavior, churn probability, and lifetime value using advanced analytics to enhance customer retention and acquisition strategies."
 },
 {
 icon: LineChart,
 title: "Financial Forecasting",
 description: "Create accurate financial prediction models for revenue forecasting, budget planning, and investment analysis to drive strategic business decisions."
 },
 {
 icon: Activity,
 title: "Operational Optimization",
 description: "Optimize business operations through predictive maintenance, supply chain forecasting, and resource allocation using data-driven insights."
 },
 {
 icon: Brain,
 title: "Market Intelligence",
 description: "Analyze market trends and predict future opportunities using competitive intelligence and market forecasting models for strategic advantage."
 }
 ];

 const capabilities = [
 {
 icon: BarChart3,
 title: "Time Series Analysis",
 description: "Advanced statistical methods for analyzing temporal data patterns and forecasting future trends with high accuracy."
 },
 {
 icon: Brain,
 title: "Machine Learning Models",
 description: "Custom ML algorithms including regression, classification, and ensemble methods for complex predictive modeling."
 },
 {
 icon: PieChart,
 title: "Statistical Modeling",
 description: "Comprehensive statistical analysis using regression, clustering, and probability models for data-driven predictions."
 },
 {
 icon: Database,
 title: "Big Data Processing",
 description: "Scalable data processing pipelines for handling large datasets and real-time analytics for immediate insights."
 },
 {
 icon: Shield,
 title: "Model Validation",
 description: "Rigorous testing and validation processes to ensure model accuracy, reliability, and performance optimization."
 },
 {
 icon: Zap,
 title: "Real-time Predictions",
 description: "Deploy models for real-time prediction capabilities with automated monitoring and continuous learning systems."
 }
 ];

 const industries = [
 { name: "Finance & Banking", description: "Credit scoring, fraud detection, algorithmic trading " },
 { name: "Healthcare", description: "Patient outcome prediction, drug discovery, epidemic modeling " },
 { name: "Real Estate", description: "Property valuation, market trend analysis, investment risk assessment " }
 ];

 return (
 <div className="min-h-screen bg-background ">
 <Header />

 {/* Hero Section */}
 <section className="relative py-24 overflow-hidden bg-muted/40 ">

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="max-w-4xl mx-auto text-center ">
 <h1 className="mb-6 text-foreground ">
 Transform Your Data Into{""}
 <span className="text-primary ">
 Predictive Insights
 </span>
 </h1>
 <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground ">
 Put your data to work with custom predictive analytics solutions.
 ImpTrax develops sophisticated forecasting models and business intelligence systems
 that turn raw data into actionable insights for strategic decision-making.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center ">
 <Button size="lg" onClick={handleGetAnalyticsConsultationClick}>
 Tell Us About Your Project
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

 {/* Our Expertise Section */}
 <section className="py-24 ">
 <div className="container mx-auto px-4 ">
 <div className="mx-auto mb-12 max-w-2xl text-center ">
 <h2 className="mb-4 text-foreground ">
 Our Expertise in Developing{""}
 <span className="text-primary ">
 Predictive Analytics Software
 </span>
 </h2>
 <p className="text-lg text-muted-foreground ">
 With 23+ years of experience in data science and analytics, ImpTrax delivers
 cutting-edge predictive solutions that drive business growth and operational efficiency.
 </p>
 </div>

 <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 ">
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

 {/* Technical Capabilities Section */}
 <section className="py-24 bg-muted/40 ">
 <div className="container mx-auto px-4 ">
 <div className="mx-auto mb-12 max-w-2xl text-center ">
 <h2 className="mb-4 text-foreground ">
 Advanced Analytics{""}
 <span className="text-primary ">
 Capabilities
 </span>
 </h2>
 <p className="text-lg text-muted-foreground ">
 Our comprehensive suite of predictive analytics technologies and methodologies
 ensures accurate, scalable, and actionable insights for your business.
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
 Our predictive analytics solutions are tailored to meet the unique challenges
 and requirements of diverse industries worldwide.
 </p>
 </div>

 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
 {industries.map((industry, index) => (
 <div key={index} className="rounded-xl border border-border bg-card p-6 ">
 <h3 className="mb-2 text-lg font-medium text-foreground ">
 {industry.name}
 </h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 {industry.description}
 </p>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* Custom Predictive Analytics Benefits Section */}
 <section className="py-24 bg-muted/40 ">

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="mx-auto mb-12 max-w-2xl text-center ">
 <h2 className="mb-4 text-foreground ">
 Custom Predictive Analytics Software Can{""}
 <span>
 Support Your Business in Many Ways
 </span>
 </h2>
 <p className="text-lg text-muted-foreground ">
 Data-driven insights with tailored predictive analytics.
 Discover how custom software can improve your operations and growth.
 </p>
 </div>

 <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 ">
 <div className="rounded-xl border border-border bg-card p-6 " style={{animationDelay: '0.1s'}}>
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Target className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">
 Enhanced Customer Targeting
 </h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Analyze customer data to identify and target ideal customers more effectively, increasing conversion rates and marketing ROI through precise audience segmentation.
 </p>
 </div>

 <div className="rounded-xl border border-border bg-card p-6 " style={{animationDelay: '0.2s'}}>
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Users className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">
 Increased Customer Retention
 </h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Identify customers at risk of churning and implement proactive retention strategies, reducing customer acquisition costs and maximizing lifetime value.
 </p>
 </div>

 <div className="rounded-xl border border-border bg-card p-6 " style={{animationDelay: '0.3s'}}>
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Shield className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">
 Advanced Fraud Detection
 </h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Detect and prevent fraudulent activities in real-time using machine learning algorithms that identify suspicious patterns and anomalies before they impact your business.
 </p>
 </div>

 <div className="rounded-xl border border-border bg-card p-6 " style={{animationDelay: '0.4s'}}>
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Settings className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">
 Optimized Operations
 </h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Streamline supply chain management, inventory optimization, and resource allocation through predictive insights that reduce waste and improve efficiency.
 </p>
 </div>

 <div className="rounded-xl border border-border bg-card p-6 " style={{animationDelay: '0.5s'}}>
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <TrendingUp className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">
 Revenue Growth Opportunities
 </h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Identify new revenue streams through cross-selling and up-selling opportunities, market trend analysis, and demand forecasting for strategic business expansion.
 </p>
 </div>

 <div className="rounded-xl border border-border bg-card p-6 " style={{animationDelay: '0.6s'}}>
 <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Zap className="h-5 w-5 text-primary " />
 </div>
 <h3 className="mb-2 text-lg font-medium text-foreground ">
 Competitive Advantage
 </h3>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Gain strategic insights that competitors lack through advanced analytics, enabling data-driven decision making that positions your business ahead of the market.
 </p>
 </div>
 </div>

 <div className="mt-12 text-center ">
 <div className="mx-auto max-w-3xl rounded-xl border border-border bg-card p-8 ">
 <h3 className="mb-4 text-xl font-medium text-foreground ">
 Transform Your Business with Predictive Intelligence
 </h3>
 <p className="mb-6 leading-relaxed text-muted-foreground ">
 Our custom predictive analytics software doesn't just analyze data—it transforms it into actionable insights that drive measurable business outcomes. From reducing operational costs by up to 30% to increasing revenue through better customer targeting, our solutions deliver ROI that speaks for itself.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center ">
 <Button
 className="group"
 onClick={handleExploreCustomSolutionsClick}
 >
 Explore Custom Solutions
 <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 " />
 </Button>
 <Button
 variant="outline"
 onClick={handleViewSuccessStoriesClick}
 >
 View Success Stories
 </Button>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* CTA Section */}
 <section className="py-24 bg-primary ">
 <div className="container mx-auto px-4 ">
 <div className="max-w-3xl mx-auto text-center ">
 <h2 className="mb-4 text-primary-foreground ">
 Ready to Put Your Data to Work?
 </h2>
 <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/85 ">
 Transform your business with powerful predictive analytics solutions.
 Let ImpTrax help you turn data into competitive advantage and drive growth.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center ">
 <Button
 size="lg"
 className="bg-white text-primary hover:bg-white/90"
 onClick={handleStartProjectClick}
 >
 Start Your Project
 <ArrowRight className="ml-2 h-4 w-4 " />
 </Button>
 <Button
 variant="outline"
 size="lg"
 className="border-primary-foreground/40 text-primary-foreground hover:bg-white hover:text-primary"
 onClick={handleViewCaseStudiesClick}
 >
 Review Case Studies
 </Button>
 </div>
 </div>
 </div>
 </section>

 <Footer />
 </div>
 );
};

export default PredictiveAnalytics;