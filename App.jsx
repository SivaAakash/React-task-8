import './App.css'
import Counter from './Counter';
import FormHandling from './formhandling';
import Home from './Home.jsx';
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import About from './about.jsx';
import Logins from './Logins.jsx'
import Navbar from './Navbar.jsx'

function App() {
  
  return (
    <>
      <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/Logins" element={<Logins/>}/>
    </Routes>
    </BrowserRouter>
    </>
    
  )
    
}

export default App;