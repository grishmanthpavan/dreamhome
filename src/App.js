import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Footer from './Components/Footer';
import Header from './Components/Header';
import Routing from './Components/Routing';
import { createContext, useState } from 'react';

export const loginStatus = createContext();

function App() {
  const [token, setToken]  = useState(false)
  return (
    <>
   <loginStatus.Provider  value={[token, setToken]}>
     
     <Header/>
     <Routing/>
     <Footer/>
   </loginStatus.Provider>
    </>
  );
}

export default App;
