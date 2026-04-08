import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import AOS from "aos";
import {
  Copyright,
  Footer,
  Navbar,
  Spinner,
  Topbar,
} from "../components/Sections";

function MainLayout() {
  const [loading, setLoading] = useState(true);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
    const t = setTimeout(() => setLoading(false), 350);
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <Spinner loading={loading} />
      <Topbar />
      <Navbar />
      <Outlet />
      <Footer />
      <Copyright />
      {showTop && (
        <button
          type="button"
          className="btn btn-primary rounded-circle border-3 back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <i className="fa fa-arrow-up" />
        </button>
      )}
    </>
  );
}

export default MainLayout;
