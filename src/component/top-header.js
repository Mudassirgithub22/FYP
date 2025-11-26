import { Link } from "react-router-dom";
import './home.css';
import {  useState } from 'react';
const Header = () => {
  const [active,setActive]=useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const loginUser = async (e) => {
    e.preventDefault();

    // POST request using fetch()
    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        body: JSON.stringify({
          email: email,
          password: password,
        }),
        headers: {
          "Content-type": "application/json; charset=UTF-8"
        }
      });

      const data = await response.json();
      console.log(data);
      
      if (data.status) {
        localStorage.setItem("data", JSON.stringify(data.user));
        window.location.replace('/');
      } else {
        alert('Invalid user');
      }
    } catch (error) {
      console.log(error);
    }
  };
    
    return (
      <>
      
        <div className={`login-form-container ${active?'active':''} `} >
        <div id="close-login-btn" className="fa fa-times"></div>
        <form  onSubmit={loginUser} className=''>
      <h3>sign in</h3>
      <span>username</span>
      <input type="text" value={email}  className="box" onChange={(e) => setEmail(e.target.value)} placeholder="enter email" id="email"/>
      <span>password</span>
      <input type="password" value={password} className="box" onChange={(e) => setPassword(e.target.value)} placeholder="enter password" id="passward" alt=''/>
      <div className="ckeckbox">
          <input type="checkbox" name="" id="remember-me"/>
          <label for="remember-me">remember me</label>
      </div>
      <input type="submit" className="btn"  id="submit" alt=''/>
      <p>forget password ? <Link to="#">Click Here</Link></p>
      <p>Don't have an account ?<Link to="/Signup">Create one</Link></p>

       </form>
            
            </div>
       
   
      <header className="header">
        <div className="header1" id="header1">
          <div className="icons">
            <div className="delivery">
              <Link to="#" className="fa fa-truck"></Link>
              <Link to="#" className="del-logo">Free Delivery </Link>
              <Link to="#" className="del-logo">|</Link>
              <Link to="#" className="fa fa-globe"></Link>
              <Link to="#" className="del-logo">Return Policy </Link>
              <Link to="#" className="del-logo">|</Link>
              <Link to="#" className="del-logo">Follow Us </Link>
            </div>
            <div id="search-btn" className="fa fa-search"></div>
            <Link to="#" className="fa fa-twitter"></Link>
            <Link to="#" className="fa fa-instagram"></Link>
            <div id="#" className="fa fa-facebook-f"></div>
          </div>
  
          <div className="Link" id="lofin-info">
            <div id="log-container">
              <div to="" className="logo" id="login-btn" onClick={()=>setActive(true)}>Login /</div>
              <Link to="/SignupForm" className="logo"> Register</Link>
            </div>
            <div id="admin-container">
           <Link to="/Admin-login" class="logo" id="login-btn">Admin Login Only</Link>
          </div>
            <div id="profile-show">
              {/* <img src="images/user.png" width="40px" height="40px"  alt=""/> */}
              <ul className="profile-menu-list">
                <li className="profile-menu">
                  <Link to="#" id="loggedUserName" className="menu-title"></Link>
  
                  <ul className="dropdown-list">
  
                    <li className="dropdown-item">
                      <Link to="userprofile.html">Profile</Link>
                    </li>
  
                    <li className="dropdown-item">
                      <Link to="userorder.html">Orders</Link>
                    </li>
  
                    <li className="dropdown-item">
                      <Link to="#">wishlist</Link>
                    </li>
  
                    <li className="dropdown-item">
                      <Link to="#" id="userlogout">Log out</Link>
                    </li>
  
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>
  
        <div className="header2">
          <div className="logo">
            <img src="images/logo.png" alt="Logo" />
          </div>
  
          <form action="" className="search-form">
            <input type="search" name="" placeholder="search here ..." id="search-box" />
            <div className="label" id="label">
              <label htmlFor="search-box" className="fa fa-search"></label>
            </div>
          </form>
  
          <div className="cart icons">
            <Link to="/Cart" className="fa fa-shopping-cart"></Link>
            <div className="count" id="shoping-count">0</div>
            <Link to="/Cart" className="fa fa-heart"></Link>
            <div className="count">15</div>
          </div>
        </div>

        <div className="header3">
          <div className="cat_name">
            <div className="fa fa-list"></div>
            <select className="category" name="Links" id="country"  >
              <option selected hidden value="">Select Link category</option>
              <option value="/Seedproducts">Seed</option>
              <option value="/Sprayproducts">Crops</option>
              <option value="ind">Machine</option>
              <option value="amer">Plants</option>
            </select>
            <div className="arrow"></div>
          </div>
  
          <nav className="desktop-navigation-menu">
            <div className="container">
              <ul className="desktop-menu-category-list">
                <li className="menu-category">
                  <Link to="/" className="menu-title">Home</Link>
                </li>
                <li className="menu-category">
                  <Link to="/Products" className="menu-title">Fertilizer</Link>
                  <ul className="dropdown-list">
                    <li className="dropdown-item">
                      <Link to="/SprayProducts">spray</Link>
                    </li>
                    <li className="dropdown-item">
                      <Link to="/SeedProducts">seeds</Link>
                    </li>
                    <li className="dropdown-item">
                      <Link to="/Machineryproducts">machinery</Link>
                    </li>
                    <li className="dropdown-item">
                      <Link to="/Products">All products</Link>
                    </li>
                  </ul>
                </li>
                <li className="menu-category">
                  <Link to="/SeedProducts" className="menu-title">SEEDS</Link>
                  <ul className="dropdown-list">
                    <li className="dropdown-item">
                      <Link to="/SeedProducts">Rice Seeds</Link>
                    </li>
                    <li className="dropdown-item">
                      <Link to="/SeedProducts">Vegetable Seeds</Link>
                    </li>
                    <li className="dropdown-item">
                      <Link to="allproducts.html">spray</Link>
                    </li>
                    <li className="dropdown-item">
                      <Link to="allproducts.html">Cotton Seeds</Link>
                    </li>
                  </ul>
                </li>
                <li className="menu-category">
                  <Link to="/Contact" className="menu-title">Contact Page</Link>
                </li>
                <li className="menu-category">
                  <Link to="/About" className="menu-title">About US</Link>
                </li>
              </ul>
            </div>
          </nav>
  
          <div className="support">
            <Link to="#" className="fa fa-user"></Link>
            <div className="content">
              <h3>(0300) 4082177</h3>
              <p>Customer Support</p>
            </div>
          </div>
        </div>
      </header>
      </>
    )};
export default Header;