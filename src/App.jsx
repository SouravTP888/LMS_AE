import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { LmsProvider } from "./context/LmsContext";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Dashboard } from "./pages/Dashboard";
import { Students } from "./pages/Students";
import { Tracks } from "./pages/Tracks";
import { Automation } from "./pages/Automation";
import { About } from "./pages/About";

function App() {
  return (
    <LmsProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/tracks" element={<Tracks />} />
            <Route path="/automation" element={<Automation />} />
            <Route path="/about" element={<About />} />
            {/* Fallback redirect */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </Router>
    </LmsProvider>
  );
}

export default App;
