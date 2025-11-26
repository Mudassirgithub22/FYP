import  './signup.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';



const AdminLogin = () => {
  const navigate=useNavigate()
    const [adminEmail, setAdminEmail] = useState('');
    const [adminPassword, setAdminPassword] = useState('');

  
    const handleSubmit = async (e) => {
      e.preventDefault();
  
      // POST request using fetch()
      try {
        const response = await fetch("http://localhost:5000/api/admin", {
          // Adding method type
          method: "POST",
          // Adding body or contents to send
          body: JSON.stringify({
            email: adminEmail,
            password: adminPassword,
          }),
          // Adding headers to the request
          headers: {
            "Content-type": "application/json; charset=UTF-8",
          },
        });
        const data = await response.json();
        console.log(data);
        if (data.status) {
          localStorage.setItem("admin", JSON.stringify(data.user));
          navigate('/Admin')
        } else {
          alert('Username OR Password is incorrect');
        }
      } catch (error) {
        console.log(error);
      }
    };
  
    return (
    <div class="sign_up">
        <h2>Admin access</h2>
        <div class="sign_up_inner">
            <form  onSubmit={handleSubmit}>
    
            <div className='input_name'>
            <i className="fa fa-envelope email"></i>
            <input className="email_name" type="text" placeholder="Email"  value={adminEmail} onChange={(e)=>setAdminEmail(e.target.value)}/>
            </div>

            <div className='input_name'>
            <i className="fa fa-lock lock"></i>
            <input className="email_name" type="password" placeholder="Password" value={adminPassword}  onChange={(e)=>setAdminPassword(e.target.value)} />
            </div>
            <div className='input_name'>
            <button className="sign_button"  type="submit">Login</button>
            </div>
           </form>
       </div>
    </div>
     
    )
  };
  
  export default AdminLogin;
  


