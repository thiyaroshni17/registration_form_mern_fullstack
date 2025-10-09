import React, { useContext, useState } from 'react'
import { AppContent } from '../context/appcontext'
import axios from 'axios'
import assets from '../assets/assets'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { HiOutlineMail } from "react-icons/hi";
import { RiLockPasswordLine } from "react-icons/ri";

const Resetpassword = () => {
  const [emailsent, setemailsend] = useState(false)
  const [otpsent, setotpsent] = useState(false)
  const [password, setpassword] = useState('')
  const [email, setemail] = useState('')
  const [otp, setotp] = useState('')
  const { backendurl } = useContext(AppContent)
  const inputRefs = React.useRef([])
  const navigate = useNavigate()

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus()
    }
  }
  const handlekeydown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus()
    }
  }
  const handlepaste = (e) => {
    const paste = e.clipboardData.getData('text')
    const pastearray = paste.split('');
    pastearray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    })
  }

  const handleemail = async(e)=>{
    e.preventDefault()
    axios.defaults.withCredentials=true
    try{
       const response = await axios.post(backendurl+'/resetotp',{email})
       console.log(response)
       const {success,message} = response.data 
       if(success){
        setemailsend(true)
        toast.success(message)
       }else{
        toast.error(message)
       }
    }catch(e){
      console.error("axios error",e)
      if(e.response){
        console.error("backend response:",e.response.data)
      }
    }
  }
  const handleotp = async(e)=>{
    e.preventDefault()
    axios.defaults.withCredentials=true
    try{
      const otparray = inputRefs.current.map(e => e.value);
      setotp(otparray.join(''));
      setotpsent(true)
    }catch(e){
      console.log(e.message)
    }
  }
  const handlepass = async(e)=>{
    e.preventDefault()
    axios.defaults.withCredentials=true
    try{
      const response = await axios.post(backendurl+'/resetpassword',{email,otp,password})
      const {success,message} = response.data
      if(success){
        setemailsend(false)
        setotpsent(false)
        setemail('')
        setotp('')
        setpassword('')
        toast.success(message)
        navigate('/login')
      }else{
        toast.error(message)
      }
    }catch(e){
      console.log(e.message)
    }
  }
  return (
    <div className='loginbody'>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ display: "flex", padding: "30px" }}>
          <img src={assets.logo} width={100} height={50} />
          <h2 style={{ padding: "25px 0 0 0", fontSize: "25px" }}>Emerald</h2>
        </div>

      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div className='body'>
          {!emailsent && !otpsent && <form onSubmit={handleemail}>
            <h2 style={{ color: "white", paddingBottom: "10px" }}>Reset password</h2>
            <p style={{ color: "gray", paddingBottom: "10px" }}>Enter your registered email</p>
            <div className='input1' style={{ margin: "30px 0px" }}><HiOutlineMail color='gray' />
              <input value={email} onChange={(e) => setemail(e.target.value)} placeholder='email' type='email' required className='input' />
            </div>
            <button type='submit' className='btn' >Submit</button>
          </form>}
          {emailsent && !otpsent &&
            <form onSubmit={handleotp}>
              <h2 style={{ color: "white", paddingBottom: "10px" }}>Verification otp</h2>
            <p style={{ color: "gray", paddingBottom: "10px" }}>Enter your 6-digit otp</p>
              <div onPaste={handlepaste}>
                {Array(6).fill(0).map((_, index) => (
                  <input style={{ marginBottom: "20px" }} className='inputbox' type='text' maxLength='1' key={index} required
                    ref={e => inputRefs.current[index] = e} onInput={(e) => handleInput(e, index)}
                    onKeyDown={(e) => handlekeydown(e, index)} />
                ))} </div><br></br>
              <button className='btn' type='submit'>Submit</button>
            </form>}
          {emailsent && otpsent &&
            <form onSubmit={handlepass}>
              <h2 style={{ color: "white", paddingBottom: "10px" }}>New password</h2>
            <p style={{ color: "gray", paddingBottom: "10px" }}>Enter your new password</p>
              <div className='input1' style={{ width: "300px", margin: "0 0 30px 30px" }}><RiLockPasswordLine color='gray' />
                <input value={password}
                  onChange={(e) => setpassword(e.target.value)} placeholder='Enter new password' type='password' required className='input' />
              </div>
              <button className='btn' type='submit'>Submit</button>

            </form>}




        </div>
      </div>
    </div>

  )
}

export default Resetpassword