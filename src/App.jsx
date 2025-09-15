import { useState } from 'react';
import './App.css';
import Login from './assets/components/Guess';
import { Routes, Route } from 'react-router-dom';
import Guess from './assets/components/Guess';
import Hpage from './assets/components/Hpage';
import Nav from './assets/components/Nav';
import SPS from './assets/components/SPS';
import Dice from './assets/components/Dice';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Routes>
        <Route path="/" element={
          <> <Hpage/>
          <Nav/></>
          } />
        <Route path="/sps" element={<>
        <SPS/>
        </>} />
        <Route path="/Guess" element={<>
        <Guess/>
        </>
      } />
         <Route path="/Dice" element={<>
          <Dice/>
        </>} />
      </Routes>
    </div>
  );
}

export default App;
