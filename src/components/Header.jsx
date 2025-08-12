import React, { useState } from "react";
import { LOGO_URL } from "../utils/contants";
import useOnlineStatus from "../utils/useOnline";
const Header = () => {
  const[btnlog,setbtnLog] = useState('Login');
  const online = useOnlineStatus()
 
  return (
    <div className="header">
      <div className="logo-container">
        <img className="logo" src={LOGO_URL} />
      </div>
      <div className="nav-items">
          <ul>
          <li>Online status :{online ? '✅' : '🔴'}</li>
            <li>Home</li>
           <li>About us</li>
           <li>Contact us</li>
           <li>Cart</li>
           
           <button 
           className="login"
            onClick={() => {btnlog === 'Login' ? setbtnLog('Logout') : setbtnLog('Login')
          //  console.log(btnlog)
             } }
              >
           {btnlog}</button>
          
          </ul>
      </div>
    </div>
  );
};
export default Header