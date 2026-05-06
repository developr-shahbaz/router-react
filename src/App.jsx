import React from 'react'
import Home from './componant/Home'
import About from './componant/About'
import Contact from './componant/Contact'
import { Route,Routes } from 'react-router-dom'
import { Link } from 'react-router-dom'
function App() {
  return (
    <div>
      <nav>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
      </nav>
    
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
<Home/>
<About    />
<Contact />
    </div>
  )
}

export default App
