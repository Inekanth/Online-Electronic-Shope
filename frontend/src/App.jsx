import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { BrowserRouter as Router } from 'react-router-dom'


import Navbar from './Components/Navbar'
import Home  from './Pages/Home'
import Footer from './Components/Footer'
import SignUp from './Pages/SignUp'
import Login from './Pages/login'
import Services from './Pages/Services'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Cart from './Pages/Cart'
import ForgotPassword from './Pages/ForgotPassword'
import SearchBar from './Components/SearchBar'
import Info from './Components/Info'

const App = () => {
  return (
    <div>
      <Router>
        <Navbar/>
        
        <Routes>
          <Route exact path='/' element= {<Home/>} />
          <Route exact path='/Login' element = {<Login/>} />
          <Route exact path ='/SignUp' element = {<SignUp/>} />
          <Route exact path='/ForgotPassword' element= {<ForgotPassword/>} />
          <Route exact path='/Services' element ={<Services/>} />
          <Route exact path='/About' element = {<About/>} />
          <Route exact path='/Contact' element = {<Contact/>} />
          <Route exact path='Cart' element={<Cart/>} />
          <Route exact path='SearchBar' element= {<SearchBar/>} />
          <Route exact path='Info' element ={<Info />} />
        </Routes>

        <Footer/>
      </Router>
    </div>
  )
}

export default App