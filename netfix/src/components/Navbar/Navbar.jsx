import React, { useEffect, useRef } from 'react'
import "./Navbar.css"
import logo from "../../assets/logo.png"
import scearch_icon from "../../assets/search_icon.svg"
import bell_icon from "../../assets/bell_icon.svg"
import profile_img from "../../assets/profile_img.png"
import caret_icon from "../../assets/caret_icon.svg"
import { logout } from '../../firebase'
import { toast } from 'react-toastify'

const Navbar = () => {

//  const navigationref = useRef();
//   useEffect(()=>{
//     window.addEventListener("scroll",()=>{     
//       if(window.scrollY >=90){
//         navigationref.current.classList.add("dark");
//       }
//       else{
//         navigationref.current.classList.remove("dark");
//       }
//     })
//   },[])
function clickHandler(){
  toast.success("Home Page");
}

  return (
    <div  className='navbar'>
    
    {/* Left-part */}
    <div className="navbar-left">

      <img src={logo} alt="" />

      <ul>
        
        <li onClick={clickHandler}>Home</li>
        <li>TV Shows</li>
        <li>Movies</li>
        <li>My List</li>
        <li>Browse by language</li>
      </ul>

    </div>

    <div  className="navbar-right">
      
      <img src={scearch_icon} alt="" className='icons' />

      <p>Children</p>

      <img src={bell_icon} alt="" className='icons' />

      <div className="navbar-profile">
      <img src={profile_img} alt="" className='profile' />
      <img src={caret_icon} alt=""  />

      <div className="dropdown">
        <p onClick={()=>{logout()}}>Sign out of Netflix</p>
      </div>

      </div>

    </div>
      
    </div>
  )
}

export default Navbar
