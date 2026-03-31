
import './App.css';

import Home from './components/Home';
import { Route, Routes } from "react-router-dom";
import Courses from './courses/Courses';

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Course" element={<Courses/>}/>

      
    </Routes>
    </>
  );
}

export default App;