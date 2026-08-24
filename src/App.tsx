import { Route, Routes } from 'react-router';
import AppLayout from '@/components/layout/AppLayout';
import DashboardPage from '@/pages/DashboardPage';
import ActivitiesPage from '@/pages/ActivitiesPage';
import StatisticsPage from '@/pages/StatisticsPage';

const App = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />}></Route>
        <Route path="/activity" element={<ActivitiesPage />}></Route>
        <Route path="/statistic" element={<StatisticsPage />}></Route>
      </Route>
    </Routes>
  );
};

export default App;
