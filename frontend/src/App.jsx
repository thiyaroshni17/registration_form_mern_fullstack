import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Emailverify from './pages/Emailverify'
import Home from './pages/Home'
import Login from './pages/Login'
import Resetpassword from './pages/Resetpassword'
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  return (
    <div>
      <ToastContainer />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/emailverify' element={<Emailverify/>}/>
        <Route path='/resetpass' element={<Resetpassword/>}/>
      </Routes>
    </div>
  )
}

export default App