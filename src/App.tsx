import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Index from "./pages/Index";
import AIDevelopmentServices from "./pages/AIDevelopmentServices";
import AIConsulting from "./pages/AIConsulting";
import PredictiveAnalytics from "./pages/PredictiveAnalytics";
import WhyToPredictiveAnalytics from "./pages/WhyToPredictiveAnalytics";
import RealEstateSoftware from "./pages/RealEstateSoftware";
import NaturalLanguageProcessing from "./pages/NaturalLanguageProcessing";
import HIPAACompliant from "./pages/HIPAACompliant";
import MachineLearningDevelopment from "./pages/MachineLearningDevelopment";
import ProcessAutomation from "./pages/ProcessAutomation";
import WhatIsProcessAutomation from "./pages/WhatIsProcessAutomation";
import RoboticProcessAutomation from "./pages/RoboticProcessAutomation";
import WorkflowOptimization from "./pages/WorkflowOptimization";
import FinancialWorkflowProcess from "./pages/FinancialWorkflowProcess";
import BusinessIntelligence from "./pages/BusinessIntelligence";
import DataAnalytics from "./pages/DataAnalytics";
import DataMigration from "./pages/DataMigration";
import DataWarehouseServices from "./pages/DataWarehouseServices";
import RealTimeAnalytics from "./pages/RealTimeAnalytics";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CookiePolicy from "./pages/CookiePolicy";
import AIConsultingServices from "./pages/AIConsultingServices";
import CaseStudies from "./pages/CaseStudies";
import IndustryTrends from "./pages/IndustryTrends";
import KnowledgeBase from "./pages/KnowledgeBase";
import ScheduleConsultation from "./pages/ScheduleConsultation";
import BankingSolutions from "./pages/BankingSolutions";
import InvestmentManagement from "./pages/InvestmentManagement";
import RiskAssessment from "./pages/RiskAssessment";
import ComplianceManagement from "./pages/ComplianceManagement";
import RevenueCycleManagement from "./pages/RevenueCycleManagement";
import HealthcareAutomation from "./pages/HealthcareAutomation";
import AIDrivenTransformation from "./pages/AIDrivenTransformation";
import RealEstateMarketAnalysis from "./pages/RealEstateMarketAnalysis";
import RealEstateInvestmentAnalysis from "./pages/RealEstateInvestmentAnalysis";
import RealEstatePropertyAnalysisWithAI from "./pages/RealEstatePropertyAnalysisWithAI";
import SoftwareDevelopmentServices from "./pages/SoftwareDevelopmentServices";
import AIPromptLibrary from "./pages/AIPromptLibrary";
import Clients from "./pages/Clients";
import Leadership from "./pages/Leadership";
import OurHistory from "./pages/OurHistory";
import Team from "./pages/Team";
import BrandKit from "./pages/BrandKit";
import Admin from "./pages/Admin";
import Dashboard from "./pages/Dashboard";
import Insight from "./pages/Insight";
import ArticleTemplate from "./pages/articles/ArticleTemplate";
import ImpTraxHealth from "./pages/ImpTraxHealth";
import ImpTraxTechnology from "./pages/ImpTraxTechnology";
import Plan from "./pages/Plan";
import IntelligenceHub from "./pages/IntelligenceHub";
import VoiceTypingPage from "./pages/voice-typing/VoiceTypingPage";
import XytFramework from "./pages/xyt/XytFramework";
import XytResearchThesis from "./pages/xyt/XytResearchThesis";
import XytTechnicalArchitecture from "./pages/xyt/XytTechnicalArchitecture";
import UrduDictatorPage from "./pages/urdu-dictator/UrduDictatorPage";
import SqlToolbeltPage from "./pages/sql-toolbelt/SqlToolbeltPage";
import TinyAsrDotnetPage from "./pages/tinyasr-dotnet/TinyAsrDotnetPage";
import RouteSEO from "./components/RouteSEO";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const VoiceTypingPackRoute = () => {
  const { packSlug } = useParams<{ packSlug: string }>();
  return <VoiceTypingPage slug={packSlug ?? ""} />;
};

