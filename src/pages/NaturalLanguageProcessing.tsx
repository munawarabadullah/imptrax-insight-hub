import React, { useEffect, useState } from 'react';
import { Button } from '../components/ui/button';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Brain, FileText, Globe, BarChart3, Users, Mic, Tag, Plus, Minus } from 'lucide-react';

const NaturalLanguageProcessing: React.FC = () => {
 const navigate = useNavigate();

 const handleStartNLPProjectClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'nlp',
 button: 'start-nlp-project'
 }
 });
 };

 const handleConsultExpertsClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'nlp',
 button: 'consult-experts'
 }
 });
 };

 const handleGetStartedTodayClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'Natural Language Processing',
 button: 'Tell Us About Your Project'
 }
 });
 };

 const handleScheduleConsultationClick = () => {
 navigate('/schedule-consultation', {
 state: {
 source: 'nlp',
 button: 'schedule-consultation'
 }
 });
 };

 useEffect(() => {
 // SEO optimization
 document.title = "Natural Language Processing Services | ImpTrax - NLP Solutions";
 const metaDescription = document.querySelector('meta[name="description"]');
 if (metaDescription) {
 metaDescription.setAttribute('content', 'Transform text data into actionable insights with ImpTrax NLP services. Sentiment analysis, language translation, chatbots, and text processing solutions for enterprise success.');
 } else {
 const meta = document.createElement('meta');
 meta.name = 'description';
 meta.content = 'Transform text data into actionable insights with ImpTrax NLP services. Sentiment analysis, language translation, chatbots, and text processing solutions for enterprise success.';
 document.head.appendChild(meta);
 }
 }, []);

 const nlpServices = [
 {
 icon: BarChart3,
 title: "Sentiment Analysis",
 description: "Analyze customer emotions and opinions from text data to improve products, services, and customer satisfaction through data-driven insights."
 },
 {
 icon: FileText,
 title: "Text Summarization",
 description: "Automatically condense lengthy documents and content into concise summaries, enabling faster comprehension and efficient decision-making processes."
 },
 {
 icon: Globe,
 title: "Language Translation",
 description: "Break language barriers with accurate, AI-powered translation services that enable global reach and multilingual communication capabilities."
 },
 {
 icon: Tag,
 title: "Text Classification",
 description: "Efficiently categorize and organize large volumes of text data using advanced machine learning algorithms for improved content management."
 },
 {
 icon: Mic,
 title: "Speech Recognition",
 description: "Convert spoken language into written text with high accuracy, enabling analysis of audio content and voice-driven applications."
 },
 {
 icon: Users,
 title: "Named Entity Recognition",
 description: "Identify and classify key entities such as people, organizations, locations, and dates within text data for enhanced information extraction."
 }
 ];

 const features = [
 {
 title: "High Accuracy",
 description: "Advanced machine learning algorithms and modern NLP techniques ensure precise analysis and reliable results for your text data processing needs."
 },
 {
 title: "Customization",
 description: "Tailored NLP solutions designed to meet your specific business requirements, including custom models, languages, and specialized domain expertise."
 },
 {
 title: "Efficiency",
 description: "Streamlined processing of vast amounts of textual data with automated workflows that deliver valuable insights and improve operational efficiency."
 },
 {
 title: "Integration",
 description: "Seamless integration with existing systems, chatbots, virtual assistants, and business applications for enhanced user experiences and workflows."
 }
 ];

 const benefits = [
 {
 title: "Enhanced Decision Making",
 description: "Transform unstructured text data into actionable insights that drive informed business decisions and strategic planning."
 },
 {
 title: "Improved Customer Experience",
 description: "Better understand customer sentiment and feedback to enhance products, services, and overall customer satisfaction."
 },
 {
 title: "Operational Efficiency",
 description: "Automate text processing tasks, reduce manual effort, and accelerate information extraction from documents and communications."
 },
 {
 title: "Global Reach",
 description: "Break language barriers with translation services and multilingual support to expand your business internationally."
 },
 {
 title: "Cost Reduction",
 description: "Reduce operational costs through automation of text analysis, content moderation, and document processing workflows."
 },
 {
 title: "Competitive Advantage",
 description: "Leverage advanced NLP capabilities to stay ahead of competitors and unlock new business opportunities from text data."
 }
 ];

 const industries = [
 { name: "Healthcare", description: "Medical record analysis and patient feedback processing " },
 { name: "Financial Services", description: "Document analysis and compliance monitoring " },
 { name: "E-commerce", description: "Product review analysis and customer support automation " },
 { name: "Media & Publishing", description: "Content categorization and automated summarization " },
 { name: "Legal Services", description: "Contract analysis and legal document processing " },
 { name: "Education", description: "Automated grading and content analysis " }
 ];

 return (
 <div className="min-h-screen bg-secondary ">
 <Header />

 {/* Hero Section */}
 <section className="relative pt-28 md:pt-40 pb-32 md:pb-40 px-4 sm:px-6 lg:px-8 overflow-hidden ">
 {/* Premium corporate background */}
 <div className="hidden ">
 {/* Primary gradient foundation */}

 {/* Corporate radial highlights */}

 {/* Sophisticated grid pattern */}

 {/* Premium floating elements */}

 {/* Corporate accent lines */}
 </div>

 <div className="relative max-w-8xl mx-auto text-center ">
 {/* Corporate badge */}
 <div className="animate-fade-in-up mb-8 ">
 <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/60 backdrop-blur-md border border-primary/20 shadow-lg ">
 <div className="w-2 h-2 rounded-full mr-3 bg-primary " />
 <span className="text-sm font-semibold text-gray-700 tracking-wide uppercase ">Enterprise NLP Solutions</span>
 </div>
 </div>

 <div className="animate-fade-in-up ">
 <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-10 leading-[0.9] tracking-tight ">
 <span className="text-slate-900 ">
 Natural Language
 </span>
 <br />
 <span className="text-primary ">
 Processing
 </span>
 <br />
 <span className="text-4xl md:text-6xl lg:text-7xl font-light text-gray-700 mt-2 block ">
 Excellence
 </span>
 </h1>
 </div>

 <div className="animate-fade-in-up ">
 <p className="text-xl md:text-2xl lg:text-3xl text-gray-600 mb-16 max-w-6xl mx-auto leading-relaxed font-light ">
 Transform your enterprise with ImpTrax's cutting-edge Natural Language Processing solutions.{''}
 <span className="font-medium text-gray-700 ">Unlock actionable insights</span> from unstructured text data and{''}
 <span className="font-medium text-gray-700 ">enable intelligent automation</span> that drives measurable business outcomes.
 </p>
 </div>

 <div className="animate-fade-in-up ">
 <div className="flex flex-col lg:flex-row gap-8 justify-center items-center mb-12 ">
 <Button
 size="lg"
 className="text-white px-12 py-5 rounded-2xl text-xl font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 group relative overflow-hidden bg-primary"
 onClick={handleStartNLPProjectClick}
 >
 <span className="relative z-10 ">Start Your NLP Journey</span>
 <span className="ml-3 group-hover:translate-x-2 transition duration-300 relative z-10 ">→</span>
 </Button>
 <Button
 size="lg"
 variant="outline"
 className="border-2 border-gray-300 text-gray-700 hover:border-primary hover:text-primary px-12 py-5 rounded-2xl text-xl font-semibold hover:shadow-lg transition-all duration-300 bg-white/90 backdrop-blur-md hover:bg-white group"
 onClick={handleConsultExpertsClick}
 >
 <span className="group-hover:text-primary transition-colors duration-300 ">Consult Our Experts</span>
 </Button>
 </div>

 {/* Trust indicators */}
 <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500 font-medium ">
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>Enterprise-Grade Security</span>
 </div>
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>99.9% Uptime SLA</span>
 </div>
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>24/7 Expert Support</span>
 </div>
 </div>
 </div>
 </div>

 {/* Decorative gradient fade to next section */}
 </section>

 {/* Services Section */}
 <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden ">
 {/* Sophisticated background */}
 <div className="hidden ">
 {/* Premium gradient foundation */}

 {/* Corporate geometric patterns */}

 {/* Elegant floating elements */}

 {/* Premium accent lines */}
 </div>

 <div className="relative max-w-8xl mx-auto ">
 {/* Section header with corporate elegance */}
 <div className="text-center mb-20 ">
 {/* Corporate badge */}
 <div className="animate-fade-in-up mb-8 ">
 <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 backdrop-blur-md border border-primary/20 shadow-lg ">
 <div className="w-2 h-2 rounded-full mr-3 bg-primary " />
 <span className="text-sm font-semibold text-gray-700 tracking-wide uppercase ">Comprehensive Solutions</span>
 </div>
 </div>

 <div className="animate-fade-in-up ">
 <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight ">
 <span className="text-slate-900 ">
 Enterprise-Grade
 </span>
 <br />
 <span className="text-primary ">
 NLP Services
 </span>
 </h2>
 </div>

 <div className="animate-fade-in-up ">
 <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light ">
 Comprehensive natural language processing solutions designed to
 <span className="font-medium text-gray-700 "> extract meaning, insights, and value</span> from your enterprise text data
 </p>
 </div>

 {/* Trust indicators */}
 <div className="animate-fade-in-up mt-12 ">
 <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500 font-medium ">
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>ISO 27001 Certified</span>
 </div>
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>GDPR Compliant</span>
 </div>
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>Enterprise SLA</span>
 </div>
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>24/7 Monitoring</span>
 </div>
 </div>
 </div>
 </div>

 {/* Enhanced services grid */}
 <div className="animate-fade-in-up ">
 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 ">
 {nlpServices.map((service, index) => {
 const IconComponent = service.icon;
 return (
 <div
 key={index}
 className="group relative bg-white/90 backdrop-blur-md rounded-2xl p-8 lg:p-10 shadow-xl hover:shadow-lg transition-all duration-300 border border-white/50 hover:border-primary/20 hover:scale-[1.02]"
 >
 {/* Premium card background */}

 {/* Content */}
 <div className="relative z-10 ">
 {/* Enhanced icon */}
 <div className="relative mb-8 ">
 <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-lg transition-all duration-300 bg-primary ">
 <IconComponent className="w-8 h-8 text-white " />
 </div>
 {/* Subtle glow effect */}
 </div>

 {/* Enhanced typography */}
 <h3 className="text-2xl font-bold text-gray-900 mb-6 group-hover:text-primary transition-colors duration-300 ">
 {service.title}
 </h3>
 <p className="text-gray-600 leading-relaxed text-lg font-light group-hover:text-gray-700 transition-colors duration-300 ">
 {service.description}
 </p>

 {/* Subtle accent line */}
 </div>

 {/* Premium corner accent */}
 </div>
 );
 })}
 </div>
 </div>

 {/* Corporate call-to-action */}
 <div className="animate-fade-in-up text-center mt-20 ">
 <div className="inline-flex items-center px-8 py-4 rounded-2xl backdrop-blur-md border border-primary/20 bg-primary/10 ">
 <span className="text-lg font-medium text-gray-700 mr-4 ">Ready to your text data?</span>
 <Button
 className="text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-lg transition-all duration-300 bg-primary"
 onClick={() => navigate('/schedule-consultation', {
 state: {
 source: 'Natural Language Processing',
 button: 'Explore Solutions'
 }
 })}
 >
 Explore Solutions
 <span className="ml-2 ">→</span>
 </Button>
 </div>
 </div>
 </div>

 {/* Elegant section transition */}
 </section>

 {/* Enhanced Features Section */}
 <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-secondary overflow-hidden ">
 {/* Sophisticated background elements */}
 <div className="hidden ">
 </div>

 {/* Geometric pattern overlay */}
 <div className="absolute inset-0 opacity-[0.02]">
 <div className="hidden " style={{
 backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
 }} />
 </div>

 <div className="relative max-w-7xl mx-auto ">
 {/* Premium header section */}
 <div className="text-center mb-20 ">
 {/* Corporate badge */}
 <div className="inline-flex items-center px-6 py-3 rounded-full backdrop-blur-md border border-primary/20 mb-8 bg-primary/10 ">
 <div className="w-2 h-2 rounded-full mr-3 bg-primary " />
 <span className="text-sm font-semibold text-gray-700 tracking-wide uppercase ">Enterprise-Grade Capabilities</span>
 </div>

 <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight ">
 <span className="text-gray-900 ">
 Key Features &{''}
 </span>
 <span className="relative text-gray-900 ">
 Capabilities
 </span>
 </h2>

 <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light ">
 Advanced NLP features engineered for{''}
 <span className="font-medium text-gray-700 ">exceptional performance, reliability, and scalability</span>{''}
 in enterprise environments
 </p>

 {/* Performance metrics */}
 <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500 font-medium ">
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>99.9% Uptime SLA</span>
 </div>
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>Sub-100ms Response</span>
 </div>
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>Multi-Language Support</span>
 </div>
 <div className="flex items-center gap-2 ">
 <div className="w-2 h-2 bg-primary rounded-full " />
 <span>Real-time Processing</span>
 </div>
 </div>
 </div>

 {/* Enhanced features grid */}
 <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 ">
 {features.map((feature, index) => (
 <div
 key={index}
 className="group relative bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl hover:shadow-lg transition-all duration-300 border border-white/60 hover:border-primary/20 hover:scale-[1.05]"
 >
 {/* Premium card background */}

 {/* Floating elements */}

 {/* Content */}
 <div className="relative z-10 text-center ">
 {/* Enhanced icon */}
 <div className="relative mb-8 ">
 <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:shadow-lg transition-all duration-300 bg-primary ">
 <Brain className="w-10 h-10 text-white " />
 </div>
 {/* Glow effect */}
 {/* Accent ring */}
 </div>

 {/* Enhanced typography */}
 <h3 className="text-xl font-bold text-gray-900 mb-6 group-hover:text-primary transition-colors duration-300 ">
 {feature.title}
 </h3>
 <p className="text-gray-600 leading-relaxed font-light group-hover:text-gray-700 transition-colors duration-300 ">
 {feature.description}
 </p>

 {/* Progress indicator */}
 <div className="mt-6 w-full bg-gray-100 rounded-full h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ">
 <div className="h-1 rounded-full transition-all duration-300 group-hover:w-full w-0 bg-primary " />
 </div>
 </div>

 {/* Premium corner accent */}

 {/* Subtle border glow */}
 </div>
 ))}
 </div>

 {/* Corporate trust section */}
 <div className="mt-20 text-center ">
 <div className="inline-flex items-center px-8 py-4 rounded-2xl bg-accent backdrop-blur-md border border-primary/20 ">
 <div className="flex items-center gap-6 ">
 <div className="flex items-center gap-2 ">
 <div className="w-3 h-3 bg-primary rounded-full " />
 <span className="text-sm font-semibold text-gray-700 ">Trusted by Fortune 500</span>
 </div>
 <div className="w-px h-6 bg-gray-300 " />
 <div className="flex items-center gap-2 ">
 <div className="w-3 h-3 bg-primary rounded-full " />
 <span className="text-sm font-semibold text-gray-700 ">Enterprise Security</span>
 </div>
 <div className="w-px h-6 bg-gray-300 " />
 <div className="flex items-center gap-2 ">
 <div className="w-3 h-3 bg-primary rounded-full " />
 <span className="text-sm font-semibold text-gray-700 ">24/7 Expert Support</span>
 </div>
 </div>
 </div>
 </div>
 </div>

 {/* Elegant section transition */}
 </section>

 {/* Benefits Section */}
 <section className="py-20 px-4 sm:px-6 lg:px-8 ">
 <div className="max-w-7xl mx-auto ">
 <div className="text-center mb-16 ">
 <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 ">
 Benefits of ImpTrax NLP Solutions
 </h2>
 <p className="text-lg text-gray-600 max-w-3xl mx-auto ">
 Transform your business operations with the power of natural language understanding
 </p>
 </div>

 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {benefits.map((benefit, index) => (
 <div key={index} className="rounded-xl p-8 border border-primary/20 bg-primary/5 ">
 <h3 className="text-xl font-semibold text-gray-900 mb-4 ">{benefit.title}</h3>
 <p className="text-gray-600 leading-relaxed ">{benefit.description}</p>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* Industries Section */}
 <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white ">
 <div className="max-w-7xl mx-auto ">
 <div className="text-center mb-16 ">
 <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 ">
 Industries We Serve
 </h2>
 <p className="text-lg text-gray-600 max-w-3xl mx-auto ">
 Delivering specialized NLP solutions across diverse industry sectors
 </p>
 </div>

 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
 {industries.map((industry, index) => (
 <div key={index} className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors ">
 <h3 className="text-xl font-semibold text-gray-900 mb-3 ">{industry.name}</h3>
 <p className="text-gray-600 ">{industry.description}</p>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* CTA Section */}
 <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary ">
 <div className="max-w-4xl mx-auto text-center ">
 <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 ">
 Ready to Harness the Power of Natural Language Processing?
 </h2>
 <p className="text-xl text-white/70 mb-8 ">
 Partner with ImpTrax to your text data into actionable insights and intelligent solutions that drive business growth.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center ">
 <Button
 size="lg"
 className="bg-white text-primary hover:bg-gray-100"
 onClick={handleGetStartedTodayClick}
 >
 Tell Us About Your Project
 </Button>
 <Button
 size="lg"
 variant="outline"
 className="border-white text-white hover:bg-white hover:text-primary bg-white/10 backdrop-blur-sm"
 onClick={handleScheduleConsultationClick}
 >
 Schedule Consultation
 </Button>
 </div>
 </div>
 </section>

 {/* FAQ Section */}
 <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 ">
 <div className="max-w-4xl mx-auto ">
 <div className="text-center mb-16 ">
 <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 ">
 Frequently Asked Questions
 </h2>
 <p className="text-lg text-gray-600 max-w-3xl mx-auto ">
 Get answers to common questions about our Natural Language Processing solutions
 </p>
 </div>

 <div className="space-y-4 ">
 {[
 {
 question: "What types of text data can your NLP solutions process?",
 answer: "Our NLP solutions can process various types of text data including emails, documents, social media posts, customer reviews, chat logs, legal documents, medical records, and more. We support multiple languages and can handle both structured and unstructured text data from various sources and formats."
 },
 {
 question: "How accurate are your sentiment analysis and text classification models?",
 answer: "Our NLP models achieve industry-leading accuracy rates of 95%+ for sentiment analysis and 92%+ for text classification tasks. We continuously train and fine-tune our models using domain-specific data to ensure optimal performance for your specific use case and industry requirements."
 },
 {
 question: "Can you integrate NLP capabilities with our existing systems?",
 answer: "Yes, our NLP solutions are designed for seamless integration with existing systems through RESTful APIs, webhooks, and custom connectors. We support integration with popular platforms like Salesforce, Microsoft Office 365, Slack, and can work with your existing databases and workflow management systems."
 },
 {
 question: "What security measures do you have in place for sensitive text data?",
 answer: "We implement enterprise-grade security including end-to-end encryption, secure data transmission, role-based access controls, and compliance with GDPR, HIPAA, and SOC 2 standards. Your data is processed in secure, isolated environments with comprehensive audit trails and data governance protocols."
 },
 {
 question: "How long does it take to implement and see results from NLP solutions?",
 answer: "Implementation timelines vary based on project complexity, but most clients see initial results within 2-4 weeks. Simple integrations can be completed in days, while complex custom solutions may take 6-12 weeks. We provide phased rollouts to ensure you start benefiting from NLP capabilities as quickly as possible."
 }
 ].map((faq, index) => {
 const [isOpen, setIsOpen] = useState(false);

 return (
 <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden ">
 <button
 className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:ring-inset"
 onClick={() => setIsOpen(!isOpen)}
 >
 <span className="text-lg font-semibold text-gray-900 pr-4 ">
 {faq.question}
 </span>
 <div className="flex-shrink-0 ">
 {isOpen ? (
 <Minus className="w-5 h-5 text-primary " />
 ) : (
 <Plus className="w-5 h-5 text-gray-400 " />
 )}
 </div>
 </button>

 {isOpen && (
 <div className="px-6 pb-4 ">
 <div className="border-t border-gray-100 pt-4 ">
 <p className="text-gray-600 leading-relaxed ">
 {faq.answer}
 </p>
 </div>
 </div>
 )}
 </div>
 );
 })}
 </div>

 <div className="text-center mt-12 ">
 <p className="text-gray-600 mb-4 ">
 Have more questions about our NLP solutions?
 </p>
 <Button
 variant="outline"
 className="border-primary text-primary hover:bg-primary/90 hover:text-white"
 onClick={handleScheduleConsultationClick}
 >
 Contact Our Experts
 </Button>
 </div>
 </div>
 </section>

 <Footer />
 </div>
 );
};

export default NaturalLanguageProcessing;