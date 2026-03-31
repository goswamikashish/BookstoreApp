import { useEffect, useState } from "react";
import Signup from "./Signup";
import Login from "./Login";

function Navbar(){
   const [theme,setTheme]=useState(localStorage.getItem("theme")?localStorage.getItem("theme"):"light")
   const element=document.documentElement;
   useEffect(()=>{
    if (theme==="dark"){
      element.classList.add("dark");
      localStorage.setItem("theme","dark")
      document.body.classList.add("dark");
    }else{
      element.classList.remove("dark");
      localStorage.setItem("theme","light");
      document.body.classList.remove("dark")
    }
   },[theme])
   
   const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  // Switch functions
  const openSignup = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(true);
  };

  const openLogin = () => {
    setIsSignupOpen(false);
    setIsLoginOpen(true);
  };
   
    return(
    <nav className="navbar">
      <div className="nav-logo">
        <h2>BookStore</h2>
      </div>

      <ul className="nav-links">
        <li><a  href="/">Home</a></li>
        <li><a  href="/course">Course</a></li>
        <li><a  href="#about">Contact us</a></li>
        <li><a  href="#about">About</a></li>
        </ul>

        <div className="nav-actions">
    <div className="search-container">
      <input type="text" placeholder="Search for something..." />
      <button className="search-btn">Search</button>
    </div>
    <div className="theme-toggle">
        <label className="switch">
          <input type="checkbox" onChange={()=>setTheme(theme==="light"?"dark":"light")} checked={theme==="dark"}/>
          <span className="slider round">
            {/* Sun Icon */}
            <svg className="sun-icon" onClick={()=>setTheme(theme==="light"?"dark":"light")} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            
            {/* Moon Icon */}
            <svg className="moon-icon" onClick={()=>setTheme(theme==="dark"?"light":"dark")} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          </span>
        </label>
      </div>
    <button className="login-btn" onClick={() => setIsLoginOpen(true)} >Login</button>

    <Login
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onSwitch={openSignup} 
      />

      <Signup
        isOpen={isSignupOpen} 
        onClose={() => setIsSignupOpen(false)} 
        onSwitch={openLogin} 
      />
    

  </div>
    </nav>
  );
}
export default Navbar;

