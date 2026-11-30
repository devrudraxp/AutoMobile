<<<<<<< HEAD
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://techstrota.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
=======

import React from 'react';

import Header from './Components/Header';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Footer from './Components/Footer';
import './App.css';

function App() {
    return (
        <div>
            <Header />
            <Home />
            <About />
            <Contact />
            <Footer />
        </div>
    );
>>>>>>> 59a8f9de00521fb4380756142978e085e39bef83
}

export default App;
