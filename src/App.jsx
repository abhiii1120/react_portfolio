import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { TransitionProvider } from "./context/TransitionContext";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactsPage from "./pages/ContactsPage";
import ProjectsPage from "./pages/ProjectsPage";

function App() {
  return (
    <BrowserRouter>
      <TransitionProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route
            path="/contacts.html"
            element={<Navigate to="/contacts" replace />}
          />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:name" element={<ProjectsPage />} />
          <Route path="/projects.html" element={<ProjectsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </TransitionProvider>
    </BrowserRouter>
  );
}

export default App;
