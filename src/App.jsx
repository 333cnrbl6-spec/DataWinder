import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import ErrorBoundary from '@/components/ErrorBoundary'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Mfa from './pages/Mfa';
import ProtectedRoute from '@/components/ProtectedRoute';
import DataPreparation from './pages/DataPreparation';
import DatabaseCleanse from './pages/DatabaseCleanse';
import OutlierScanAll from './pages/OutlierScanAll';
import VariableSelector from './pages/VariableSelector';
import ModelReadinessCheck from './pages/ModelReadinessCheck';
import ModelPerformance from './pages/ModelPerformance';
import MaxentResultsMap from './pages/MaxentResultsMap';
import MaxentBatchSubmit from './pages/MaxentBatchSubmit';
import MaxentInterpretation from './pages/MaxentInterpretation';
import ThreatAssessment from './pages/ThreatAssessment';
import ClimateScenarioComparison from './pages/ClimateScenarioComparison';
import Community from './pages/Community';
import FAQBot from './pages/FAQBot';
import LiteratureLibrary from './pages/LiteratureLibrary';
import MendeleyConnect from './pages/MendeleyConnect';
import ProjectDashboard from './pages/ProjectDashboard';
import SmartImport from './pages/SmartImport';
import BulkSpeciesUpload from './pages/BulkSpeciesUpload';
import ImportHistory from './pages/ImportHistory';
import DataQualityAudit from './pages/DataQualityAudit';
import About from './pages/About';
import BenchmarkTester from './pages/BenchmarkTester';
import BangorFounderSignup from './pages/BangorFounderSignup';
import BangorMicrosoftLogin from './pages/BangorMicrosoftLogin';
import SpeciesFieldReview from './pages/SpeciesFieldReview';
import CallithrixBenchmark from './pages/CallithrixBenchmark';
import UserManagement from './pages/UserManagement';
import ForKids from './pages/ForKids';
import AcademicPaperLab from './pages/AcademicPaperLab';
import DataWinderReport from './pages/DataWinderReport';
import GenusComparison from './pages/GenusComparison';
import SecureView from './pages/SecureView';
import IUCNDataValidation from './pages/IUCNDataValidation';
import DataValidation from './pages/DataValidation';
import SpeciesReportGenerator from './pages/SpeciesReportGenerator';
import SDMPipeline from './pages/SDMPipeline';
import BoardInvitations from './pages/BoardInvitations';
import HealthDashboard from './pages/HealthDashboard';
import SpeciesAIEnhancement from './pages/SpeciesAIEnhancement';
import SpeciesMapViewer from './pages/SpeciesMapViewer';
import ValidationMonitor from './pages/ValidationMonitor';
import BiodiversityReporting from './pages/BiodiversityReporting';
import GeographicOutlierCorrection from './pages/GeographicOutlierCorrection';
import DataIngestion from './pages/DataIngestion';
import VersionHistory from './pages/VersionHistory';
import SDMAnnotationViewer from './pages/SDMAnnotationViewer';
import ExportDashboard from './pages/ExportDashboard';
import ProjectWorkspace from './pages/ProjectWorkspace';
import SharedWorkspace from './pages/SharedWorkspace';
import NotificationDashboard from './pages/NotificationDashboard';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import GISLayerManager from './pages/GISLayerManager';
import SDMComparisonViewer from './pages/SDMComparisonViewer';
import DataQualityWizard from './pages/DataQualityWizard';
import PricingPage from './pages/PricingPage';
import ProductOverview from './pages/ProductOverview';
import SDMReportingDashboard from './pages/SDMReportingDashboard';
import MapAnnotationEditor from './pages/MapAnnotationEditor';
import BoardPricingVote from './pages/BoardPricingVote';
import BiodiversityDashboard from './pages/BiodiversityDashboard';
import SpeciesIdentificationLab from './pages/SpeciesIdentificationLab';
import ConservationProjectTracker from './pages/ConservationProjectTracker';
import SpeciesExplorerHub from './pages/SpeciesExplorerHub';
import ResearcherDashboard from './pages/ResearcherDashboard';
import FieldPhotoProcessor from './pages/FieldPhotoProcessor';
import BiodiversityDataComparison from './pages/BiodiversityDataComparison';
import SurveyDetail from './pages/SurveyDetail';
import SDMWorkspace from './pages/SDMWorkspace';
import SDMMapEditor from './pages/SDMMapEditor';
import ClimateImpactViewer from './pages/ClimateImpactViewer';
import GlobalSpeciesExplorer from './pages/GlobalSpeciesExplorer';
import Landing from './pages/Landing';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Checkout from './pages/Checkout';
import CheckoutSuccess from './pages/CheckoutSuccess';
import AccountSettings from './pages/AccountSettings';
import CommercialDashboard from './pages/CommercialDashboard';
import Home from './pages/Home';
import PostSignupOnboarding from './pages/PostSignupOnboarding';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { SpeciesProvider } from '@/lib/SpeciesContext';
import ErrorBoundaryProduction from '@/components/ErrorBoundaryProduction';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Render the main app with error boundary
  return (
    <ErrorBoundaryProduction>
      <ErrorBoundary>
        <Routes>
      {/* Custom auth pages (public) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/mfa" element={<Mfa />} />

      {/* Every app route requires login */}
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />} />}>
      <Route path="/" element={<Home />} />
      <Route path="/OnboardingFlow" element={<PostSignupOnboarding />} />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/DataPreparation" element={<LayoutWrapper currentPageName="DataPreparation"><DataPreparation /></LayoutWrapper>} />
      <Route path="/DatabaseCleanse" element={<LayoutWrapper currentPageName="DatabaseCleanse"><DatabaseCleanse /></LayoutWrapper>} />
      <Route path="/OutlierScanAll" element={<LayoutWrapper currentPageName="OutlierScanAll"><OutlierScanAll /></LayoutWrapper>} />
      <Route path="/VariableSelector" element={<LayoutWrapper currentPageName="VariableSelector"><VariableSelector /></LayoutWrapper>} />
      <Route path="/ModelReadinessCheck" element={<LayoutWrapper currentPageName="ModelReadinessCheck"><ModelReadinessCheck /></LayoutWrapper>} />
      <Route path="/ModelPerformance" element={<LayoutWrapper currentPageName="ModelPerformance"><ModelPerformance /></LayoutWrapper>} />
      <Route path="/MaxentResultsMap" element={<LayoutWrapper currentPageName="MaxentResultsMap"><MaxentResultsMap /></LayoutWrapper>} />
      <Route path="/MaxentBatchSubmit" element={<LayoutWrapper currentPageName="MaxentBatchSubmit"><MaxentBatchSubmit /></LayoutWrapper>} />
      <Route path="/MaxentInterpretation" element={<LayoutWrapper currentPageName="MaxentInterpretation"><MaxentInterpretation /></LayoutWrapper>} />
      <Route path="/ThreatAssessment" element={<LayoutWrapper currentPageName="ThreatAssessment"><ThreatAssessment /></LayoutWrapper>} />
      <Route path="/ClimateScenarioComparison" element={<LayoutWrapper currentPageName="ClimateScenarioComparison"><ClimateScenarioComparison /></LayoutWrapper>} />
      <Route path="/Community" element={<LayoutWrapper currentPageName="Community"><Community /></LayoutWrapper>} />
      <Route path="/FAQBot" element={<LayoutWrapper currentPageName="FAQBot"><FAQBot /></LayoutWrapper>} />
      <Route path="/LiteratureLibrary" element={<LayoutWrapper currentPageName="LiteratureLibrary"><LiteratureLibrary /></LayoutWrapper>} />
      <Route path="/MendeleyConnect" element={<MendeleyConnect />} />
      <Route path="/ProjectDashboard" element={<LayoutWrapper currentPageName="ProjectDashboard"><ProjectDashboard /></LayoutWrapper>} />
      <Route path="/SmartImport" element={<LayoutWrapper currentPageName="SmartImport"><SmartImport /></LayoutWrapper>} />
      <Route path="/BulkSpeciesUpload" element={<LayoutWrapper currentPageName="BulkSpeciesUpload"><BulkSpeciesUpload /></LayoutWrapper>} />
      <Route path="/ImportHistory" element={<LayoutWrapper currentPageName="ImportHistory"><ImportHistory /></LayoutWrapper>} />
      <Route path="/DataQualityAudit" element={<LayoutWrapper currentPageName="DataQualityAudit"><DataQualityAudit /></LayoutWrapper>} />
      <Route path="/About" element={<LayoutWrapper currentPageName="About"><About /></LayoutWrapper>} />
      <Route path="/BenchmarkTester" element={<LayoutWrapper currentPageName="BenchmarkTester"><BenchmarkTester /></LayoutWrapper>} />
      <Route path="/BangorFounderSignup" element={<BangorFounderSignup />} />
      <Route path="/BangorMicrosoftLogin" element={<BangorMicrosoftLogin />} />
      <Route path="/SpeciesFieldReview" element={<LayoutWrapper currentPageName="SpeciesFieldReview"><SpeciesFieldReview /></LayoutWrapper>} />
      <Route path="/CallithrixBenchmark" element={<LayoutWrapper currentPageName="CallithrixBenchmark"><CallithrixBenchmark /></LayoutWrapper>} />
      <Route path="/UserManagement" element={<LayoutWrapper currentPageName="UserManagement"><UserManagement /></LayoutWrapper>} />
      <Route path="/ForKids" element={<ForKids />} />
      {/* PRIVATE: Developer-only academic paper generation lab — never linked from nav */}
      {/* SECURITY: Academic Paper Lab — admin-only, never linked from public nav */}
      <Route path="/AcademicPaperLab" element={<LayoutWrapper currentPageName="AcademicPaperLab"><AcademicPaperLab /></LayoutWrapper>} />
      {/* One-time secure paper viewer — no nav, no layout */}
      <Route path="/SecureView" element={<SecureView />} />
      {/* DataWinder visual evidence report — admin only */}
      <Route path="/DataWinderReport" element={<LayoutWrapper currentPageName="DataWinderReport"><DataWinderReport /></LayoutWrapper>} />
      {/* Genus comparison dashboard — admin only */}
      <Route path="/GenusComparison" element={<LayoutWrapper currentPageName="GenusComparison"><GenusComparison /></LayoutWrapper>} />
      {/* IUCN data validation dashboard */}
      <Route path="/IUCNDataValidation" element={<LayoutWrapper currentPageName="IUCNDataValidation"><IUCNDataValidation /></LayoutWrapper>} />
      {/* Data Validation dashboard */}
      <Route path="/DataValidation" element={<LayoutWrapper currentPageName="DataValidation"><DataValidation /></LayoutWrapper>} />
      {/* Multi-Species Report Generator */}
      <Route path="/SpeciesReportGenerator" element={<LayoutWrapper currentPageName="SpeciesReportGenerator"><SpeciesReportGenerator /></LayoutWrapper>} />
      {/* Automated SDM Pipeline */}
      <Route path="/SDMPipeline" element={<LayoutWrapper currentPageName="SDMPipeline"><SDMPipeline /></LayoutWrapper>} />
      {/* Board Invitations */}
      <Route path="/BoardInvitations" element={<LayoutWrapper currentPageName="BoardInvitations"><BoardInvitations /></LayoutWrapper>} />
      {/* Health Dashboard */}
      <Route path="/HealthDashboard" element={<LayoutWrapper currentPageName="HealthDashboard"><HealthDashboard /></LayoutWrapper>} />
      {/* Species AI Enhancement */}
      <Route path="/SpeciesAIEnhancement" element={<LayoutWrapper currentPageName="SpeciesAIEnhancement"><SpeciesAIEnhancement /></LayoutWrapper>} />
      {/* Species Map Viewer */}
      <Route path="/SpeciesMapViewer" element={<LayoutWrapper currentPageName="SpeciesMapViewer"><SpeciesMapViewer /></LayoutWrapper>} />
      {/* Validation Monitor */}
      <Route path="/ValidationMonitor" element={<LayoutWrapper currentPageName="ValidationMonitor"><ValidationMonitor /></LayoutWrapper>} />
      {/* Biodiversity Reporting */}
      <Route path="/BiodiversityReporting" element={<LayoutWrapper currentPageName="BiodiversityReporting"><BiodiversityReporting /></LayoutWrapper>} />
      {/* Geographic Outlier Correction */}
      <Route path="/GeographicOutlierCorrection" element={<LayoutWrapper currentPageName="GeographicOutlierCorrection"><GeographicOutlierCorrection /></LayoutWrapper>} />
      <Route path="/DataIngestion" element={<LayoutWrapper currentPageName="DataIngestion"><DataIngestion /></LayoutWrapper>} />
      <Route path="/VersionHistory" element={<LayoutWrapper currentPageName="VersionHistory"><VersionHistory /></LayoutWrapper>} />
      <Route path="/SDMAnnotationViewer" element={<LayoutWrapper currentPageName="SDMAnnotationViewer"><SDMAnnotationViewer /></LayoutWrapper>} />
      <Route path="/ExportDashboard" element={<LayoutWrapper currentPageName="ExportDashboard"><ExportDashboard /></LayoutWrapper>} />
      <Route path="/ProjectWorkspace/:projectId" element={<LayoutWrapper currentPageName="ProjectWorkspace"><ProjectWorkspace /></LayoutWrapper>} />
      <Route path="/SharedWorkspace/:projectId" element={<LayoutWrapper currentPageName="SharedWorkspace"><SharedWorkspace /></LayoutWrapper>} />
      <Route path="/NotificationDashboard" element={<LayoutWrapper currentPageName="NotificationDashboard"><NotificationDashboard /></LayoutWrapper>} />
      <Route path="/AnalyticsDashboard" element={<LayoutWrapper currentPageName="AnalyticsDashboard"><AnalyticsDashboard /></LayoutWrapper>} />
      <Route path="/GISLayerManager/:projectId" element={<LayoutWrapper currentPageName="GISLayerManager"><GISLayerManager /></LayoutWrapper>} />
      <Route path="/SDMComparisonViewer/:projectId" element={<LayoutWrapper currentPageName="SDMComparisonViewer"><SDMComparisonViewer /></LayoutWrapper>} />
      <Route path="/SDMComparisonViewer/:projectId/:speciesId" element={<LayoutWrapper currentPageName="SDMComparisonViewer"><SDMComparisonViewer /></LayoutWrapper>} />
      <Route path="/DataQualityWizard/:projectId" element={<LayoutWrapper currentPageName="DataQualityWizard"><DataQualityWizard /></LayoutWrapper>} />
      <Route path="/Pricing" element={<LayoutWrapper currentPageName="Pricing"><PricingPage /></LayoutWrapper>} />
      <Route path="/ProductOverview" element={<ProductOverview />} />
      <Route path="/SDMReportingDashboard" element={<LayoutWrapper currentPageName="SDMReportingDashboard"><SDMReportingDashboard /></LayoutWrapper>} />
      <Route path="/MapAnnotationEditor/:sdmRunId" element={<LayoutWrapper currentPageName="MapAnnotationEditor"><MapAnnotationEditor /></LayoutWrapper>} />
      <Route path="/BoardPricingVote" element={<LayoutWrapper currentPageName="BoardPricingVote"><BoardPricingVote /></LayoutWrapper>} />
      <Route path="/BiodiversityDashboard" element={<LayoutWrapper currentPageName="BiodiversityDashboard"><BiodiversityDashboard /></LayoutWrapper>} />
      <Route path="/SpeciesIdentificationLab" element={<LayoutWrapper currentPageName="SpeciesIdentificationLab"><SpeciesIdentificationLab /></LayoutWrapper>} />
      <Route path="/ConservationProjectTracker" element={<LayoutWrapper currentPageName="ConservationProjectTracker"><ConservationProjectTracker /></LayoutWrapper>} />
      <Route path="/SpeciesExplorerHub" element={<LayoutWrapper currentPageName="SpeciesExplorerHub"><SpeciesExplorerHub /></LayoutWrapper>} />
      <Route path="/ResearcherDashboard" element={<LayoutWrapper currentPageName="ResearcherDashboard"><ResearcherDashboard /></LayoutWrapper>} />
      <Route path="/FieldPhotoProcessor" element={<LayoutWrapper currentPageName="FieldPhotoProcessor"><FieldPhotoProcessor /></LayoutWrapper>} />
      <Route path="/BiodiversityDataComparison" element={<LayoutWrapper currentPageName="BiodiversityDataComparison"><BiodiversityDataComparison /></LayoutWrapper>} />
      <Route path="/SurveyDetail/:surveyId" element={<LayoutWrapper currentPageName="SurveyDetail"><SurveyDetail /></LayoutWrapper>} />
      <Route path="/SDMWorkspace/:projectId" element={<LayoutWrapper currentPageName="SDMWorkspace"><SDMWorkspace /></LayoutWrapper>} />
      <Route path="/SDMMapEditor/:sdmRunId" element={<LayoutWrapper currentPageName="SDMMapEditor"><SDMMapEditor /></LayoutWrapper>} />
      <Route path="/ClimateImpactViewer" element={<LayoutWrapper currentPageName="ClimateImpactViewer"><ClimateImpactViewer /></LayoutWrapper>} />
      <Route path="/GlobalSpeciesExplorer" element={<LayoutWrapper currentPageName="GlobalSpeciesExplorer"><GlobalSpeciesExplorer /></LayoutWrapper>} />
      <Route path="/Landing" element={<Landing />} />
      <Route path="/TermsOfService" element={<TermsOfService />} />
      <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
      <Route path="/Checkout" element={<LayoutWrapper currentPageName="Checkout"><Checkout /></LayoutWrapper>} />
      <Route path="/checkout-success" element={<CheckoutSuccess />} />
      <Route path="/account-settings" element={<LayoutWrapper currentPageName="AccountSettings"><AccountSettings /></LayoutWrapper>} />
      <Route path="/CommercialDashboard" element={<LayoutWrapper currentPageName="CommercialDashboard"><CommercialDashboard /></LayoutWrapper>} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
      </ErrorBoundary>
    </ErrorBoundaryProduction>
  );
};


function App() {

  return (
    <AuthProvider>
      <SpeciesProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
      </SpeciesProvider>
    </AuthProvider>
  )
}

export default App