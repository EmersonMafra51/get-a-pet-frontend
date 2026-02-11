import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
/*Components*/
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Container from "./components/layout/Container";
import Message from "./components/layout/Message";

/*Pages*/
import Login from "./components/pages/auth/Login";
import Register from "./components/pages/auth/Register";
import Home from "./components/pages/Home";
import Profile from "./components/pages/User/Profile";
import MyPets from "./components/pages/Pet/MyPets";
import AddPet from "./components/pages/Pet/AddPet";

/*Context*/
import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <Router>
      <UserProvider>
        <div className="app">
          <Navbar />
          <Message />
          <main className="main">
            <Container>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/user/profile" element={<Profile/>} />
                <Route path="/pet/mypets" element={<MyPets/>} />
                 <Route path="/pet/add" element={<AddPet/>} />
              </Routes>
            </Container>
          </main>
          <Footer />
        </div>
      </UserProvider>
    </Router>
  );
}

export default App;
