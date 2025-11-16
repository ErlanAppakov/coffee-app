import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";

import { Header } from "./components/header/Header";
import { Content } from "./components/content/content";
import { Footer } from "./components/footer/footer";
import { AccountPage } from "./pages/account/AccountPage";
import { PrivateRoute } from "./components/private-route/privateRoute";
import BannerHero from "../src/images/hero-banner.png";
import { Modal } from "./components/modal/modal";

function App() {
  const { isAuth } = useSelector((state) => state.user);

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${BannerHero})`,
      }}
    >
      <Header />

      <Routes>
        <Route path="/" element={<Content />} />
        <Route
          path="/account"
          element={
            <PrivateRoute isAuth={isAuth}>
              <AccountPage />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Content />} />
      </Routes>

      <Footer />
      <Modal />
    </div>
  );
}

export default App;
