import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MobileFrame from './components/layout/MobileFrame';
import StatusBar from './components/layout/StatusBar';
import BottomNav from './components/layout/BottomNav';
import { useSensorSimulation } from './hooks/useSensorSimulation';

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

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full flex flex-col relative bg-bg">
      <StatusBar />
      <div className="flex-1 overflow-y-auto pb-[80px] no-scrollbar">
        {children}
      </div>
      <BottomNav />
    </div>
  );
}

export default function App() {
  useSensorSimulation();
  const location = useLocation();

  return (
    <MobileFrame>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Redirects */}
          <Route path="/" element={<Navigate to="/welcome" replace />} />

          {/* Onboarding — no BottomNav */}
          <Route path="/welcome" element={<WelcomeScreen />} />
          <Route path="/setup" element={<ConnectionMethodScreen />} />
          <Route path="/setup/wifi" element={<WiFiSetupScreen />} />
          <Route path="/setup/bluetooth" element={<BluetoothSetupScreen />} />

          {/* Main app routes — with AppLayout (StatusBar + BottomNav) */}
          <Route path="/dashboard" element={<AppLayout><DashboardScreen /></AppLayout>} />
          <Route path="/moisture" element={<AppLayout><MoistureDetailScreen /></AppLayout>} />
          <Route path="/water-quality" element={<AppLayout><WaterQualityDetailScreen /></AppLayout>} />
          <Route path="/control" element={<AppLayout><WateringControlScreen /></AppLayout>} />
          <Route path="/history" element={<AppLayout><HistoryScreen /></AppLayout>} />
          <Route path="/notifications" element={<AppLayout><NotificationsScreen /></AppLayout>} />
          <Route path="/settings" element={<AppLayout><SettingsScreen /></AppLayout>} />
          <Route path="/settings/plant" element={<AppLayout><PlantProfileScreen /></AppLayout>} />
          <Route path="/pots" element={<AppLayout><PotListScreen /></AppLayout>} />
        </Routes>
      </AnimatePresence>
    </MobileFrame>
  );
}
