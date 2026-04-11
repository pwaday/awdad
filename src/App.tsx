import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MobileFrame from './components/layout/MobileFrame';
import StatusBar from './components/layout/StatusBar';
import BottomNav from './components/layout/BottomNav';
import ToastContainer from './components/ui/ToastContainer';
import ImpersonationBanner from './components/admin/ImpersonationBanner';
import { useSensorSimulation } from './hooks/useSensorSimulation';
import { useAuthStore } from './store/useAuthStore';

import SignInScreen from './screens/auth/SignInScreen';
import WelcomeScreen from './screens/onboarding/WelcomeScreen';
import ConnectionMethodScreen from './screens/onboarding/ConnectionMethodScreen';
import WiFiSetupScreen from './screens/onboarding/WiFiSetupScreen';
import BluetoothSetupScreen from './screens/onboarding/BluetoothSetupScreen';
import DashboardScreen from './screens/dashboard/DashboardScreen';
import MoistureDetailScreen from './screens/dashboard/MoistureDetailScreen';
import WaterQualityDetailScreen from './screens/dashboard/WaterQualityDetailScreen';
import WateringControlScreen from './screens/control/WateringControlScreen';
import HistoryScreen from './screens/history/HistoryScreen';
import NotificationsScreen from './screens/notifications/NotificationsScreen';
import SettingsScreen from './screens/settings/SettingsScreen';
import PlantProfileScreen from './screens/settings/PlantProfileScreen';
import PotListScreen from './screens/multi-pot/PotListScreen';
import AdminScreen from './screens/admin/AdminScreen';

function AppLayout({ children }: { children: React.ReactNode }) {
  const viewingAs = useAuthStore((s) => s.viewingAs);
  return (
    <div className="h-full flex flex-col relative bg-bg">
      <StatusBar />
      <ImpersonationBanner />
      <div
        className={`flex-1 overflow-y-auto pb-[80px] no-scrollbar ${
          viewingAs ? 'pt-[44px]' : ''
        }`}
      >
        {children}
      </div>
      <BottomNav />
    </div>
  );
}

function RequireAuth({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/signin" replace state={{ from: location.pathname }} />;
  }
  return <>{children}</>;
}

function RequireAdmin({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const viewingAs = useAuthStore((s) => s.viewingAs);
  // Admin routes require the *real* logged-in user to be an admin.
  // Impersonation viewers should not be able to re-enter the admin panel
  // until they exit view-as mode.
  if (!user || user.role !== 'admin' || viewingAs) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  useSensorSimulation();
  const location = useLocation();
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <MobileFrame>
      <ToastContainer />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Redirects */}
          <Route path="/" element={<Navigate to="/signin" replace />} />

          {/* Auth */}
          <Route path="/signin" element={<SignInScreen />} />

          {/* Onboarding — no BottomNav, requires auth */}
          <Route path="/welcome" element={<RequireAuth><WelcomeScreen /></RequireAuth>} />
          <Route path="/setup" element={<RequireAuth><ConnectionMethodScreen /></RequireAuth>} />
          <Route path="/setup/wifi" element={<RequireAuth><WiFiSetupScreen /></RequireAuth>} />
          <Route path="/setup/bluetooth" element={<RequireAuth><BluetoothSetupScreen /></RequireAuth>} />

          {/* Main app routes — with AppLayout (StatusBar + BottomNav), requires auth */}
          <Route path="/dashboard" element={<RequireAuth><AppLayout><DashboardScreen /></AppLayout></RequireAuth>} />
          <Route path="/moisture" element={<RequireAuth><AppLayout><MoistureDetailScreen /></AppLayout></RequireAuth>} />
          <Route path="/water-quality" element={<RequireAuth><AppLayout><WaterQualityDetailScreen /></AppLayout></RequireAuth>} />
          <Route path="/control" element={<RequireAuth><AppLayout><WateringControlScreen /></AppLayout></RequireAuth>} />
          <Route path="/history" element={<RequireAuth><AppLayout><HistoryScreen /></AppLayout></RequireAuth>} />
          <Route path="/notifications" element={<RequireAuth><AppLayout><NotificationsScreen /></AppLayout></RequireAuth>} />
          <Route path="/settings" element={<RequireAuth><AppLayout><SettingsScreen /></AppLayout></RequireAuth>} />
          <Route path="/settings/plant" element={<RequireAuth><AppLayout><PlantProfileScreen /></AppLayout></RequireAuth>} />
          <Route path="/pots" element={<RequireAuth><AppLayout><PotListScreen /></AppLayout></RequireAuth>} />

          {/* Admin only */}
          <Route
            path="/admin"
            element={
              <RequireAuth>
                <RequireAdmin>
                  <AppLayout>
                    <AdminScreen />
                  </AppLayout>
                </RequireAdmin>
              </RequireAuth>
            }
          />
        </Routes>
      </AnimatePresence>
    </MobileFrame>
  );
}
