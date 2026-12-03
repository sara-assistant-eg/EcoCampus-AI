import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import PrototypeBanner from "./components/ui/PrototypeBanner";
import ScrollToTop from "./components/ui/ScrollToTop";
import HomePage from "./pages/HomePage";
import DashboardLayout from "./pages/DashboardLayout";
import DashboardOverview from "./pages/dashboard/DashboardOverview";
import MapPage from "./pages/dashboard/MapPage";
import HotspotsPage from "./pages/dashboard/HotspotsPage";
import AnalyticsPage from "./pages/dashboard/AnalyticsPage";
import ClaimsPage from "./pages/dashboard/ClaimsPage";
import SubscriptionsPage from "./pages/dashboard/SubscriptionsPage";
import SettingsPage from "./pages/dashboard/SettingsPage";
import MarketplacePage from "./pages/MarketplacePage";
import YoloPage from "./pages/YoloPage";
import SatellitePage from "./pages/SatellitePage";
import ChatWidget from "./chat/ChatWidget";
import LoginPage from "./pages/LoginPage";
import { AuthProvider } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <PrototypeBanner />
        <Routes>
          {/* Public landing page */}
          <Route path="/" element={<HomePage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/yolo" element={<YoloPage />} />
          <Route path="/satellite" element={<SatellitePage />} />

          {/* Authenticated dashboard */}
          <Route path="/dashboard" element={<RequireAuth><DashboardLayout /></RequireAuth>}>
            <Route index element={<DashboardOverview />} />
            <Route path="map" element={<MapPage />} />
            <Route path="hotspots" element={<HotspotsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="claims" element={<ClaimsPage />} />
            <Route path="subscriptions" element={<SubscriptionsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <ChatWidget />
      </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
