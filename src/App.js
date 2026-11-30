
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
}

export default App;
