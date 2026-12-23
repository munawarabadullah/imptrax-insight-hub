import { useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, CheckSquare, Users, Settings, Package, Palette, Code, Database, Cloud, Smartphone, Globe, Cpu } from "lucide-react";

const Index = () => {
 useEffect(() => {
 // SEO Meta Tags
 document.title ="ImpTrax - AI, Automation & Data Solutions for Enterprise";

 const metaDescription = document.querySelector('meta[name="description"]');
 if (metaDescription) {
 metaDescription.setAttribute('content', 'Leading provider of AI, automation, and data analytics solutions for Financial Services, Healthcare, and Real Estate industries. Transform your business with cutting-edge technology.');
 } else {
 const meta = document.createElement('meta');
 meta.name = 'description';
 meta.content = 'Leading provider of AI, automation, and data analytics solutions for Financial Services, Healthcare, and Real Estate industries. Transform your business with cutting-edge technology.';
 document.head.appendChild(meta);
 }
 }, []);

 return (
 <div className="min-h-screen bg-background ">
 <Header />
 <main>
 <Hero />
 <Services />
 <Industries />

 {/* Trusted by Leading Companies Section */}
 <section className="py-24 bg-muted/40 ">

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="mb-12 text-center ">
 <h2 className="mb-4 text-foreground ">
 Trusted by the World's Leading Companies
 </h2>
 <p className="mx-auto max-w-2xl text-lg text-muted-foreground ">
 Industry leaders trust ImpTrax to deliver digital solutions
 that drive growth and innovation.
 </p>
 </div>

 {/* Quiet static client list */}
 <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-border py-8 sm:grid-cols-5 ">
 {["JPMorgan Chase", "Bank of America", "Citigroup", "American Express", "Siemens Healthineers", "Bayer Healthcare", "Honda", "Toyota", "Hyundai", "IHH Healthcare"].map((name) => (
 <span key={name} className="text-center text-sm font-medium text-muted-foreground ">
 {name}
 </span>
 ))}
 </div>

 <div className="text-center mt-12 ">
 <a href="/clients" className="group inline-flex items-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 ">
 <span className="mr-2">View All Our Clients</span>
 <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 " fill="none" stroke="currentColor" viewBox="0 0 24 24 ">
 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6 " />
 </svg>
 </a>
 </div>
 </div>
 </section>

 {/* What Makes Us the Top Choice Section */}
 <section className="py-24 bg-background ">

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="mb-12 text-center ">
 <h2 className="mb-4 text-foreground ">
 What Makes Us the Top Choice
 </h2>
 <p className="mx-auto max-w-2xl text-lg text-muted-foreground ">
 Deep technical expertise and proven methodologies, applied to your business goals.
 </p>
 </div>

 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Target className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-2 text-lg font-medium text-foreground ">
 Precision-Built for Product Success
 </CardTitle>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Every solution is meticulously crafted with your specific business goals in mind, ensuring maximum impact and ROI.
 </p>
 </CardHeader>
 </Card>

 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <CheckSquare className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-2 text-lg font-medium text-foreground ">
 Dedicated CoEs for Scalable Delivery
 </CardTitle>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Our Centers of Excellence ensure consistent quality and accelerated delivery through specialized expertise and proven frameworks.
 </p>
 </CardHeader>
 </Card>

 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Users className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-2 text-lg font-medium text-foreground ">
 Cross-Functional, Outcome-Focused Teams
 </CardTitle>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Diverse teams with complementary skills work collaboratively to deliver measurable business outcomes, not just technical deliverables.
 </p>
 </CardHeader>
 </Card>

 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Settings className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-2 text-lg font-medium text-foreground ">
 Robust Architecture, Built to Scale
 </CardTitle>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Future-proof solutions designed with scalability, security, and performance at their core, ready to grow with your business.
 </p>
 </CardHeader>
 </Card>

 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Package className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-2 text-lg font-medium text-foreground ">
 Impeccable Quality, On-Time Delivery
 </CardTitle>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 Rigorous quality assurance processes and agile methodologies ensure we deliver exceptional results within agreed timelines.
 </p>
 </CardHeader>
 </Card>

 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Palette className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-2 text-lg font-medium text-foreground ">
 Human-Centric Design & UX Excellence
 </CardTitle>
 <p className="text-sm leading-relaxed text-muted-foreground ">
 User experience is at the heart of everything we create, ensuring intuitive, accessible, and delightful digital experiences.
 </p>
 </CardHeader>
 </Card>
 </div>
 </div>
 </section>

 {/* Technologies and Platforms We Use Section */}
 <section className="py-24 bg-muted/40 ">

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="mb-12 text-center ">
 <h2 className="mb-4 text-foreground ">
 Technologies and Platforms We Use
 </h2>
 <p className="mx-auto max-w-2xl text-lg text-muted-foreground ">
 The frameworks, databases, clouds and AI tooling we build on.
 </p>
 </div>

 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Code className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-4 text-lg font-medium text-foreground ">
 Development Frameworks
 </CardTitle>
 <div className="space-y-3">
 <p className="mb-4 text-sm leading-relaxed text-muted-foreground ">
 Modern, scalable frameworks for robust application development
 </p>
 <div className="flex flex-wrap gap-2 ">
 {['React', 'Angular', 'Vue.js', 'Node.js', '.NET Core', 'Spring Boot'].map((tech, index) => (
 <span key={index} className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground ">
 {tech}
 </span>
 ))}
 </div>
 </div>
 </CardHeader>
 </Card>

 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Database className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-4 text-lg font-medium text-foreground ">
 Database Technologies
 </CardTitle>
 <div className="space-y-3">
 <p className="mb-4 text-sm leading-relaxed text-muted-foreground ">
 High-performance databases for reliable data management
 </p>
 <div className="flex flex-wrap gap-2 ">
 {['PostgreSQL', 'MongoDB', 'MySQL', 'MS SQL Server', 'Oracle', 'Redis', 'Elasticsearch', 'Cassandra'].map((tech, index) => (
 <span key={index} className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground ">
 {tech}
 </span>
 ))}
 </div>
 </div>
 </CardHeader>
 </Card>

 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Cloud className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-4 text-lg font-medium text-foreground ">
 Cloud Platforms
 </CardTitle>
 <div className="space-y-3">
 <p className="mb-4 text-sm leading-relaxed text-muted-foreground ">
 Enterprise-grade cloud infrastructure for scalable solutions
 </p>
 <div className="flex flex-wrap gap-2 ">
 {['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'].map((tech, index) => (
 <span key={index} className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground ">
 {tech}
 </span>
 ))}
 </div>
 </div>
 </CardHeader>
 </Card>

 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Smartphone className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-4 text-lg font-medium text-foreground ">
 Mobile Development
 </CardTitle>
 <div className="space-y-3">
 <p className="mb-4 text-sm leading-relaxed text-muted-foreground ">
 Cross-platform mobile solutions for seamless user experiences
 </p>
 <div className="flex flex-wrap gap-2 ">
 {['React Native', 'Flutter', 'Swift', 'Kotlin', 'Xamarin', 'PWA'].map((tech, index) => (
 <span key={index} className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground ">
 {tech}
 </span>
 ))}
 </div>
 </div>
 </CardHeader>
 </Card>

 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Globe className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-4 text-lg font-medium text-foreground ">
 Integration & APIs
 </CardTitle>
 <div className="space-y-3">
 <p className="mb-4 text-sm leading-relaxed text-muted-foreground ">
 Seamless connectivity and data exchange solutions
 </p>
 <div className="flex flex-wrap gap-2 ">
 {['REST APIs', 'GraphQL', 'Microservices', 'Kafka', 'RabbitMQ', 'Gateway'].map((tech, index) => (
 <span key={index} className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground ">
 {tech}
 </span>
 ))}
 </div>
 </div>
 </CardHeader>
 </Card>

 <Card className="border border-border bg-card ">
 <CardHeader className="p-6 ">
 <div className="mb-4 ">
 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 ">
 <Cpu className="h-5 w-5 text-primary " />
 </div>
 </div>
 <CardTitle className="mb-4 text-lg font-medium text-foreground ">
 AI & Machine Learning
 </CardTitle>
 <div className="space-y-3">
 <p className="mb-4 text-sm leading-relaxed text-muted-foreground ">
 Intelligent solutions powered by advanced AI and ML technologies
 </p>
 <div className="flex flex-wrap gap-2 ">
 {['TensorFlow', 'PyTorch', 'OpenAI', 'Hugging Face', 'Spark', 'MLflow'].map((tech, index) => (
 <span key={index} className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground ">
 {tech}
 </span>
 ))}
 </div>
 </div>
 </CardHeader>
 </Card>
 </div>
 </div>
 </section>
 </main>
 <FooterCTA />
 <Footer />
 </div>
 );
};

export default Index;
