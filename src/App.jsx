import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import CaseDetails from "./pages/CaseDetails";
import PhotoUpload from "./pages/PhotoUpload";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/case/:id" element={<CaseDetails />} />
          <Route path="/upload/:caseId" element={<PhotoUpload />} />
      </Routes>
    </BrowserRouter>
  );
}