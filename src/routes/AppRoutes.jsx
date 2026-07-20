import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layout
import MainLayout from "../layouts/MainLayout";

// Common
import ScrollToTop from "../Component/common/ScrollToTop";

// Pages
import Home from "../pages/Home";
import About from "../pages/About";
import Research from "../pages/Research";
import ResearchDetails from "../pages/ResearchDetails";
import Blogs from "../pages/Blogs";
import BlogDetails from "../pages/BlogDetails";
import Contact from "../pages/Contact";
import FAQ from "../pages/FAQ";
import Privacy from "../pages/Privacy";
import Terms from "../pages/Terms";
import Disclaimer from "../pages/Disclaimer";
import NotFound from "../pages/NotFound";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />

          <Route path="about" element={<About />} />

          <Route path="research" element={<Research />} />
          <Route path="research/:id" element={<ResearchDetails />} />

          <Route path="blogs" element={<Blogs />} />
          <Route path="blogs/:id" element={<BlogDetails />} />

          <Route path="faq" element={<FAQ />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="disclaimer" element={<Disclaimer />} />

          <Route path="contact" element={<Contact />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;