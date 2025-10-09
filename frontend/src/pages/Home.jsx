import React, { useContext, useState } from 'react'
import assets from '../assets/assets'
import axios from 'axios'
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../context/appcontext';
import { IoIosLogOut } from "react-icons/io";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import { toast } from 'react-toastify';

const Home = () => {
    const {userdata,setisloggedin,backendurl,setuserdata} = useContext(AppContent)
    const [isopen,setisopen] = useState(false)
    const navigate = useNavigate()
    
    const logout=async(req,res)=>{
        try{
            axios.defaults.withCredentials = true
          const response =  await axios.post(backendurl+'/logout')
          const {success,message} = response.data
        setuserdata('')
        setisloggedin(false)
        navigate('/')
        setisopen(false)
        toast.warning(message)
        }catch(e){
            console.log(e.message)
        }
    }
    const Verifyotp = async(req,res)=>{
        try{
            axios.defaults.withCredentials = true
            const Verify = await axios.post(backendurl+'/sendotp')
            const response = Verify.data
            if(response.success){
                navigate('/emailverify')
            }
        }catch(e){
            console.log(e.message)
        }
    }
    
  return (
    <div>
        <div className='navbar'>
            <div style={{display:"flex"}}>
                <img src={assets.logo} width={80} height={50}/>
                <h2 style={{paddingTop:"26px" , color:"gray"}}>Emerald</h2>
            </div>
            { userdata ? <div> 
                <h3 className='account' onClick={()=>setisopen((prev)=>!prev)}>{userdata.Name[0].toUpperCase()}</h3>
                
            </div> : 
            <div>
                <button className='Login' onClick={()=>navigate('/login')}>Login <FaArrowRight /></button>
            </div>}
        </div>{isopen && <ul className='dropdown'>
                    {!userdata.isAccountVerified && <li onClick={Verifyotp}style={{cursor:"pointer"}}><MdOutlineMarkEmailRead />     Verify email</li>}
                    <li onClick={logout}style={{color:"red",cursor:"pointer"}}><IoIosLogOut color='red'/>     logout</li>
                </ul>} 
        <div style={{display:"flex",justifyContent:"space-around"}}>
            <div>
            <img src={assets.robot} width={150} height={150} style={{padding:"70px 0 0 50px"}}/><br></br>
            <h2 style={{padding:"0 0 0 40px ",display:"inline"}}>Hey , {userdata ? userdata.Name :"Developer" } ! </h2><img src={assets.hand} width={30} height={30} />
            <p className='text'>Let's start coding </p>
            <p className='text'>Dream big , Work hard , Stay humble</p>
            <button className='start'>Let's get started <FaArrowRight /></button>
            </div>
        </div>
    </div>
  )
}

export default Home