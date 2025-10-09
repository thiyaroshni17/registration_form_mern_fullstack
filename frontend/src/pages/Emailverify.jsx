import React, { useContext, useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { AppContent } from '../context/appcontext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import assets from '../assets/assets'

const Emailverify = () => {
   
  const {backendurl,getuserdata,userdata,isloggedin} = useContext(AppContent)
  const inputRefs = React.useRef([])
  const navigate = useNavigate()

  const handlesubmit = async(e)=>{
    axios.defaults.withCredentials=true
    try{
      e.preventDefault();
      const otparray = inputRefs.current.map(e => e.value);
      const otp = otparray.join('');
     
      const verify = await axios.post(backendurl+'/verifyaccount',{otp}) ;
      const {success,message} = verify.data;
      if(success){
        toast.success(message)
        getuserdata()
        navigate('/')
      }else{
        toast.error(message)
      }
    }
    catch(e){
    toast.error(e.message)
  }
}
  const handleInput = (e,index)=>{
     if(e.target.value.length>0 && index<inputRefs.current.length - 1){
        inputRefs.current[index+1].focus()
     }
  }
  const handlekeydown = (e,index)=>{
    if(e.key === 'Backspace' && e.target.value === '' && index>0){
      inputRefs.current[index - 1].focus()
    }
  }
  const handlepaste = (e)=>{
    const paste = e.clipboardData.getData('text')
    const pastearray = paste.split('');
    pastearray.forEach((char,index)=>{
      if(inputRefs.current[index]){
        inputRefs.current[index].value = char;
      }
    })
  }
  useEffect(()=>{
    isloggedin&& userdata &&userdata.isAccountVerified && navigate('/')
  },[isloggedin,userdata])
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
          <h2 style={{color:"white",paddingBottom:"10px"}}>Verify Email</h2>
          <p style={{color:"gray",paddingBottom:"10px"}}>verify your email account</p>
          <form onSubmit={handlesubmit}>
            <div onPaste={handlepaste}> 
              {Array(6).fill(0).map((_,index)=>(
                <input className='inputbox' type='text' maxLength='1' key={index} required
                 ref={e => inputRefs.current[index] =e} onInput={(e)=>handleInput(e,index)}
                 onKeyDown={(e)=>handlekeydown(e,index)}/>
              ))}<br></br>
              <button className='btn' type='submit'>Verify email</button>
            </div>
          
            </form>

        </div>
      </div>

    </div>
  )
}

export default Emailverify