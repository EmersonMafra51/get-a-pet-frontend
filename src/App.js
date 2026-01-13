import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/*Components*/
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'


/* IMPORT PAGES */
import Login from "./components/pages/auth/Login";
import Register from "./components/pages/auth/Register";
import Home from "./components/pages/Home";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
