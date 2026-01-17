import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import {Home} from './component/Home'
import Header from './component/Header'

function App() {
  return (
    <>
    <Header/>
     <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
    </>
  );
}

export default App
