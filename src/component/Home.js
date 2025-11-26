
import './home.css';
import '../Admin/Admin.css'
import {Link} from 'react-router-dom';
import {React ,useState,useEffect} from 'react';



//     var swiper = new swiper(".books-slider", {
//         loop:true,
//         centeredSlides: true,
//         autoplay: {
//             delay:9500,
//             disableOnInteraction:false,
//         },
//         breakpoints: {
//           0: {
//             slidesPerView: 1,
            
//           },
//           768: {
//             slidesPerView: 2,
            
//           },
//           1024: {
//             slidesPerView: 3,
            
//           },
//         },
//       });
    
 
function Home(){
    const slides = document.querySelectorAll('.home .slides-container .slide');
    const [index, setIndex] = useState(0);
  
    const next = () => {
      slides[index].classList.remove('active');
      setIndex((index + 1) % slides.length);
      slides[index].classList.add('active');
    };
  
    const prev = () => {
      slides[index].classList.remove('active');
      setIndex((index - 1 + slides.length) % slides.length);
      slides[index].classList.add('active');
    };
    const countDate = new Date('May 1, 2023 00:00:00').getTime();

    const [timeLeft, setTimeLeft] = useState({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  
    useEffect(() => {
      const interval = setInterval(() => {
        let now = new Date().getTime();
        let gap = countDate - now;
  
        let second = 2000;
        let minute = second * 60;
        let hour = minute * 60;
        let day = hour * 24;
  
        let d = Math.floor(gap / day);
        let h = Math.floor((gap % day) / hour);
        let m = Math.floor((gap % hour) / minute);
        let s = Math.floor((gap % minute) / second);
  
        setTimeLeft({
          days: d,
          hours: h,
          minutes: m,
          seconds: s,
        });
      }, 1000,
      getAllProducts());
  
      return () => clearInterval(interval);
    }, [countDate]);
    const [products, setProducts] = useState([]);
  
    // useEffect(() => {
    //   getAllProducts();
    // }, []);
  
    const getAllProducts = async () => {
      const res = await fetch('http://localhost:5000/api/getAllProducts', { method: 'GET' });
      const products = await res.json();
      setProducts(products);
    };
    return(
        <>
     
    <section className="home">
    
     <div className="slides-container">
    
            <div className="slide active">
                <div className="content">
                    <h3>Product For Tunel farming</h3>
                    <h4>Trusted Product</h4>
                    <span>10% certified organic mix. It involves constructing tunnels like Greenhouses i.e. hut-like</span>
                    <Link to="#" className="btn">shop now</Link>
                </div>
                <div className="image" >
                    <img src="images/spray1.png" alt=""/>
                </div>
            </div>
    
            <div className="slide">
                <div className="content">
                    <h3>Product For Tunel farming</h3>
                    <h3>Trusted Product</h3>
                    <span>10% certified organic mix. It involves constructing tunnels like Greenhouses i.e. hut-like</span>
                    <Link to="#" className="btn">shop now</Link>
                </div>
                <div className="image">
                    <img src="images/spray2.png" alt=""/>
                </div>
            </div>
    
            <div className="slide">
                <div className="content">
                    <h3>Product For Tunel farming</h3>
                    <h3>Trusted Product</h3>
                    <span>10% certified organic mix. It involves constructing tunnels like Greenhouses i.e. hut-like</span>
                    <Link to="#" className="btn">shop now</Link>
                </div>
                <div className="image">
                    <img src="images/spray3.png" alt=""/>
                </div>
            </div>
    
        </div>
        <div id="next-slide" class="fa fa-angle-right" onclick={next}></div>
    <div id="prev-slide" class="fa fa-angle-left" onclick={prev}></div>
             
    </section>

    
    
    {/* <!-- icon starts --> */}
    <section className="icons-container" >
        
        <div className="icons">
            <i className="fa fa-plane"></i>
            <div className="content">
                <h3>free shipping</h3>
                <p>order only 500</p>
            </div>
        </div>
    
        <div className="icons">
            <i className="fa fa-lock"></i>
            <div className="content">
                <h3>Secure payment</h3>
                <p>100% secure</p>
            </div>
        </div>
    
        <div className="icons">
            <i className="fa fa-backward"></i>
            <div className="content">
                <h3>easy return</h3>
                <p>10 days return</p>
            </div>
        </div>
    
        <div className="icons">
            <i className="fa fa-support"></i>
            <div className="content">
                <h3>24/7 support</h3>
                <p>call any time</p>
            </div>
        </div>
    </section>
    {/* <!-- icon ends --> */}
    
    
    <section id="#product1" className="section-p1 product1" >
        <div className="featured-nav">
            <h2 >Fearured <span> Products </span></h2>
        <div id="select-btn">
            <Link to="#" className="btnn">Fertilizer</Link>
            <Link to="#" className="btnn">Seeds</Link>
        </div>
        </div>
        <div className="box-container" id="products">
        <div class="box-container"  id="products">
        {products.map(item => {
          if (item.P_id === 'featured') {
            const img = item.P_images.slice('12');

            return (
              <div className="box" key={item._id}>
                <span className="discount">-{item.P_discount}%</span>
                <div className="icons">
                  <Link to="#" className="fa fa-heart"></Link>
                  <Link to="#" className="fa fa-share"></Link>
                  <Link to={`/productdetail?id=${item._id}`} className="fa fa-eye"></Link>
                </div>
                <img src={`images/${img}`} alt="" />
                <h3>{item.P_name}</h3>
                <div className="stars">
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star-half-alt"></i>
                </div>
                <div className="price">Rs {item.P_price} <span> </span> </div>
                <Link to="#" className="btn add-to-cart" data-name="Product 2" data-price="20">add to cart</Link>
              </div>
            );
          } else {
            return null;
          }
        })}
      </div>
        </div>
    </section>
    
    <section className="banner-container">
    
        <div className="banner" >
            <img src="images/banner1.jpg" alt=""/>
            <div className="content">
                <h3>special offer</h3>
                <p>upto 45% off</p>
                <Link to="#" className="btn">check out</Link>
            </div>
        </div>
    
        <div className="banner" >
            <img src="images/banner2.jpg" alt=""/>
            <div className="content">
                <h3>limited offer</h3>
                <p>upto 50% off</p>
                <Link to="#" className="btn">check out</Link>
            </div>
        </div>
    
    </section>
    
    
    <section id="banner" className="section-m1">
        <h4 className="sale1">New Arrivals</h4>
        <h2 className="sale2">up to <span> 70% off </span>  - All of of new stock</h2>
        <Link to="#" className="btn">Explore More</Link>
    </section>
     
    <section id="product1" className="section-p1 product1" >
        <h2 >New Arrivals</h2>
        <p >Get the Best One From Here</p>
        <div className="box-container" id="product">
    
        </div>
    
    </section>
    
    
    <section className="deal" id="deal" >
    
        <div className="content">
    
            <h3 className="title">deal of the day</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam possimus voluptates commodi laudantium! Doloribus sint voluptatibus quaerat sequi suscipit nulla?</p>
    
            <div className="count-down">
                <div className="box">
                    <h3 id="day">{timeLeft.days}</h3>
                    <span>day</span>
                </div>
                <div className="box">
                    <h3 id="hour">{timeLeft.hours}</h3>
                    <span>hour</span>
                </div>
                <div className="box">
                    <h3 id="minute">{timeLeft.minutes}</h3>
                    <span>minute</span>
                </div>
                <div className="box">
                    <h3 id="second">{timeLeft.seconds}</h3>
                    <span>second</span>
                </div>
            </div>
    
            <Link to="#" className="btn">check the deal</Link>
    
        </div>
    
    </section>
       
    {/* <!-- category section starts  --> */}
    
    <section className="select-category" id="select-category" >
    
        <h1 className="heading">shop by <span>category</span></h1>
    
        <div className="box-container">
    
            <div className="box">
                <h3>Fertilizer</h3>
                <p>upto 50% off</p>
                <img src="images/spray1.png" alt=""/>
                <Link to="#" className="btn">shop now</Link>
            </div>
            <div className="box">
                <h3>pestisides</h3>
                <p>upto 44% off</p>
                <img src="images/spray2.png" alt=""/>
                <Link to="#" className="btn">shop now</Link>
            </div>
            <div className="box">
                <h3>seeds</h3>
                <p>upto 35% off</p>
                <img src="images/spray3.png" alt=""/>
                <Link to="#" className="btn">shop now</Link>
            </div>
            <div className="box">
                <h3>spray</h3>
                <p>upto 12% off</p>
                <img src="images/spray1.png" alt=""/>
                <Link to="#" className="btn">shop now</Link>
            </div>
    
        </div>
    
    </section>
    
    {/* <!-- category section ends --> */}
     
    
    </>
)};
export default Home;


