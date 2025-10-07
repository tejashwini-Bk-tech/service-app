import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Toaster } from './components/ui/sonner';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import OTPVerification from './pages/OTPVerification';
import Geolocation from './pages/Geolocation';
import ProviderList from './pages/ProviderList';
import ProviderProfile from './pages/ProviderProfile';
import BookNow from './pages/BookNow';
import UserProfile from './pages/UserProfile';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="App">
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/verify-otp" element={<OTPVerification />} />
              <Route path="/geolocation" element={<Geolocation />} />
              <Route path="/providers" element={<ProviderList />} />
              <Route path="/provider/:id" element={<ProviderProfile />} />
              <Route path="/book/:id" element={<BookNow />} />
              <Route path="/profile" element={<UserProfile />} />
            </Routes>
            <Chatbot />
          </BrowserRouter>
          <Toaster />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;