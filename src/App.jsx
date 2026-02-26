import Artist from "./pages/artist/Artist";
import Header from "./components/Header";
import Login from "./pages/Login";
import RegistrationForm from "./pages/RegistrationForm";
import { Navigate, Route, Routes } from "react-router-dom";
import UserProvider from "./components/userContext/Userprovider";
import AppToast from "./components/AppToast";
import Home from "./pages/home/Home";
import MusicSection from "./pages/home/MusicSection";
import Protectedroute from "./components/Protectedroute";
import Publicroute from "./components/Publicroute";

function App() {
  return (
    <>
      <div>
        <UserProvider>
          {/* <RegistrationForm /> */}
          <AppToast />
          <Routes>
            {" "}
            <Route element={<Publicroute />}>
              <Route path="/" element={<Navigate to="/register" replace />} />
              <Route path="/register" element={<RegistrationForm />} />
              <Route path="/login" element={<Login />} />
            </Route>
            <Route element={<Protectedroute />}>
              <Route path="/artist" element={<Artist />} />
              <Route path="/home" element={<Home />} />
              <Route path="/music/:id" element={<MusicSection />} />
            </Route>
          </Routes>
        </UserProvider>
      </div>
    </>
  );
}

export default App;
