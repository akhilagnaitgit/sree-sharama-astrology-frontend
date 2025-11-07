import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomasPage from "./pages/HomasPage";
import HomaDetail from "./pages/HomaDetail";
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetail from './pages/ServiceDetail';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import MuhurtasPage from './pages/MuhurtasPage';
import React, { useEffect } from "react";
import YantrasPage from "./pages/YantrasPage";

import AstrologyPage from "./pages/AstrologyPage";
import AstrologyDetail from "./pages/AstrologyDetail";
import VastuPage from "./pages/VastuPage";
import VastuDetail from "./pages/VastuDetail";
import MarriageMatchingPage from "./pages/MarriageMatchingPage";
import MarriageMatchingDetail from "./pages/MarriageMatchingDetail";



import AOS from "aos";
import "aos/dist/aos.css";

import MuhurtaDetail from "./pages/MuhurtaDetail";


function App() {
  useEffect(() => { AOS.init({ duration: 800, once: true }); }, []);
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/homas" element={<HomasPage />} />
          <Route path="/muhurtas" element={<MuhurtasPage />} />
          <Route path="/yantras" element={<YantrasPage />} />

          <Route path="/muhurta/:slug" element={<MuhurtaDetail />} />
          <Route path="/homa/:slug" element={<HomaDetail />} />

          <Route path="/astrology" element={<AstrologyPage />} />
          <Route path="/astrology/:slug" element={<AstrologyDetail />} />

          <Route path="/vastu" element={<VastuPage />} />
          <Route path="/vastu/:slug" element={<VastuDetail />} />

          <Route path="/marriage-matching" element={<MarriageMatchingPage />} />
          <Route path="/marriage-matching/:slug" element={<MarriageMatchingDetail />} />

        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;






// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import AOS from "aos";
// import "aos/dist/aos.css";

// // 🧱 Components
// import Header from "./components/Header";
// import Footer from "./components/Footer";

// // 🏠 Pages
// import Home from "./pages/HomePage";
// import MuhurtasPage from "./pages/MuhurtasPage";
// import MuhurtaDetail from "./pages/MuhurtaDetail";
// import HomasPage from "./pages/HomasPage";
// import HomaDetail from "./pages/HomaDetail";
// import AstrologyPage from "./pages/AstrologyPage";
// import AstrologyDetail from "./pages/AstrologyDetail";
// import VastuPage from "./pages/VastuPage";
// import VastuDetail from "./pages/VastuDetail";
// import MarriageMatchingPage from "./pages/MarriageMatchingPage";
// import MarriageMatchingDetail from "./pages/MarriageMatchingDetail";

// function App() {
//   useEffect(() => {
//     AOS.init({ duration: 800, once: true });
//   }, []);

//   return (
//       <>
//       <Header />
//       <div style={{ marginTop: "80px" }}>
//         <Routes>
//           {/* 🏠 Home */}
//           <Route path="/" element={<Home />} />

//           {/* 🔯 Muhurtas */}
//           <Route path="/muhurtas" element={<MuhurtasPage />} />
//           <Route path="/muhurta/:slug" element={<MuhurtaDetail />} />

//           {/* 🔥 Homas */}
//           <Route path="/homas" element={<HomasPage />} />
//           <Route path="/homa/:slug" element={<HomaDetail />} />

//           {/* 🌌 Astrology */}
//           <Route path="/astrology" element={<AstrologyPage />} />
//           <Route path="/astrology/:slug" element={<AstrologyDetail />} />

//           {/* 🏡 Vastu */}
//           <Route path="/vastu" element={<VastuPage />} />
//           <Route path="/vastu/:slug" element={<VastuDetail />} />

//           {/* 💞 Marriage Matching */}
//           <Route path="/marriage-matching" element={<MarriageMatchingPage />} />
//           <Route path="/marriage-matching/:slug" element={<MarriageMatchingDetail />} />

//           {/* fallback route */}
//           <Route path="*" element={<h3 className="text-center py-5">Page Not Found</h3>} />
//         </Routes>
//       </div>
//       <Footer />
//     </>
//   );
// }

// export default App;
