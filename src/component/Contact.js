import { Link } from 'react-router-dom';
import './home.css';

function Contact(){
    return(
        <>

{/* <!-- logon form --> */}

<div className="login-form-container">
    <div id="close-login-btn" className="fa fa-times"></div>
    <form action="">
        <h3>sign in</h3>
        <span>username</span>
        <input type="text" name="" className="box" placeholder="enter email" id="email"/>
        <span>password</span>
        <input type="password" name="" className="box" placeholder="enter password" id="passward"/>
        <div className="ckeckbox">
            <input type="checkbox" name="" id="remember-me"/>
            <label for="remember-me">remember me</label>
        </div>
        <input type="submit" className="btn" value="Sign In" id="submit" onclick="validate()"/>
        <p>forget password ? <Link to="#">Click Here</Link></p>
        <p>Don't have an account ?<Link to="signup.html">Create one</Link></p>

    </form>

</div>



{/* <!-- header section ends --> */}

<div className="heading">
<h1>Contact us</h1>
<p> <Link to="/Home">home </Link> Contact US </p>
</div>



<section className="contact">

<div className="icons-container">

    <div className="icons">
        <i className="fa fa-phone"></i>
        <h3>our number</h3>
        <p>+92 0233275022</p>
        <p>+92 0243343230</p>
    </div>

    <div className="icons">
        <i className="fa fa-envelope"></i>
        <h3>our email</h3>
        <p>iftikharhameed@gmail.com</p>
        <p>mudassirtahir@gmail.com</p>
    </div>

    <div className="icons">
        <i className="fa fa-map-marker"></i>
        <h3>our address</h3>
        <p>pakistan, punjab-veharu - 61100</p>
    </div>

</div>

</section>

<section className="contact" id="contact">

<h1 className="heading"> <h2>Contact us</h2> </h1>

<form action="">

    <div className="inputBox">
        <input type="text" placeholder="name"/>
        <input type="email" placeholder="email" alt=''/>
    </div>

    <div className="inputBox">
        <input type="number" placeholder="number" alt=''/>
        <input type="text" placeholder="subject" alt=''/>
    </div>

    <textarea placeholder="message" name="" id="" cols="30" rows="10"></textarea>

    <input type="submit" value="send message" className="btn" alt=''/>

</form>

</section>


        
        </>
)}
export default Contact;
