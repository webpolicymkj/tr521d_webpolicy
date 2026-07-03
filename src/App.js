import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

import logoImg from './assets/logo.png';


import bannerApp from './assets/app/bannerApp.png';


import PolicyPage from './PolicyPage';

function Header() {
  const location = useLocation();
  const isPolicyPage = location.pathname === '/policy';

  return (
      <header className="header">
          <div className="container header-container">
            <div className="header-left">
              <div className="logo-wrapper">
                <img src={logoImg} alt="Fast Video Downloader" className="logo-img" />
                <span className="studio-name">Fast Video Downloader</span>
              </div>
            </div>

            {!isPolicyPage && (
              <nav className="nav">
                <Link to="/" className="nav-link">HOME</Link>
                <Link to="/policy" className="nav-link">POLICY</Link>
              </nav>
            )}
          </div>
        </header>
  );
}

function HomePage() {
  return (
    <>
      <section id="about" className="section about">
        <div className="container about-row">
          <div className="about-text-container">
            <h2 className="highlight-title">Fast Video Downloader</h2>
            <p className="about-text">Fast Video Downloader is a simple, fast, and easy-to-use app for saving videos to your device. Browse the web inside the app, detect available videos on a page, and download them in high quality for offline viewing. The app is designed with privacy and user experience in mind — your downloaded files are stored on your own device, with clean navigation and a smooth, reliable download experience.
            </p>
          </div>
          <div className="about-img-container">
            <img src={bannerApp} alt="Fast Video Downloader" className="about-img" />
          </div>
        </div>
      </section>

    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/policy" element={<PolicyPage />} />
        </Routes>
        <footer className="footer">
          <div className="container text-center">
            <p>&copy; {new Date().getFullYear()} Fast Video Downloader. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
