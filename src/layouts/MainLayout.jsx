
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = location.pathname.replace(/\/+$/, "") || "/";
  const isHomePage =
    currentPath === "/" || currentPath === "/ysse-main-portal";

  const handleBack = () => {
    const historyIndex = window.history.state?.idx;

    if (typeof historyIndex === "number" && historyIndex > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="app-shell">
      <Navbar />

      <main className="pt-[76px]">
        {!isHomePage && (
          <div className="page-back-wrap">
            <button
              type="button"
              onClick={handleBack}
              className="page-back-button"
              aria-label="Go back to previous page"
            >
              <ArrowLeft size={17} />
              <span>Back</span>
            </button>
          </div>
        )}

        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
