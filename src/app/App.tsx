import { Navigate, Route, Routes } from 'react-router-dom';

import { RunsPage } from '../pages/RunsPage/RunsPage';
import { RunDetailsPage } from '../pages/RunDetailsPage/RunDetailsPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/runs" replace />} />
      <Route path="/runs" element={<RunsPage />} />
      <Route path="/runs/:id" element={<RunDetailsPage />} />
    </Routes>
  );
}

export default App;