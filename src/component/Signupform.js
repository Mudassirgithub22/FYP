import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './signup.css';


    const YourComponent =()=>{
       
       
        const navigate=useNavigate()
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [dob, setDob] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [gender, setGender] = useState('');
    const [country, setCountry] = useState('');
  
      // POST request using fetch()
     fetch("http://localhost:5000/api/addUser", {
       
        
        method: "POST",
  
        // Adding body or contents to send
        body: JSON.stringify({
          name: firstName,
          lastName: lastName,
          email: email,
          password: password,
          phone: phone,
          gender: gender,
          country: country,
          dob: dob
        }),
  
        // Adding headers to the request
        headers: {
          "Content-type": "application/json; charset=UTF-8"
        }
      }).then(async (res) => {
        const data = await res.json();
        localStorage.setItem("data", JSON.stringify(data.user));
  
        setFirstName('');
        setLastName('');
        setEmail('');
        setPassword('');
        setPhone('');
        setGender('');
        setCountry('');
        setDob('');
  
        // alert('user added successfully');
        navigate.replace('/');
      }).catch((error) => {
        console.log(error);
      });

    return(
        <>
     <div  className="outerbody">  
<div className="sign_up">
        <h2>SIGNUP FORM</h2>
        <div className="sign_up_inner">
            <form enctype="multipart/form-data" id="adduser">

                <div className="input_name">
                   <i className="fa fa-user"></i>
                    <input type="text" placeholder="First Name" name="fname" id="fname" required className="name" alt=""/>
                    <span>
                        <i className="fa fa-user"></i>
                    <input type="text" placeholder="Last Name" name="lname" id="lname" required className="name"alt=""/>
                    </span>
                </div>

                <div className="input_name">
                    <i className="fa fa-envelope email"></i>
                     <input type="email" placeholder="Enter Email" name="email" id="email" required className="email_name"alt=""/>
                 </div>

                 <div className="input_name">
                    <i className="fa fa-envelope email"></i>
                     <input type="date" required className="email_name" id="dob" name="dob"alt=""/>
                 </div>
                 

                 <div className="input_name">
                    <i className="fa fa-lock lock"></i>
                     <input type="password" placeholder="Password" name="password" id="password" required className="email_name"alt=""/>
                 </div>

                 <div className="input_name">
                    <i className="fa fa-phone lock"></i>
                     <input type="number" placeholder="Phone Number" name="password" id="phoneNo" required className="email_name" onKeyPress="if(this.value.length==11) return false;" alt=""/>
                 </div>

                 <div className="input_name">
                     <input type="radio" className="radio_text" name="gender" id="gender" value="Male"alt=""/>
                     <label> Male</label>

                     <input type="radio" className="radio_text" name="gender" id="gender" value="Female"alt=""/>
                     <label> Female</label>
                 </div>

                 <div className="input_name">
                    <select className="country" value=""  id="country">
                        <option selected hidden value="">Select Link country</option>
                        <option >Pakistan</option>
                        <option >England</option>
                        <option >india</option>
                        <option >America</option>
                    </select>
                    <div className="arrow"></div>
                </div>

                <div className="input_name">
                    <input type="checkbox" id="cb" required className="check_box" alt=""/>
                    <label for="cb" className="check_lb">I accept all terms and conditions</label>
                </div>

                <div className="input_name">
                    <button type="submit" className="sign_button"  readonly> SignUp Now</button>
                </div>

            </form>
        </div>
        
        <div className="input_name">
            <label className="already_acc">Already have an account? <Link to="/">Go to Main page to Login</Link></label>
        </div>
    </div>
    </div> 
        </>

    )};

    export default YourComponent;
