import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import './App.css'
import LoginPage from './pages/Login';
import About from './components/About';
import Contact from './components/Contact';
import SignupPage from './pages/Signup';
import ForgotPass from './pages/ForgotPass';
import Chatpage from './pages/Chatpage';
import Home from './pages/Home';

function App() {

  return (
    <>
    <BrowserRouter>
     {/* <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/signup">Sign-up</Link>
            <Link to="/ForgotPass">Forget Password?</Link>
          </nav> */}
          <Routes>
            <Route path="/" element={<Home/>} />
             <Route path="/chats" element={<Chatpage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/ForgotPass" element={<ForgotPass />} />
            {/* <Route path="/" element={<Home/>} /> */}

          </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
