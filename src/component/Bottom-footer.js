import { Link } from "react-router-dom";

import './home.css';
function Footer()  {
    return (
        <>
        <section className="newsletter" data-aos="fade-up-right">
        
        <h3>Stay Updated</h3>
        <h4>Amet lorem at rebum amet dolores. Elitr lorem dolor sed amet diam labore at justo ipsum eirmod duo labore labore.</h4>

        <form action="">
            <input className="box" type="email" placeholder="enter your email" alt=""/>
            <input type="submit" value="subscribe" className="btn" alt=""/>
        </form>

</section>
      <section className="footer">
        <div className="box-container">
          <div className="box1">
            <h2><i className="fa fa-shopping-basket"></i>Fertilizer</h2>
            <h4>Contact Information</h4>
            <p><strong>Address: </strong> Vehari Punjab Pakistan</p>
            <p><strong>Phone: </strong> +92 300-0000000 /(+92) 300-0000000</p>
            <p><strong>Hours: </strong> 10:00 - 18:00, Mon - Sat</p>
          </div>
  
          <div className="box">
            <h3>quick links</h3>
            <Link to="home.html"> <i className="fa fa-arrow-right"></i> home</Link>
            <Link to="shop.html"> <i className="fa fa-arrow-right"></i> shop</Link>
            <Link to="about.html"> <i className="fa fa-arrow-right"></i> about</Link>
            <Link to="blog.html"> <i className="fa fa-arrow-right"></i> blog</Link>
            <Link to="contact.html"> <i className="fa fa-arrow-right"></i> contact</Link>
          </div>
  
          <div className="box">
            <h3>extra links</h3>
            <Link to="#"> <i className="fa fa-arrow-right"></i> my account </Link>
            <Link to="#"> <i className="fa fa-arrow-right"></i> my favorite </Link>
            <Link to="#"> <i className="fa fa-arrow-right"></i> my wishlist </Link>
            <Link to="#"> <i className="fa fa-arrow-right"></i> terms or use </Link>
          </div>
  
          <div className="box">
            <h3>follow us</h3>
            <Link to="#"> <i className="fa fa-facebook-f"></i> facebook </Link>
            <Link to="#"> <i className="fa fa-twitter"></i> twitter </Link>
            <Link to="#"> <i className="fa fa-instagram"></i> instagram </Link>
            <Link to="#"> <i className="fa fa-pinterest"></i> pinterest </Link>
          </div>
        </div>
      </section>
  
      <section className="credit">Created by Iftikhar Hameed | Mudassir Tahir | All rights reserved!</section>
      </>
    )};
 
  export default Footer;
  