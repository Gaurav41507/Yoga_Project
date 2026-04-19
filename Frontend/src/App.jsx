import "./index.css";
import React, {useEffect} from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import ServicesSection from "./Pages/Services";
import About from "./Pages/About";
import Testimonial from "./Pages/Testimonials";
import CorporateWellness from "./Pages/Corporate";
import School from "./Pages/School";
import Contact from "./Pages/Contact";
import Book from "./Pages/BookNow";
import AppointmentPage from "./Pages/BookNow/AppointmentSection";
import ConfirmBooking from "./Pages/ConfirmBooking";
import ScrollToTop from "./Components/ScrollToTop";
import Courses from "./Pages/Courses"
import FloatingWhatsApp from "./Components/FloatingWhatsApp";
import BookSession from "./Pages/BookNow/BookSession";

import { useTrackSiteVisit } from "./Services/Userapihooks";

function App() {
  const trackVisitMutation = useTrackSiteVisit();

  useEffect(() => {
    trackVisitMutation.mutate();   
  }, []);

  return (
    <>
      <Router>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesSection />} />
          <Route path ="/about" element={<About />} />
          <Route path= "/courses" element={<Courses />} />
          <Route path="/testimonials" element={<Testimonial />} />
          <Route path="/corporate" element={<CorporateWellness />} />
          <Route path="/schools" element={<School />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book" element={< Book/>} />
          <Route path="/appointment" element={< AppointmentPage/>} />
          <Route path="/confirm" element={<ConfirmBooking/>} />
          <Route path="/book-session" element={<BookSession/>} />
        </Routes>
        <Footer />
         <FloatingWhatsApp />
      </Router>
    </>
  );
}

export default App;
