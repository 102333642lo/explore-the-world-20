import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import CountriesPage from "./pages/CountriesPage/CountriesPage";
import AboutPage from "./pages/AboutPage/AboutPage";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Header />

        <div className="app-layout__content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/countries" element={<CountriesPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
