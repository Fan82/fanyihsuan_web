import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import About from "./pages/About";
import ProjectDetail from "./pages/ProjectDetail";
import { LanguageProvider } from "./i18n/LanguageContext";
import { useTextReveal } from "./hooks/useTextReveal";

export default function App() {
  useTextReveal();

  return (
    // BrowserRouter works on GitHub Pages without a server-side redirect
    <LanguageProvider>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
