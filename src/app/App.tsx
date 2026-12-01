import { Navigate, Route, Routes } from 'react-router-dom';
import { RunsPage } from '../pages/RunsPage/RunsPage';
import { RunDetailsPage } from '../pages/RunDetailsPage/RunDetailsPage';
import { useTheme } from '../hooks/useTheme';

function App() {
  const theme = useTheme();
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Navigate to="/runs" replace />} />
        <Route path="/runs" element={<RunsPage {...theme} />} />
        <Route path="/runs/:id" element={<RunDetailsPage />} />
      </Routes>
    </div>
  );
}

export default App;
