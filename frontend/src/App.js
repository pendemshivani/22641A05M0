import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import RedirectRouter from "./pages/RedirectRouter";
import Stats from "./pages/Stats";
import UrlShortener from "./pages/UrlShortener";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shorten" element={<UrlShortener />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="/:code" element={<RedirectRouter />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
