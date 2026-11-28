
import { useEffect } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Navbar from "@/components/Navbar";
import ToothIntro from "@/components/ToothIntro";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Certificates from "@/components/Certificates";
import Doctors from "@/components/Doctors";
import Technology from "@/components/Technology";
import Services from "@/components/Services";
import Results from "@/components/Results";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

import TreatmentPage from "@/components/TreatmentPage";
import TreatmentCatalog from "@/components/TreatmentCatalog";

function ScrollToRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname !== "/" || !hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(
        decodeURIComponent(hash.slice(1))
      );

      if (!target) return;

      const headerHeight =
        document
          .getElementById("clinic-navbar")
          ?.getBoundingClientRect().height ?? 86;

      const top =
        window.scrollY +
        target.getBoundingClientRect().top -
        headerHeight -
        12;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: "auto",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  const { hash } = useLocation();

  return (
    <>
      {!hash && <ToothIntro />}

      <Hero />
      <WhyChooseUs />
      <Certificates />
      <Doctors />
      <Technology />
      <Services />
      <Results />
      <Testimonials />
      <Booking />
    </>
  );
}

function NotFoundPage() {
  return (
    <section
      dir="rtl"
      className="min-h-[65vh] bg-[#F8FAFC] px-5 pb-24 pt-40 text-center text-[#032654]"
    >
      <h1 className="text-4xl font-bold">
        الصفحة غير موجودة
      </h1>

      <p className="mt-4 text-base text-[#56738A]">
        يمكنك العودة للرئيسية أو تصفح العلاجات.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-[#032654] px-6 py-3 font-bold text-white"
        >
          الرئيسية
        </Link>

        <Link
          to="/treatments"
          className="rounded-full border border-[#BDD7E8] bg-white px-6 py-3 font-bold"
        >
          علاجاتنا
        </Link>
      </div>
    </section>
  );
}

function ClinicRoutes() {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F8FAFC] text-[#032654]"
    >
      <ScrollToRoute />

      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/treatments"
            element={<TreatmentCatalog />}
          />

          <Route
            path="/treatments/:slug"
            element={<TreatmentPage />}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ClinicRoutes />
    </BrowserRouter>
  );
}
