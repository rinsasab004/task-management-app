import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import {ToastContainer} from 'react-toastify'
import "./bootstrap.min (4).css"
import Home from './components/Home'
import AddTodo from './components/AddTodo'
import Header from './components/Header'
import Footer from './components/Footer'


function App() {
  return (
   <>
   <Header/>
   <Routes>
    <Route path='register' element={<Register/>}/>
    <Route path='/' element={<Login/>}/>
    <Route path='home' element={<Home/>}/>
    <Route path='add' element={<AddTodo/>}/>
   </Routes>
   <Footer/>
  
   <ToastContainer />
   </>
  )
}

export default App