const XytHtmlRedirect = ({ to }: { to: string }) => {
  const { hash } = useLocation();
  return <Navigate to={`${to}${hash}`} replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
        <RouteSEO />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/ai-development-services" element={<AIDevelopmentServices />} />
          <Route path="/ai-consulting" element={<AIConsulting />} />
          <Route path="/predictive-analytics" element={<PredictiveAnalytics />} />
          <Route path="/why-to-use-predictive-analytics" element={<WhyToPredictiveAnalytics />} />
          <Route path="/real-estate-software" element={<RealEstateSoftware />} />
          <Route path="/natural-language-processing" element={<NaturalLanguageProcessing />} />
          <Route path="/hipaa-compliant" element={<HIPAACompliant />} />
          <Route path="/machine-learning-development" element={<MachineLearningDevelopment />} />
          <Route path="/process-automation" element={<ProcessAutomation />} />
          <Route path="/what-is-process-automation" element={<WhatIsProcessAutomation />} />
          <Route path="/robotic-process-automation" element={<RoboticProcessAutomation />} />
          <Route path="/workflow-optimization" element={<WorkflowOptimization />} />
          <Route path="/financial-workflow-process" element={<FinancialWorkflowProcess />} />
          <Route path="/business-intelligence" element={<BusinessIntelligence />} />
          <Route path="/data-analytics" element={<DataAnalytics />} />
          <Route path="/data-migration" element={<DataMigration />} />
          <Route path="/data-warehouse-services" element={<DataWarehouseServices />} />
          <Route path="/real-time-analytics" element={<RealTimeAnalytics />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/ai-consulting-services" element={<AIConsultingServices />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/industry-trends" element={<IndustryTrends />} />
          <Route path="/knowledge-base" element={<KnowledgeBase />} />
          <Route path="/schedule-consultation" element={<ScheduleConsultation />} />
          <Route path="/contact" element={<Navigate to="/schedule-consultation" replace />} />
          <Route path="/banking-solutions" element={<BankingSolutions />} />
          <Route path="/investment-management" element={<InvestmentManagement />} />
          <Route path="/risk-assessment" element={<RiskAssessment />} />
          <Route path="/compliance-management" element={<ComplianceManagement />} />
          <Route path="/revenue-cycle-management" element={<RevenueCycleManagement />} />
          <Route path="/healthcare-automation" element={<HealthcareAutomation />} />
          <Route path="/ai-driven-transformation" element={<AIDrivenTransformation />} />
          <Route path="/real-estate-market-analysis" element={<RealEstateMarketAnalysis />} />
          <Route path="/real-estate-investment-analysis" element={<RealEstateInvestmentAnalysis />} />
          <Route path="/real-estate-property-analysis-with-ai" element={<RealEstatePropertyAnalysisWithAI />} />
          <Route path="/real-estate-Property-Analysis-With-AI" element={<Navigate to="/real-estate-property-analysis-with-ai" replace />} />
          <Route path="/software-development-services" element={<SoftwareDevelopmentServices />} />
          <Route path="/ai-plus/ai-prompts-library" element={<AIPromptLibrary />} />
          <Route path="/ai-pluse/ai-prompts-library" element={<Navigate to="/ai-plus/ai-prompts-library" replace />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/our-history" element={<OurHistory />} />
          <Route path="/team" element={<Team />} />
          <Route path="/brandkit" element={<BrandKit />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/insight" element={<Insight />} />
          <Route path="/voice-typing" element={<VoiceTypingPage slug="" />} />
          <Route path="/voice-typing/languages" element={<VoiceTypingPage slug="languages" />} />
          <Route path="/voice-typing/how-to" element={<VoiceTypingPage slug="how-to" />} />
          <Route path="/voice-typing/compare" element={<VoiceTypingPage slug="compare" />} />
          <Route path="/voice-typing/languages/:packSlug" element={<VoiceTypingPackRoute />} />
          <Route path="/intelligence-hub" element={<IntelligenceHub />} />
          <Route path="/intelligence-hub/xyt-framework" element={<XytFramework />} />
          <Route path="/intelligence-hub/xyt-research-thesis" element={<XytResearchThesis />} />
          <Route path="/intelligence-hub/xyt-technical-architecture" element={<XytTechnicalArchitecture />} />
          <Route path="/intelligence-hub/xyt-framework.html" element={<XytHtmlRedirect to="/intelligence-hub/xyt-framework" />} />
          <Route path="/intelligence-hub/xyt-research-thesis.html" element={<XytHtmlRedirect to="/intelligence-hub/xyt-research-thesis" />} />
          <Route path="/intelligence-hub/xyt-technical-architecture.html" element={<XytHtmlRedirect to="/intelligence-hub/xyt-technical-architecture" />} />
          <Route path="/intelligence-hub/:slug" element={<IntelligenceHub />} />
          <Route path="/insight/articles/:slug" element={<ArticleTemplate />} />
          <Route path="/imptrax-health" element={<ImpTraxHealth />} />
          <Route path="/imptrax-technology" element={<ImpTraxTechnology />} />
          <Route path="/plan" element={<Plan />} />

          <Route path="/urdu-dictator" element={<UrduDictatorPage slug="" />} />
          <Route path="/urdu-dictator/urdu-voice-typing-windows" element={<UrduDictatorPage slug="urdu-voice-typing-windows" />} />
          <Route path="/urdu-dictator/urdu-speech-to-text-offline" element={<UrduDictatorPage slug="urdu-speech-to-text-offline" />} />
          <Route path="/urdu-dictator/urdu-english-mixed-dictation" element={<UrduDictatorPage slug="urdu-english-mixed-dictation" />} />
          <Route path="/urdu-dictator/best-urdu-voice-typing-apps-pc" element={<UrduDictatorPage slug="best-urdu-voice-typing-apps-pc" />} />
          <Route path="/urdu-dictator/faq" element={<UrduDictatorPage slug="faq" />} />
          <Route path="/urdu-dictator/urdu-voice-typing-for-diaspora-and-students" element={<UrduDictatorPage slug="urdu-voice-typing-for-diaspora-and-students" />} />

          <Route path="/sql-toolbelt" element={<SqlToolbeltPage slug="" />} />
          <Route path="/sql-toolbelt/sql-script-deployment-windows" element={<SqlToolbeltPage slug="sql-script-deployment-windows" />} />
          <Route path="/sql-toolbelt/generate-sql-scripts" element={<SqlToolbeltPage slug="generate-sql-scripts" />} />
          <Route path="/sql-toolbelt/dacpac-bacpac-export" element={<SqlToolbeltPage slug="dacpac-bacpac-export" />} />
          <Route path="/sql-toolbelt/faq" element={<SqlToolbeltPage slug="faq" />} />
          <Route path="/tinyasr-dotnet" element={<TinyAsrDotnetPage slug="" />} />
          <Route path="/tinyasr-dotnet/install" element={<TinyAsrDotnetPage slug="install" />} />
          <Route path="/tinyasr-dotnet/quickstart" element={<TinyAsrDotnetPage slug="quickstart" />} />
          <Route path="/tinyasr-dotnet/vs-telegram-tinyasr-net" element={<TinyAsrDotnetPage slug="vs-telegram-tinyasr-net" />} />
          <Route path="/tinyasr-dotnet/faq" element={<TinyAsrDotnetPage slug="faq" />} />
          <Route path="/tinyasr-dotnet/architecture" element={<TinyAsrDotnetPage slug="architecture" />} />
          <Route path="/tinyasr-dotnet/languages" element={<TinyAsrDotnetPage slug="languages" />} />
          <Route path="/tinyasr-dotnet/languages/english" element={<TinyAsrDotnetPage slug="languages/english" />} />
          <Route path="/tinyasr-dotnet/languages/british-english" element={<TinyAsrDotnetPage slug="languages/british-english" />} />
          <Route path="/tinyasr-dotnet/languages/french" element={<TinyAsrDotnetPage slug="languages/french" />} />
          <Route path="/tinyasr-dotnet/languages/arabic" element={<TinyAsrDotnetPage slug="languages/arabic" />} />
          <Route path="/tinyasr-dotnet/languages/russian" element={<TinyAsrDotnetPage slug="languages/russian" />} />
          <Route path="/tinyasr-dotnet/languages/spanish" element={<TinyAsrDotnetPage slug="languages/spanish" />} />
          <Route path="/tinyasr-dotnet/languages/german" element={<TinyAsrDotnetPage slug="languages/german" />} />
          <Route path="/tinyasr-dotnet/languages/italian" element={<TinyAsrDotnetPage slug="languages/italian" />} />
          <Route path="/tinyasr-dotnet/languages/portuguese" element={<TinyAsrDotnetPage slug="languages/portuguese" />} />
          <Route path="/tinyasr-dotnet/languages/chinese" element={<TinyAsrDotnetPage slug="languages/chinese" />} />
          <Route path="/tinyasr-dotnet/languages/hindi" element={<TinyAsrDotnetPage slug="languages/hindi" />} />
          <Route path="/tinyasr-dotnet/languages/urdu-and-regional-languages" element={<TinyAsrDotnetPage slug="languages/urdu-and-regional-languages" />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
