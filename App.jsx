import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Search from './components/Search';
import Create from './components/Create';
function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home/>} />
      
          <Route path="/Search" element={<Search/>}/>
          <Route path="/Create" element={<Create/>}/>
        </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;