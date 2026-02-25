import { Routes,Route } from 'react-router-dom'
import Home from './assets/pages/home'
import About from './assets/pages/About'
import Servise from './assets/pages/servise'
import Praduct from './assets/pages/praduct'
import Cantact from './assets/pages/Cantact'
import Navbar from './components/Navbar'
Routes
export default function App() {
  return (
<div>
  <Navbar/>
  <Routes>
    <Route path='/home' element={<Home/>} />
    <Route path='/about' element={<About/>} />
    <Route path='/praduct' element={<Praduct/>} />
    <Route path='/servise' element={<Servise/>} />
    <Route path='/cantact' element={<Cantact/>} />
  </Routes>
</div>          
  )
}

