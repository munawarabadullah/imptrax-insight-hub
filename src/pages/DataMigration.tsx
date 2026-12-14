import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
 Database,
 Cloud,
 Shield,
 Zap,
 Target,
 CheckCircle,
 ArrowRight,
 Settings,
 Globe,
 Award,
 Building2,
 Heart,
 Home,
 TrendingUp,
 Lightbulb,
 Users,
 Lock,
 RefreshCw,
 ArrowUpDown,
 Server,
 HardDrive,
 AlertTriangle,
 Clock,
 DollarSign,
 FileText,
 HelpCircle,
 Factory,
 ShoppingCart,
 Briefcase,
 Monitor,
 Layers,
 BarChart3,
 Workflow,
 ChevronDown,
 ChevronUp,
 Calendar,
 Phone
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const DataMigration = () => {
 const navigate = useNavigate();
 const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

 const toggleFaq = (index: number) => {
 setExpandedFaq(expandedFaq === index ? null : index);
 };

 // SEO Meta Tags
 useEffect(() => {
 document.title ="Expert Data Migration Services | ImpTrax - Seamless Data Transfer Solutions";

 const metaDescription = document.querySelector('meta[name="description"]');
 if (metaDescription) {
 metaDescription.setAttribute('content', 'Transform your business with expert data migration services from ImpTrax. Seamlessly transfer your data with zero downtime, complete security, and full integrity preservation. Get started today.');
 }
 }, []);

 const handleConsultationClick = (source: string) => {
 navigate('/schedule-consultation', {
 state: {
 source: 'Data Migration',
 button: source
 }
 });
 };

 // Key Statistics
 const statistics = [
 {
 icon: CheckCircle,
 number:"99.9%",
 label:"Data Integrity Preserved",
 description:"Complete accuracy maintained throughout migration"
 },
 {
 icon: Clock,
 number:"Zero",
 label:"Downtime Migration",
 description:"Business continuity with parallel migration strategies"
 },
 {
 icon: TrendingUp,
 number:"50%",
 label:"Faster Implementation",
 description:"Accelerated migration with proven methodologies"
 },
 {
 icon: DollarSign,
 number:"40%",
 label:"Cost Reduction",
 description:"Optimized processes reduce migration expenses"
 }
 ];

 // When is Data Migration Necessary
 const migrationReasons = [
 {
 icon: Cloud,
 title:"Cloud Adoption",
 description:"Moving IT operations to cloud platforms for enhanced flexibility, scalability, and reduced hardware costs. By 2025, 85% of businesses will prioritize cloud adoption for competitive advantage."
 },
 {
 icon: Server,
 title:"Server Modernization",
 description:"Upgrading to new server infrastructure to improve performance, security, and reliability while reducing maintenance overhead and operational costs."
 },
 {
 icon: RefreshCw,
 title:"Legacy System Modernization",
 description:"Transforming outdated systems to modern platforms that support current business needs, improve efficiency, and enable future growth opportunities."
 },
 {
 icon: Layers,
 title:"System Consolidation",
 description:"Merging multiple systems into unified platforms to reduce complexity, improve data consistency, and streamline operations across the organization."
 },
 {
 icon: Shield,
 title:"Regulatory Compliance",
 description:"Ensuring data storage and processing meet evolving regulatory requirements, including GDPR, HIPAA, SOX, and industry-specific compliance standards."
 },
 {
 icon: TrendingUp,
 title:"Business Scaling",
 description:"Supporting rapid business growth with scalable infrastructure that can handle increased data volumes, user loads, and transaction processing requirements."
 }
 ];

 // Types of Data Migration
 const migrationTypes = [
 {
 icon: HardDrive,
 title:"Storage Migration",
 description:"Transfer data between different storage systems, from legacy storage arrays to modern cloud storage solutions, ensuring optimal performance and cost efficiency.",
 features: ["SAN to Cloud Migration","NAS Modernization","Tape to Disk Migration","Storage Tiering"]
 },
 {
 icon: Database,
 title:"Database Migration",
 description:"Comprehensive database platform migrations including schema conversion, data transformation, and performance optimization for modern database systems.",
 features: ["Oracle to PostgreSQL","SQL Server to Cloud","MySQL Optimization","NoSQL Migration"]
 },
 {
 icon: Monitor,
 title:"Application Migration",
 description:"Seamless migration of applications and their associated data to new platforms while maintaining functionality and improving performance.",
 features: ["Legacy App Modernization","Platform Migration","API Integration","User Data Transfer"]
 },
 {
 icon: Building2,
 title:"Data Center Migration",
 description:"Complete data center relocations and consolidations with minimal downtime, ensuring business continuity throughout the transition process.",
 features: ["Physical Relocation","Virtual Migration","Hybrid Transitions","Disaster Recovery"]
 },
 {
 icon: Cloud,
 title:"Cloud Migration",
 description:"Strategic migration to cloud platforms including AWS, Azure, and Google Cloud, optimizing for scalability, security, and cost-effectiveness.",
 features: ["Multi-Cloud Strategy","Hybrid Cloud Setup","Cloud Optimization","Security Configuration"]
 },
 {
 icon: Workflow,
 title:"Business Process Migration",
 description:"Migration of business processes and workflows to new systems while maintaining operational efficiency and improving automation capabilities.",
 features: ["Workflow Automation","Process Optimization","Integration Setup","User Training"]
 }
 ];

 // Migration Challenges
 const migrationChallenges = [
 {
 icon: AlertTriangle,
 title:"Security Vulnerabilities",
 description:"Protecting sensitive data during transfer with advanced encryption, secure channels, and comprehensive access controls to prevent data breaches and unauthorized access."
 },
 {
 icon: Database,
 title:"Data Structure Issues",
 description:"Resolving incompatibilities between source and target systems through careful schema mapping, data transformation, and structural optimization."
 },
 {
 icon: Shield,
 title:"Data Corruption Risks",
 description:"Preventing data corruption through rigorous validation processes, checksums, and comprehensive backup strategies throughout the migration process."
 },
 {
 icon: CheckCircle,
 title:"Data Integrity Concerns",
 description:"Maintaining data accuracy and consistency across systems through automated validation, reconciliation processes, and comprehensive testing protocols."
 },
 {
 icon: DollarSign,
 title:"Budget Overruns",
 description:"Controlling migration costs through detailed planning, accurate estimation, and efficient project management to stay within budget constraints."
 },
 {
 icon: Settings,
 title:"Integration Challenges",
 description:"Ensuring seamless integration with existing systems through API development, middleware configuration, and comprehensive compatibility testing."
 }
 ];

 // FAQ Data
 const faqData = [
 {
 question:"How long does a typical data migration project take?",
 answer:"Data migration timelines vary significantly based on data volume, complexity, and system requirements. Simple migrations can be completed in 2-4 weeks, while complex enterprise migrations may take 3-6 months. Our team provides detailed project timelines during the initial assessment phase, considering factors such as data volume, system complexity, testing requirements, and business constraints."
 },
 {
 question:"What measures do you take to ensure data security during migration?",
 answer:"We implement multiple layers of security, including end-to-end encryption, secure transfer protocols (SFTP, HTTPS), access controls, and comprehensive audit logging. All data is encrypted both in transit and at rest. Our team follows industry best practices, including GDPR, HIPAA, and SOX compliance requirements. We also conduct security assessments and provide detailed security reports throughout the migration process."
 },
 {
 question:"Can you guarantee zero data loss during migration?",
 answer:"Yes, we guarantee zero data loss through our proven methodologies, including comprehensive data validation, checksums, backup strategies, and rollback procedures. We perform extensive pre-migration testing, implement parallel processing where possible, and conduct thorough post-migration validation to ensure 100% data integrity. Our track record shows a 99.9% success rate with zero data loss."
 },
 {
 question:"How do you minimize downtime during migration?",
 answer:"We employ various strategies to minimize downtime, including parallel migration processing, phased implementations, and real-time synchronization techniques. For critical systems, we can achieve near-zero downtime through live migration strategies, database replication, and careful timing of cutover processes. Most migrations are scheduled during off-peak hours to further reduce business impact."
 },
 {
 question:"What types of databases and systems can you migrate?",
 answer:"We support migration for all major database platforms, including Oracle, SQL Server, MySQL, PostgreSQL, MongoDB, and cloud databases (AWS RDS, Azure SQL, Google Cloud SQL). We also handle application migrations, file systems, email systems, and complete data center relocations. Our expertise covers both on-premises to cloud and cloud-to-cloud migrations."
 },
 {
 question:"Do you provide post-migration support and optimization?",
 answer:"Absolutely. We provide comprehensive post-migration support, including performance optimization, troubleshooting, user training, and ongoing maintenance. Our support packages include 24/7 monitoring, regular health checks, performance tuning, and assistance with any migration-related issues. We also offer long-term optimization services to ensure your new environment performs at peak efficiency."
 },
 {
 question:"How much does data migration cost?",
 answer:"Migration costs depend on factors such as data volume, complexity, timeline, and specific requirements. We offer transparent pricing with detailed cost breakdowns during the assessment phase. Our pricing models include fixed-price projects for standard migrations and flexible pricing for complex custom requirements. We provide cost estimates within 48 hours of initial consultation and guarantee no hidden fees."
 },
 {
 question:"What happens if something goes wrong during migration?",
 answer:"We have comprehensive contingency plans, including automated rollback procedures, real-time monitoring, and immediate response protocols. Our team maintains complete backups and can quickly restore systems to their original state if needed. We also provide 24/7 support during migration windows and have experienced engineers on standby to address any issues immediately."
 }
 ];

 const challenges = [
 {
 icon: Target,
 title:"Legacy System Modernization",
 description:"Transform outdated infrastructure and applications to modern, cloud-native environments that support current business needs and future growth opportunities while maintaining operational continuity."
 },
 {
 icon: Shield,
 title:"Data Security & Compliance",
 description:"Ensure complete data protection throughout the migration process with enterprise-grade security measures, regulatory compliance, and comprehensive audit trails for sensitive information."
 },
 {
 icon: Zap,
 title:"Business Continuity",
 description:"Maintain uninterrupted business operations during migration through strategic planning, parallel processing, and phased implementation approaches that minimize disruption."
 }
 ];

 const services = [
 {
 icon: Cloud,
 title:"Cloud Migration Strategy",
 description:"Develop comprehensive strategies for migrating your data infrastructure to cloud-native environments.",
 features: ["Cloud Platform Assessment","Migration Roadmap","Cost Optimization","Security Planning"]
 },
 {
 icon: Database,
 title:"Database Migration",
 description:"Seamlessly migrate databases across platforms while maintaining performance and data integrity.",
 features: ["Schema Conversion","Data Validation","Performance Optimization","Rollback Planning"]
 },
 {
 icon: ArrowUpDown,
 title:"Application Data Migration",
 description:"Migrate application data and configurations to new systems with zero business disruption.",
 features: ["Application Assessment","Data Mapping","Testing Protocols","Go-Live Support"]
 },
 {
 icon: Server,
 title:"Infrastructure Migration",
 description:"Modernize your IT infrastructure with strategic migration to scalable, efficient platforms.",
 features: ["Infrastructure Assessment","Capacity Planning","Network Configuration","Monitoring Setup"]
 }
 ];

 const migrationApproaches = [
 {
 title:"Lift and Shift",
 description:"Quick migration with minimal changes to existing applications and data structures."
 },
 {
 title:"Re-platform",
 description:"Optimize applications for cloud environments while maintaining core functionality."
 },
 {
 title:"Re-architect",
 description:"Complete transformation to leverage cloud-native features and modern architectures."
 },
 {
 title:"Hybrid Migration",
 description:"Strategic combination of on-premises and cloud solutions for optimal performance."
 },
 {
 title:"Phased Migration",
 description:"Gradual migration approach to minimize risk and ensure business continuity."
 },
 {
 title:"Big Bang Migration",
 description:"Complete migration in a single phase for maximum efficiency and minimal complexity."
 }
 ];

 const industries = [
 {
 icon: Building2,
 title:"Financial Services",
 description:"Secure, compliant data migration for banking, insurance, and investment platforms."
 },
 {
 icon: Heart,
 title:"Healthcare",
 description:"HIPAA-compliant migration of patient data and medical systems with zero downtime."
 },
 {
 icon: Home,
 title:"Real Estate",
 description:"Property data migration and MLS integration for enhanced market intelligence."
 }
 ];

 const benefits = [
 {
 icon: TrendingUp,
 title:"Enhanced Performance",
 description:"Improve system performance and scalability with modern data infrastructure."
 },
 {
 icon: Shield,
 title:"Improved Security",
 description:"Strengthen data security with advanced encryption and access controls."
 },
 {
 icon: Globe,
 title:"Global Accessibility",
 description:"Enable worldwide access to your data with cloud-based solutions."
 },
 {
 icon: Settings,
 title:"Operational Efficiency",
 description:"Streamline operations and reduce maintenance costs with automated systems."
 }
 ];

 const migrationProcess = [
 {
 title:"Assessment & Planning",
 description:"Comprehensive evaluation of existing infrastructure and migration requirements.",
 icon: Target
 },
 {
 title:"Strategy Design",
 description:"Development of detailed migration strategy and timeline with risk mitigation.",
 icon: Lightbulb
 },
 {
 title:"Environment Setup",
 description:"Preparation of target environment with security, networking, and monitoring.",
 icon: Settings
 },
 {
 title:"Data Migration",
 description:"Secure transfer of data with validation, testing, and quality assurance.",
 icon: RefreshCw
 },
 {
 title:"Testing & Validation",
 description:"Comprehensive testing to ensure data integrity and system functionality.",
 icon: CheckCircle
 },
 {
 title:"Go-Live & Support",
 description:"Deployment with ongoing monitoring and support for optimal performance.",
 icon: Award
 }
 ];

 return (
 <div className="min-h-screen bg-background ">
 <Header />

 {/* Hero Section */}
 <section className="relative py-24 lg:py-32 bg-secondary overflow-hidden ">
 {/* Modern Background Pattern */}
 <div className="hidden ">
 {/* Geometric Grid Pattern */}

 {/* Subtle Gradient Orbs */}
 </div>

 {/* Floating Tech Icons */}
 <div className="hidden ">
 <div className="absolute top-20 left-[10%] opacity-30 ">
 <div className="">
 <Database className="w-8 h-8 text-primary drop-shadow-sm " />
 </div>
 </div>
 <div className="absolute top-32 right-[15%] opacity-25 ">
 <div className="">
 <Cloud className="w-6 h-6 text-primary drop-shadow-sm " />
 </div>
 </div>
 <div className="absolute bottom-32 left-[20%] opacity-20 ">
 <div className="">
 <ArrowUpDown className="w-7 h-7 text-primary drop-shadow-sm " />
 </div>
 </div>
 <div className="absolute bottom-20 right-[10%] opacity-30 ">
 <div className="">
 <Server className="w-8 h-8 text-primary drop-shadow-sm " />
 </div>
 </div>
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="max-w-6xl mx-auto text-center ">
 {/* Modern Badge */}
 <div className="inline-flex items-center justify-center mb-8 animate-fade-in-up ">
 <Badge className="px-4 py-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-primary/20 dark:border-primary text-primary dark:text-white/80 hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 shadow-sm ">
 <Database className="w-4 h-4 mr-2 " />
 Enterprise Data Migration
 </Badge>
 </div>

 {/* Modern Heading */}
 <h1 className="text-5xl lg:text-7xl xl:text-8xl font-bold text-slate-900 dark:text-white mb-6 leading-[1.1] tracking-tight animate-fade-in-up " style={{animationDelay: '0.2s'}}>
 Seamless Data
 <br className="hidden sm:block " />
 <span className="text-primary ">
 Migration
 </span>
 </h1>

 {/* Modern Description */}
 <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed font-light animate-fade-in-up " style={{animationDelay: '0.4s'}}>
 Transform your business with enterprise-grade data migration solutions.{''}
 <span className="font-medium text-slate-700 dark:text-slate-200 ">Zero downtime</span>, {''}
 <span className="font-medium text-slate-700 dark:text-slate-200 ">complete security</span>, and {''}
 <span className="font-medium text-slate-700 dark:text-slate-200 ">proven methodologies</span> {''}
 ensure seamless transitions to modern platforms.
 </p>

 {/* Modern CTA Buttons */}
 <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up " style={{animationDelay: '0.6s'}}>
 <Button
 size="lg"
 className="px-8 py-4 text-lg font-semibold bg-primary hover: hover: text-white shadow-lg hover:shadow-lg transition-all duration-300 border-0 rounded-xl group"
 onClick={() => handleConsultationClick('hero-primary')}
 >
 Start Migration Project
 <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-" />
 </Button>
 <Button
 variant="outline"
 size="lg"
 className="px-8 py-4 text-lg font-semibold border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-400 dark:hover:border-slate-500 transition-all duration-300 rounded-xl"
 onClick={() => handleConsultationClick('hero-secondary')}
 >
 View Case Studies
 <FileText className="ml-2 w-5 h-5 " />
 </Button>
 </div>

 {/* Trust Indicators */}
 <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-700 animate-fade-in-up " style={{animationDelay: '0.8s'}}>
 <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 font-medium ">Trusted by industry leaders</p>
 <div className="flex flex-wrap justify-center items-center gap-8 opacity-60 ">
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors duration-300 ">
 <CheckCircle className="w-4 h-4 text-primary " />
 <span className="text-sm font-medium ">99.9% Success Rate</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors duration-300 ">
 <Shield className="w-4 h-4 text-primary " />
 <span className="text-sm font-medium ">Enterprise Security</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors duration-300 ">
 <Award className="w-4 h-4 text-primary " />
 <span className="text-sm font-medium ">Industry Certified</span>
 </div>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Statistics Section */}
 <section className="py-24 bg-secondary relative overflow-hidden ">
 {/* Enhanced Background Elements */}
 <div className="hidden ">
 {/* Animated gradient orbs */}

 {/* Floating geometric shapes */}
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-20 ">
 {/* Modern Badge */}
 <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-primary/20 dark:border-slate-600/50 rounded-full mb-8 shadow-lg animate-fade-in-up ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <BarChart3 className="w-4 h-4 text-primary dark:text-white/80 " />
 <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 ">Proven Excellence</span>
 </div>

 {/* Enhanced Heading */}
 <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tight animate-fade-in-up " style={{animationDelay: '0.2s'}}>
 <span className="text-slate-900 ">
 Migration Success
 </span>
 <span className="block mt-2 text-primary ">
 Statistics
 </span>
 </h2>

 {/* Enhanced Description */}
 <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed font-light animate-fade-in-up " style={{animationDelay: '0.4s'}}>
 Our track record speaks for itself. With{''}
 <span className="font-semibold text-primary dark:text-white/80 ">hundreds of successful migrations</span>,
 we deliver results that exceed expectations.
 </p>
 </div>

 {/* Enhanced Statistics Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ">
 {statistics.map((stat, index) => {
 const IconComponent = stat.icon;
 return (
 <div
 key={index}
 className="group relative animate-fade-in-up"
 style={{ animationDelay: `${0.6 + index * 0.1}s` }}
 >
 {/* Card with enhanced styling */}
 <div className="relative bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/20 dark:border-slate-700/50 rounded-2xl p-8 text-center transition-all duration-300 hover:shadow-corporate dark: group-hover:border-white/50/50 dark:group-hover:border-primary/50 ">
 {/* Hover gradient overlay */}

 {/* Icon container with enhanced styling */}
 <div className="relative z-10 mx-auto mb-6 w-16 h-16 rounded-2xl flex items-center justify-center transition duration-300 shadow-lg bg-primary/10 ">
 <IconComponent className="w-8 h-8 text-primary dark:text-white/80 group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 " />
 </div>

 {/* Enhanced number display */}
 <div className="relative z-10 text-5xl lg:text-6xl font-bold mb-3 transition duration-300 text-primary ">
 {stat.number}
 </div>

 {/* Enhanced label */}
 <h3 className="relative z-10 text-lg lg:text-xl font-semibold text-slate-800 dark:text-slate-200 mb-3 group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 ">
 {stat.label}
 </h3>

 {/* Enhanced description */}
 <p className="relative z-10 text-slate-600 dark:text-slate-400 leading-relaxed text-sm lg:text-base ">
 {stat.description}
 </p>

 {/* Subtle bottom accent */}
 </div>
 </div>
 );
 })}
 </div>

 {/* Additional trust indicators */}
 <div className="mt-20 text-center ">
 <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-2xl border border-white/30 dark:border-slate-700/30 shadow-lg ">
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Real-time Monitoring</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">24/7 Support</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Enterprise Grade</span>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* When is Data Migration Necessary */}
 <section className="py-20 bg-secondary relative overflow-hidden ">
 {/* Enhanced Background Elements */}
 <div className="hidden ">
 {/* Animated gradient orbs */}

 {/* Floating geometric shapes */}

 {/* Grid pattern overlay */}
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-20 ">
 {/* Enhanced Badge */}
 <Badge variant="outline" className="mb-8 px-6 py-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border-primary/20 dark:border-white/30 shadow-lg hover:shadow-lg transition-all duration-300 animate-fade-in-up ">
 <HelpCircle className="w-5 h-5 mr-3 text-primary dark:text-white/80 " />
 <span className="text-primary dark:text-white/80 font-medium ">Migration Drivers</span>
 </Badge>

 {/* Enhanced Heading */}
 <h2 className="text-4xl lg:text-6xl font-bold mb-8 tracking-tight animate-fade-in-up " style={{animationDelay: '0.2s'}}>
 <span className="text-slate-900 ">
 When is Data Migration
 </span>
 <span className="block text-primary ">
 Necessary?
 </span>
 </h2>

 {/* Enhanced Description */}
 <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed animate-fade-in-up " style={{animationDelay: '0.4s'}}>
 Data migration becomes essential when businesses need to modernize infrastructure, improve performance, or adapt to changing technological landscapes.
 </p>

 {/* Decorative line */}
 <div className="mt-8 w-32 h-1 bg-secondary mx-auto rounded-full "></div>
 </div>

 {/* Enhanced Cards Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {migrationReasons.map((reason, index) => {
 const IconComponent = reason.icon;
 return (
 <Card
 key={index}
 className={`group hover:shadow-corporate transition-all duration-300 border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md overflow-hidden relative animate-fade-in-up`}
 style={{ animationDelay: `${0.6 + index * 0.1}s` }}
 >
 {/* Card background gradient */}

 {/* Glass morphism effect */}

 <CardHeader className="relative z-10 pb-4 ">
 <div className="flex items-start gap-4 mb-6 ">
 {/* Enhanced Icon Container */}
 <div className="relative ">
 <div className="p-4 rounded-xl transition-all duration-300 bg-primary/10 group-hover:bg-primary/90 ">
 <IconComponent className="w-8 h-8 text-primary dark:text-white/80 group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 " />
 </div>
 {/* Icon glow effect */}
 </div>

 {/* Enhanced Title */}
 <div className="flex-1 ">
 <CardTitle className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 leading-tight mb-3 ">
 {reason.title}
 </CardTitle>
 </div>
 </div>
 </CardHeader>

 <CardContent className="relative z-10 pt-0 ">
 {/* Enhanced Description */}
 <CardDescription className="text-slate-600 dark:text-slate-300 leading-relaxed text-base group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-300 ">
 {reason.description}
 </CardDescription>

 {/* Subtle bottom accent */}
 </CardContent>

 {/* Hover shimmer effect */}
 </Card>
 );
 })}
 </div>

 {/* Additional trust indicators */}
 <div className="mt-20 text-center ">
 <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-2xl border border-white/30 dark:border-slate-700/30 shadow-lg ">
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Expert Analysis</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Risk Assessment</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Strategic Planning</span>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Types of Data Migration */}
 <section className="py-20 bg-secondary relative overflow-hidden ">
 {/* Enhanced Background Elements */}
 <div className="hidden ">
 {/* Animated gradient orbs */}

 {/* Floating geometric shapes */}

 {/* Grid pattern overlay */}
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-20 ">
 {/* Enhanced Badge */}
 <Badge variant="outline" className="mb-8 px-6 py-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border-primary/20 dark:border-white/30 shadow-lg hover:shadow-lg transition-all duration-300 animate-fade-in-up ">
 <Layers className="w-5 h-5 mr-3 text-primary dark:text-white/80 " />
 <span className="text-primary dark:text-white/80 font-medium ">Migration Types</span>
 </Badge>

 {/* Enhanced Heading */}
 <h2 className="text-4xl lg:text-6xl font-bold mb-8 tracking-tight animate-fade-in-up " style={{animationDelay: '0.2s'}}>
 <span className="text-slate-900 ">
 Comprehensive Migration
 </span>
 <span className="block text-primary ">
 Solutions
 </span>
 </h2>

 {/* Enhanced Description */}
 <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed animate-fade-in-up " style={{animationDelay: '0.4s'}}>
 We specialize in all types of data migration, from simple storage transfers to complex enterprise-wide transformations.
 </p>

 {/* Decorative line */}
 <div className="mt-8 w-32 h-1 bg-secondary mx-auto rounded-full "></div>
 </div>
 {/* Enhanced Cards Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {migrationTypes.map((type, index) => {
 const IconComponent = type.icon;
 return (
 <Card
 key={index}
 className={`group hover:shadow-corporate transition-all duration-300 border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md overflow-hidden relative animate-fade-in-up`}
 style={{ animationDelay: `${0.6 + index * 0.1}s` }}
 >
 {/* Card background gradient */}

 {/* Glass morphism effect */}

 <CardHeader className="relative z-10 pb-4 ">
 <div className="flex items-center gap-4 mb-6 ">
 {/* Enhanced Icon Container */}
 <div className="relative ">
 <div className="p-4 rounded-xl transition-all duration-300 bg-primary/10 group-hover:bg-primary/90 ">
 <IconComponent className="w-8 h-8 text-primary dark:text-white/80 group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 " />
 </div>
 {/* Icon glow effect */}
 </div>

 {/* Enhanced Title */}
 <CardTitle className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 leading-tight mb-3 ">
 {type.title}
 </CardTitle>
 </div>

 {/* Enhanced Description */}
 <CardDescription className="text-slate-600 dark:text-slate-300 leading-relaxed text-base group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-300 mb-6 ">
 {type.description}
 </CardDescription>
 </CardHeader>

 <CardContent className="relative z-10 pt-0 ">
 {/* Enhanced Features List */}
 <ul className="space-y-3 ">
 {type.features.map((feature, featureIndex) => (
 <li key={featureIndex} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-300 ">
 <div className="relative ">
 <CheckCircle className="w-4 h-4 text-primary dark:text-white/80 group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 flex-shrink-0 " />
 </div>
 <span className="font-medium ">{feature}</span>
 </li>
 ))}
 </ul>

 {/* Subtle bottom accent */}
 </CardContent>

 {/* Hover shimmer effect */}
 </Card>
 );
 })}
 </div>

 {/* Additional trust indicators */}
 <div className="mt-20 text-center ">
 <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-2xl border border-white/30 dark:border-slate-700/30 shadow-lg ">
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">All Migration Types</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Enterprise Ready</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Zero Downtime</span>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Migration Challenges */}
 <section className="py-20 bg-secondary relative overflow-hidden ">
 {/* Enhanced Background Elements */}
 <div className="hidden ">
 {/* Animated gradient orbs */}

 {/* Floating geometric shapes */}

 {/* Grid pattern overlay */}
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-20 ">
 {/* Enhanced Badge */}
 <Badge variant="outline" className="mb-8 px-6 py-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border-primary/20 dark:border-white/30 shadow-lg hover:shadow-lg transition-all duration-300 animate-fade-in-up ">
 <AlertTriangle className="w-5 h-5 mr-3 text-primary dark:text-white/80 " />
 <span className="text-primary dark:text-white/80 font-medium ">Migration Challenges</span>
 </Badge>

 {/* Enhanced Heading */}
 <h2 className="text-4xl lg:text-6xl font-bold mb-8 tracking-tight animate-fade-in-up " style={{animationDelay: '0.2s'}}>
 <span className="text-slate-900 ">
 Overcoming Migration
 </span>
 <span className="block text-primary ">
 Challenges
 </span>
 </h2>

 {/* Enhanced Description */}
 <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed animate-fade-in-up " style={{animationDelay: '0.4s'}}>
 Data migration projects face numerous challenges. Our expertise and proven methodologies ensure successful outcomes while mitigating risks.
 </p>

 {/* Decorative line */}
 <div className="mt-8 w-32 h-1 bg-secondary mx-auto rounded-full "></div>
 </div>

 {/* Enhanced Cards Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {migrationChallenges.map((challenge, index) => {
 const IconComponent = challenge.icon;
 return (
 <Card
 key={index}
 className={`group hover:shadow-corporate transition-all duration-300 border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md overflow-hidden relative animate-fade-in-up`}
 style={{ animationDelay: `${0.6 + index * 0.1}s` }}
 >
 {/* Card background gradient */}

 {/* Glass morphism effect */}

 <CardHeader className="relative z-10 text-center pb-4 ">
 {/* Enhanced Icon Container */}
 <div className="relative mx-auto mb-6 ">
 <div className="p-4 bg-secondary rounded-xl group-hover: group-hover: transition-all duration-300 w-fit mx-auto ">
 <IconComponent className="w-8 h-8 text-primary dark:text-white/80 group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 " />
 </div>
 {/* Icon glow effect */}
 </div>

 {/* Enhanced Title */}
 <CardTitle className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 leading-tight mb-4 ">
 {challenge.title}
 </CardTitle>
 </CardHeader>

 <CardContent className="relative z-10 text-center pt-0 ">
 {/* Enhanced Description */}
 <CardDescription className="text-slate-600 dark:text-slate-300 leading-relaxed text-base group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-300 ">
 {challenge.description}
 </CardDescription>

 {/* Subtle bottom accent */}
 </CardContent>

 {/* Hover shimmer effect */}
 </Card>
 );
 })}
 </div>

 {/* Additional trust indicators */}
 <div className="mt-20 text-center ">
 <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-2xl border border-white/30 dark:border-slate-700/30 shadow-lg ">
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Risk Mitigation</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Expert Solutions</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Proven Methods</span>
 </div>
 </div>
 </div>
 </div>
 </section>



 {/* Migration Services Section */}
 <section className="py-20 bg-secondary relative overflow-hidden ">
 {/* Enhanced Background Elements */}
 <div className="hidden ">
 {/* Animated gradient orbs */}

 {/* Floating geometric shapes */}

 {/* Grid pattern overlay */}
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-20 ">
 {/* Enhanced Badge */}
 <Badge variant="outline" className="mb-8 px-6 py-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border-primary/20 dark:border-white/30 shadow-lg hover:shadow-lg transition-all duration-300 ">
 <Settings className="w-5 h-5 mr-3 text-primary dark:text-white/80 " />
 <span className="text-primary dark:text-white/80 font-medium ">Migration Services</span>
 </Badge>

 {/* Enhanced Heading */}
 <h2 className="text-4xl lg:text-6xl font-bold mb-8 tracking-tight ">
 <span className="text-slate-900 ">
 Comprehensive Migration
 </span>
 <span className="block text-primary ">
 Solutions
 </span>
 </h2>

 {/* Enhanced Description */}
 <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed ">
 From strategy to execution, we provide end-to-end data migration services tailored to your business needs and technical requirements.
 </p>

 {/* Decorative line */}
 <div className="mt-8 w-32 h-1 bg-secondary mx-auto rounded-full "></div>
 </div>

 {/* Enhanced Cards Grid */}
 <div className="grid lg:grid-cols-2 gap-8 ">
 {services.map((service, index) => {
 const IconComponent = service.icon;
 return (
 <Card
 key={index}
 className={`group hover:shadow-corporate transition-all duration-300 border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md overflow-hidden relative animate-fade-in-up`}
 style={{ animationDelay: `${index * 150}ms` }}
 >
 {/* Card background gradient */}

 {/* Glass morphism effect */}

 <CardHeader className="relative z-10 pb-4 ">
 <div className="flex items-start gap-4 mb-6 ">
 {/* Enhanced Icon Container */}
 <div className="relative ">
 <div className="p-4 rounded-xl transition-all duration-300 bg-primary/10 group-hover:bg-primary/90 ">
 <IconComponent className="w-8 h-8 text-primary dark:text-white/80 group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 " />
 </div>
 {/* Icon glow effect */}
 </div>

 {/* Enhanced Title */}
 <div className="flex-1 ">
 <CardTitle className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 leading-tight mb-4 ">
 {service.title}
 </CardTitle>
 <CardDescription className="text-slate-600 dark:text-slate-300 leading-relaxed text-base group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-300 ">
 {service.description}
 </CardDescription>
 </div>
 </div>
 </CardHeader>

 <CardContent className="relative z-10 pt-0 ">
 {/* Enhanced Features List */}
 <div className="bg-slate-50/50 dark:bg-slate-700/30 rounded-xl p-4 group-hover:bg-slate-100/50 dark:group-hover:bg-slate-600/30 transition-colors duration-300 ">
 <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 Key Features
 </h4>
 <ul className="space-y-2 ">
 {service.features.map((feature, featureIndex) => (
 <li key={featureIndex} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-300 ">
 <CheckCircle className="w-4 h-4 text-primary dark:text-white/80 flex-shrink-0 " />
 <span>{feature}</span>
 </li>
 ))}
 </ul>
 </div>

 {/* Subtle bottom accent */}
 </CardContent>

 {/* Hover shimmer effect */}
 </Card>
 );
 })}
 </div>

 {/* Additional trust indicators */}
 <div className="mt-20 text-center ">
 <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-2xl border border-white/30 dark:border-slate-700/30 shadow-lg ">
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">End-to-End Solutions</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Expert Guidance</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Tailored Approach</span>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Migration Process Section */}
 <section className="py-20 bg-secondary relative overflow-hidden ">
 {/* Enhanced Background Elements */}
 <div className="hidden ">
 {/* Animated gradient orbs */}

 {/* Floating geometric shapes */}

 {/* Grid pattern overlay */}
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-20 ">
 {/* Enhanced Badge */}
 <Badge variant="outline" className="mb-8 px-6 py-3 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border-primary/20 dark:border-white/30 shadow-lg hover:shadow-lg transition-all duration-300 ">
 <RefreshCw className="w-5 h-5 mr-3 text-primary dark:text-white/80 " />
 <span className="text-primary dark:text-white/80 font-medium ">Migration Process</span>
 </Badge>

 {/* Enhanced Heading */}
 <h2 className="text-4xl lg:text-6xl font-bold mb-8 tracking-tight ">
 <span className="text-slate-900 ">
 Our Proven Migration
 </span>
 <span className="block text-primary ">
 Methodology
 </span>
 </h2>

 {/* Enhanced Description */}
 <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed ">
 A systematic approach ensuring successful data migration with minimal risk and maximum efficiency through proven methodologies.
 </p>

 {/* Decorative line */}
 <div className="mt-8 w-32 h-1 bg-secondary mx-auto rounded-full "></div>
 </div>

 {/* Enhanced Cards Grid */}
 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {migrationProcess.map((process, index) => {
 const IconComponent = process.icon;
 return (
 <Card
 key={index}
 className={`group hover:shadow-corporate transition-all duration-300 border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md overflow-hidden relative animate-fade-in-up`}
 style={{ animationDelay: `${index * 150}ms` }}
 >
 {/* Card background gradient */}

 {/* Glass morphism effect */}



 <CardHeader className="relative z-10 pb-4 ">
 {/* Enhanced Icon Container */}
 <div className="relative mb-6 ">
 <div className="p-4 rounded-xl transition-all duration-300 w-fit bg-primary/10 group-hover:bg-primary/90 ">
 <IconComponent className="w-8 h-8 text-primary dark:text-white/80 group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 " />
 </div>
 {/* Icon glow effect */}
 </div>

 {/* Enhanced Title */}
 <CardTitle className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 leading-tight mb-4 ">
 {process.title}
 </CardTitle>
 </CardHeader>

 <CardContent className="relative z-10 pt-0 ">
 {/* Enhanced Description */}
 <CardDescription className="text-slate-600 dark:text-slate-300 leading-relaxed text-base group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors duration-300 mb-4 ">
 {process.description}
 </CardDescription>

 {/* Process Flow Indicator */}
 <div className="mt-4 flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <div className="flex-1 h-0.5 rounded-full bg-primary/50 "></div>
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 </div>

 {/* Subtle bottom accent */}
 </CardContent>

 {/* Hover shimmer effect */}
 </Card>
 );
 })}
 </div>

 {/* Additional trust indicators */}
 <div className="mt-20 text-center ">
 <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-2xl border border-white/30 dark:border-slate-700/30 shadow-lg ">
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Systematic Approach</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Risk Mitigation</span>
 </div>
 <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="text-sm font-medium ">Proven Methodology</span>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Migration Approaches Section */}
 <section className="py-20 bg-secondary relative overflow-hidden ">
 {/* Enhanced Background Elements */}
 <div className="hidden ">
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-16 ">
 {/* Enhanced Glass Morphism Badge */}
 <Badge variant="outline" className="mb-6 px-6 py-3 backdrop-blur-md border-primary/30 shadow-lg hover:shadow-lg transition-all duration-300 bg-primary/10 ">
 <Lightbulb className="w-4 h-4 mr-2 text-primary dark:text-white/80 " />
 <span className="text-primary dark:text-white/80 font-medium ">Migration Strategies</span>
 </Badge>

 {/* Enhanced Heading with Gradient */}
 <h2 className="text-4xl lg:text-6xl font-bold mb-8 tracking-tight ">
 <span className="text-slate-900 ">
 Flexible Migration
 </span>
 <span className="block text-primary ">
 Approaches
 </span>
 </h2>

 {/* Enhanced Description */}
 <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed ">
 Choose the optimal migration strategy that aligns with your business objectives and technical requirements.
 </p>

 {/* Decorative line */}
 <div className="mt-8 w-32 h-1 mx-auto rounded-full bg-primary "></div>
 </div>

 {/* Enhanced Cards Grid */}
 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {migrationApproaches.map((approach, index) => (
 <Card key={index} className="group hover:shadow-corporate transition-all duration-300 border-border/50 hover:border-primary/30 bg-background/80 backdrop-blur-md relative overflow-hidden ">
 {/* Enhanced Shimmer Effect */}

 <CardHeader className="relative z-10 ">
 <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary dark:group-hover:text-white/80 transition-colors duration-300 leading-tight mb-3 ">
 {approach.title}
 </CardTitle>
 </CardHeader>
 <CardContent className="relative z-10 ">
 <CardDescription className="text-muted-foreground leading-relaxed group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors duration-300 ">
 {approach.description}
 </CardDescription>
 </CardContent>
 </Card>
 ))}
 </div>

 {/* Additional trust indicators */}
 <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-sm text-slate-500 dark:text-slate-400 ">
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="font-medium ">Flexible Strategies</span>
 </div>
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="font-medium ">Business Aligned</span>
 </div>
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full "></div>
 <span className="font-medium ">Technical Excellence</span>
 </div>
 </div>
 </div>
 </section>

 {/* Industries Section */}
 <section className="py-20 bg-background relative overflow-hidden ">
 {/* Background Elements */}
 <div className="hidden ">
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-16 ">
 <Badge variant="outline" className="mb-6 px-4 py-2 bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-colors duration-300 ">
 <Building2 className="w-4 h-4 mr-2 text-primary " />
 <span className="font-medium text-primary ">Industries We Serve</span>
 </Badge>
 <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 tracking-wide ">
 Specialized Migration
 <span className="block text-primary ">Expertise</span>
 </h2>
 <div className="w-24 h-1 bg-primary mx-auto mb-8 rounded-full "></div>
 <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed ">
 Industry-specific migration solutions designed to meet unique compliance and operational requirements.
 </p>
 </div>

 <div className="grid md:grid-cols-3 gap-8 ">
 {industries.map((industry, index) => {
 const IconComponent = industry.icon;
 return (
 <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30 bg-background/80 backdrop-blur-sm text-center relative overflow-hidden ">
 {/* Shimmer Effect */}

 <CardHeader className="relative z-10 ">
 <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors duration-300 ">
 <IconComponent className="w-10 h-10 text-primary " />
 </div>
 <CardTitle className="text-xl font-medium text-foreground group-hover:text-primary transition-colors duration-300 leading-tight mb-3 ">
 {industry.title}
 </CardTitle>
 </CardHeader>
 <CardContent className="relative z-10 ">
 <CardDescription className="text-muted-foreground leading-relaxed ">
 {industry.description}
 </CardDescription>
 </CardContent>
 </Card>
 );
 })}
 </div>
 </div>
 </section>

 {/* Benefits Section */}
 <section className="py-20 bg-white relative overflow-hidden ">
 {/* Background Elements */}
 <div className="hidden ">
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-16 ">
 <Badge variant="outline" className="mb-6 px-4 py-2 bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-colors duration-300 ">
 <Award className="w-4 h-4 mr-2 text-primary " />
 <span className="font-medium text-primary ">Migration Benefits</span>
 </Badge>
 <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 tracking-wide ">
 Transform Your
 <span className="block text-primary ">Data Infrastructure</span>
 </h2>
 <div className="w-24 h-1 bg-primary mx-auto mb-8 rounded-full "></div>
 <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed ">
 Unlock the full potential of modern data infrastructure with our comprehensive migration services.
 </p>
 </div>

 <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 ">
 {benefits.map((benefit, index) => {
 const IconComponent = benefit.icon;
 return (
 <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30 bg-background/80 backdrop-blur-sm text-center relative overflow-hidden ">
 {/* Shimmer Effect */}

 <CardHeader className="relative z-10 ">
 <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors duration-300 ">
 <IconComponent className="w-8 h-8 text-primary " />
 </div>
 <CardTitle className="text-lg font-medium text-foreground group-hover:text-primary transition-colors duration-300 leading-tight mb-3 ">
 {benefit.title}
 </CardTitle>
 </CardHeader>
 <CardContent className="relative z-10 ">
 <CardDescription className="text-muted-foreground leading-relaxed min-h-[2.5rem]">
 {benefit.description}
 </CardDescription>
 </CardContent>
 </Card>
 );
 })}
 </div>
 </div>
 </section>

 {/* Why Choose ImpTrax Section */}
 <section className="py-20 bg-background relative overflow-hidden ">
 {/* Background Elements */}
 <div className="hidden ">
 </div>

 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-16 ">
 <Badge variant="outline" className="mb-6 px-4 py-2 bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-colors duration-300 ">
 <Award className="w-4 h-4 mr-2 text-primary " />
 <span className="font-medium text-primary ">Why Choose ImpTrax</span>
 </Badge>
 <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 tracking-wide ">
 Your Trusted Migration
 <span className="block text-primary ">Partner</span>
 </h2>
 {/* Decorative Line */}
 <div className="w-24 h-1 bg-primary mx-auto mb-8 rounded-full "></div>
 <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed ">
 Partner with ImpTrax for seamless data migration that transforms your business infrastructure.
 </p>
 </div>

 <div className="grid lg:grid-cols-2 gap-12 items-center ">
 <div className="grid gap-6 ">
 <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30 bg-background/80 backdrop-blur-sm relative overflow-hidden ">
 {/* Shimmer Effect */}

 <CardHeader className="relative z-10 ">
 <div className="flex items-center gap-4 ">
 <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300 ">
 <Users className="w-8 h-8 text-primary " />
 </div>
 <CardTitle className="text-xl font-medium text-foreground group-hover:text-primary transition-colors duration-300 leading-tight mb-3 ">
 Expert Team
 </CardTitle>
 </div>
 </CardHeader>
 <CardContent className="relative z-10 ">
 <CardDescription className="text-muted-foreground leading-relaxed ">
 Certified migration specialists with extensive experience across multiple platforms and industries.
 </CardDescription>
 </CardContent>
 </Card>

 <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30 bg-background/80 backdrop-blur-sm relative overflow-hidden ">
 {/* Shimmer Effect */}

 <CardHeader className="relative z-10 ">
 <div className="flex items-center gap-4 ">
 <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors duration-300 ">
 <CheckCircle className="w-8 h-8 text-accent " />
 </div>
 <CardTitle className="text-xl font-medium text-foreground group-hover:text-accent transition-colors duration-300 leading-tight mb-3 ">
 Proven Methodology
 </CardTitle>
 </div>
 </CardHeader>
 <CardContent className="relative z-10 ">
 <CardDescription className="text-muted-foreground leading-relaxed min-h-[3rem]">
 Time-tested migration processes that ensure data integrity and minimize business disruption.
 </CardDescription>
 </CardContent>
 </Card>
 </div>

 <div className="grid gap-6 ">
 <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30 bg-background/80 backdrop-blur-sm relative overflow-hidden ">
 {/* Shimmer Effect */}

 <CardHeader className="relative z-10 ">
 <div className="flex items-center gap-4 ">
 <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300 ">
 <Globe className="w-8 h-8 text-primary " />
 </div>
 <CardTitle className="text-xl font-medium text-foreground group-hover:text-primary transition-colors duration-300 leading-tight mb-3 ">
 Scalable Solutions
 </CardTitle>
 </div>
 </CardHeader>
 <CardContent className="relative z-10 ">
 <CardDescription className="text-muted-foreground leading-relaxed min-h-[3rem]">
 Future-ready migration solutions that scale with your business growth and evolving needs.
 </CardDescription>
 </CardContent>
 </Card>

 <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-accent/30 bg-background/80 backdrop-blur-sm relative overflow-hidden ">
 {/* Shimmer Effect */}

 <CardHeader className="relative z-10 ">
 <div className="flex items-center gap-4 ">
 <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors duration-300 ">
 <Shield className="w-8 h-8 text-accent " />
 </div>
 <CardTitle className="text-xl font-medium text-foreground group-hover:text-accent transition-colors duration-300 leading-tight mb-3 ">
 Ongoing Support
 </CardTitle>
 </div>
 </CardHeader>
 <CardContent className="relative z-10 ">
 <CardDescription className="text-muted-foreground leading-relaxed min-h-[3rem]">
 Comprehensive post-migration support and monitoring to ensure optimal performance and security.
 </CardDescription>
 </CardContent>
 </Card>
 </div>
 </div>

 {/* Bottom CTA */}
 <div className="text-center mt-16 ">
 <Button
 size="lg"
 className="px-8 py-4 text-lg font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-lg transition-all duration-300 group"
 onClick={() => handleConsultationClick('why-choose-cta')}
 >
 Start Your Migration Journey
 <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition duration-300 " />
 </Button>
 </div>
 </div>
 </section>

 {/* FAQ Section */}
 <section className="py-20 bg-white relative overflow-hidden ">
 <div className="container mx-auto px-4 relative z-10 ">
 <div className="text-center mb-16 ">
 <Badge variant="outline" className="mb-6 px-4 py-2 bg-background/80 backdrop-blur-sm border-primary/20 ">
 <HelpCircle className="w-4 h-4 mr-2 text-primary " />
 Frequently Asked Questions
 </Badge>
 <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 tracking-wide ">
 Common Migration <span className="text-primary ">Questions</span>
 </h2>
 <div className="w-24 h-1 bg-primary mx-auto mb-8 rounded-full "></div>
 <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed ">
 Get answers to the most common questions about our data migration services and processes.
 </p>
 </div>

 <div className="max-w-4xl mx-auto ">
 <div className="space-y-4 ">
 {faqData.map((faq, index) => (
 <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30 bg-background/80 backdrop-blur-sm overflow-hidden ">
 <CardHeader
 className="cursor-pointer p-6 hover:bg-primary/5 transition-colors duration-300"
 onClick={() => toggleFaq(index)}
 >
 <div className="flex items-center justify-between ">
 <CardTitle className="text-lg font-medium text-foreground group-hover:text-primary transition-colors duration-300 text-left leading-tight ">
 {faq.question}
 </CardTitle>
 <div className="flex-shrink-0 ml-4 ">
 {expandedFaq === index ? (
 <ChevronUp className="w-5 h-5 text-primary transition duration-300 " />
 ) : (
 <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300 " />
 )}
 </div>
 </div>
 </CardHeader>
 {expandedFaq === index && (
 <CardContent className="px-6 pb-6 pt-0 animate-in slide-in-from-top-2 duration-300 ">
 <div className="border-t border-border/30 pt-4 ">
 <CardDescription className="text-muted-foreground leading-relaxed text-base ">
 {faq.answer}
 </CardDescription>
 </div>
 </CardContent>
 )}
 </Card>
 ))}
 </div>

 {/* Contact CTA within FAQ */}
 <div className="mt-12 text-center ">
 <Card className="bg-secondary border-primary/20 ">
 <CardContent className="p-8 ">
 <h3 className="text-2xl font-bold text-foreground mb-4 ">
 Still Have Questions?
 </h3>
 <p className="text-muted-foreground mb-6 leading-relaxed ">
 Our migration experts are ready to discuss your specific requirements and provide personalized solutions.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center ">
 <Button
 size="lg"
 className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-lg transition-all duration-300 group"
 onClick={() => handleConsultationClick('faq-consultation')}
 >
 <Calendar className="mr-2 w-5 h-5 " />
 Schedule Consultation
 <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition duration-300 " />
 </Button>
 <Button
 asChild
 size="lg"
 variant="outline"
 className="px-6 py-3 border-primary/30 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
 >
 <a href="tel:+1-555-0123">
 <Phone className="mr-2 w-5 h-5 " />
 Call Now
 </a>
 </Button>
 </div>
 </CardContent>
 </Card>
 </div>
 </div>
 </div>
 </section>

 {/* CTA Section */}
 <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden ">
 {/* Background Pattern */}
 <div className="absolute inset-0 ">
 </div>

 <div className="container mx-auto px-4 text-center relative z-10 ">
 <h2 className="text-3xl lg:text-5xl font-bold mb-6 tracking-wide ">
 Ready to Migrate Your Data?
 </h2>
 <p className="text-xl lg:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed opacity-90 ">
 Transform your data infrastructure with our expert migration services. Get started today.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center items-center ">
 <Button
 size="lg"
 variant="secondary"
 className="px-8 py-4 text-lg font-medium bg-background text-foreground hover:bg-background/90 shadow-lg hover:shadow-lg transition-all duration-300 group"
 onClick={() => handleConsultationClick('cta-primary')}
 >
 Schedule Consultation
 <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition duration-300 " />
 </Button>
 <Button
 size="lg"
 variant="outline"
 className="px-8 py-4 text-lg font-medium border-2 border-gray-800 hover:border-gray-700 hover:bg-gray-800/10 text-gray-800 transition-all duration-300"
 onClick={() => navigate('/case-studies')}
 >
 View Case Studies
 </Button>
 </div>
 </div>
 </section>

 <Footer />
 </div>
 );
};

export default DataMigration;