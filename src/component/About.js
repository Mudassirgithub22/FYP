import { Link } from "react-router-dom";
import './about.css';
import './home.css';

function about(){
       return(
<>

{/* <!-- header section ends --> */}

<div className="heading">
<h1>about us</h1>
<p> <Link to="/Home">Home/</Link> About </p>
</div>

<section className="about">

<div className="image">
<img src="images/ag1.png" alt=""/>
</div>

<div className="content">
<span>welcome to our shop</span>
<h3>fresh and organic groceries</h3>
<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae vel sequi nostrum quae nobis non quaerat nisi voluptatibus recusandae reprehenderit tempore eligendi, eum quibusdam perferendis dicta, incidunt dolores nemo ex.</p>
<p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quidem cumque molestiae blanditiis deleniti aspernatur, ab tempora quisquam sapiente commodi hic.</p>
<Link to="#" className="btn">read more</Link>
</div>

</section>



</>
       );
}
export default about;
