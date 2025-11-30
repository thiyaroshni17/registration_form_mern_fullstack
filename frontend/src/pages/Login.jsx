import  { useContext, useState } from 'react'
import assets from '../assets/assets'
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { IoPersonOutline } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";
import { RiLockPasswordLine } from "react-icons/ri";
import { AppContent } from '../context/appcontext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios'

const Login = () => {
  const {backendurl , setisloggedin,getuserdata,isauthenticated} = useContext(AppContent)
  const [state, setstate] = useState("signup")
  const navigate = useNavigate()
  const [Name,setname] = useState('')
  const [email,setemail] = useState('')
  const [password,setpassword] = useState('')
  

  const handlesubmit = async(e)=>{
    try{
      e.preventDefault();
      axios.defaults.withCredentials = true
    if(state === "signup"){
      const {data} = await axios.post(backendurl + "/reg",{Name,email,password})  
      if(data.success){
        setisloggedin(true)
        getuserdata()
        navigate('/')
        toast.success(data.message)
      }else{
        console.log(data.message)
        toast.error(data.message)
      }
    }else{
      const {data} = await axios.post(backendurl + "/login",{email,password})
      if(data.success){
        setisloggedin(true)
        getuserdata()
        navigate('/')
        toast.success(data.message)
      }else{
        toast.error(data.message)
      }
    }
  }catch(error){
      console.log(error.message)
  }
  }
  return (
    <div className='loginbody'>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ display: "flex", padding: "30px" }}>
          <img src={assets.logo} width={100} height={50} />
          <h2 style={{ padding: "25px 0 0 0", fontSize: "25px" }}>Emerald</h2>
        </div>
        <div>
          {state === "signup" ? <button onClick={() => setstate("login")} className='loginsignup'>Login <FaArrowRight /></button> : <button onClick={() => setstate("signup")} className='loginsignup'>Signup<FaArrowRight /></button>}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div className='body'>
          {state === "signup" ? <h2 style={{ color: "white", paddingBottom:"10px" }}>SignUp</h2>
            : <h2 style={{ color: "white",paddingBottom:"10px" }}>Login</h2>}
          {state === "signup" ? <p style={{ color: "gray", paddingBottom:"10px" }}>Signup to your account</p>
            : <p style={{ color: "gray" }}>Login to your account</p>}
          <form onSubmit={handlesubmit}>

            {state === "signup" &&
              <div className='input1'><IoPersonOutline color='gray' />
                <input value={Name} onChange={(e)=>setname(e.target.value)} placeholder='fullname' type='name' required className='input' />
              </div>}
            <br></br>
            <div className='input1'><HiOutlineMail color='gray' />
              <input value={email} onChange={(e)=>setemail(e.target.value)} placeholder='email' type='email' required className='input' />
            </div>
            <br></br>
            <div className='input1'><RiLockPasswordLine color='gray' />
              <input value={password} onChange={(e)=>setpassword(e.target.value)} placeholder='password' type='password' required className='input' />
            </div>
            <br></br>
            <br></br>
            <p className='forgot' onClick={() => navigate('/resetpass')}>Forgot password ?</p>
            <br></br>
            {state === "signup" ? <button className='btn' type='submit'>Signup</button>
              : <button className='btn' type='submit'>Login</button>}
            <br></br>
            </form>
            <p style={{ display: "inline", color: "gray" }}>{state === "signup" ? "Already have an account ?"
              : "Don't have an account ?"}</p>
            {state === "signup" ? <span onClick={() => setstate("login")} className='span'>Login </span>
              : <span onClick={() => setstate("signup")} className='span'>Signup</span>}
              <p className="para"style={{color:"red" ,paddingTop:"10px"}}></p>
         

        </div>
      </div>

    </div>
  )
}

export default Login