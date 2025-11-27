import { BrowserRouter, Routes, Route } from "react-router-dom";
import Profile from "./components/Profile";
import ProfileDetail from "./components/ProfileDetail";
import Skill from "./components/Skill";
import Experience from "./components/Experience";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Profile />} />
        <Route path="/profile-detail" element={<ProfileDetail />} />
        <Route path="/skills" element={<Skill />} />
        <Route path="/experience" element={<Experience />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
