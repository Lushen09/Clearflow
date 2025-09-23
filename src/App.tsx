import { Routes, Route } from "react-router-dom";
import "./App.css";
import { Home } from "./pages/Home";
import { Contact } from "./pages/Contact";
import { OurStoryPage } from "./pages/OurStory";
import { MeetTeam } from "./pages/MeetTeam";
import { LeakRepairsPage } from "./pages/LeakRepairsPage";
import { ToiletDrainsPage } from "./pages/ToiletDrainsPage";
import { GeyserServicesPage } from "./pages/GeyserServicesPage";
import { EmergencyServicesPage } from "./pages/EmergencyServicesPage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/story" element={<OurStoryPage />} />
        <Route path="/meet" element={<MeetTeam />} />
        <Route path="/services/leak-repair" element={<LeakRepairsPage />} />
        <Route path="/services/toilets-drains" element={<ToiletDrainsPage />} />
        <Route path="/services/geyser-service" element={<GeyserServicesPage />} />
        <Route path="/services/emergency-plumbing" element={<EmergencyServicesPage />} />
      </Routes>
    </>
  );
}

export default App;
