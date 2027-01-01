
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Notices from "./pages/Notices";
import Events from "./pages/Events";
import Programs from "./pages/Programs";
import ProgramDetails from "./pages/ProgramDetails";
import Contact from "./pages/Contact";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Enrollment from "./pages/Enrollment";
import CertificateVerification from "./pages/CertificateVerification";

import "./App.css";
import "./ImpactJournal.css";
import "./index.css";

function App() {
  return (
    <BrowserRouter basename="/ysse-main-portal">
      <Routes>
        <Route element={<MainLayout />}>

          {/* Existing Week 9 routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/events" element={<Events />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/:id" element={<ProgramDetails />} />
          <Route path="/contact" element={<Contact />} />

          {/* Week 10 Course routes */}
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/courses/:id/enroll" element={<Enrollment />} />

          {/* Task 13 - Certificate Verification */}
          <Route
            path="/certificate-verification"
            element={<CertificateVerification />}
          />

          {/* Not Found */}
          <Route path="*" element={<Home />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
