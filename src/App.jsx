import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProductPage from "./pages/ProductPage";
import ServicePage from "./pages/ServicePage";
import SupportPage from "./pages/SupportPage";
import LoginPage from "./pages/LoginPage";
import OpenAccountPage from "./pages/OpenAccountPage";

export default function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/about"
          element={<AboutPage />}
        />

        <Route
          path="/products"
          element={<ProductPage />}
        />

        <Route
          path="/services"
          element={<ServicePage />}
        />

        <Route
          path="/support"
          element={<SupportPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/open-account"
          element={<OpenAccountPage />}
        />

      </Routes>

    </BrowserRouter>
  );
}