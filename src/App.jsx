import { Routes, Route } from "react-router-dom";
import PanelPage from "./pages/PanelPage.jsx";
import DemoPage from "./pages/DemoPage.jsx";
import { MissingPage, RouteReset } from "./components/showcase/Shared.jsx";

export default function App() {
  return (
    <>
      <RouteReset />
      <Routes>
        <Route path="/" element={<PanelPage />} />
        <Route path="/demo/:templateId/*" element={<DemoPage />} />
        <Route
          path="*"
          element={
            <div className="site">
              <MissingPage base="/" />
            </div>
          }
        />
      </Routes>
    </>
  );
}
