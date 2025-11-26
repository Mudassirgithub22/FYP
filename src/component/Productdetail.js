
import { Link } from "react-router-dom";
import { useEffect } from "react";
import './Productdetail.css';

const YourComponent = () => {
    useEffect(() => {
      getProductDetail();
    }, []);
  
    const getProductDetail = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const pid = urlParams.get('id');
  
      const products = JSON.parse(localStorage.getItem('product'));
  
      products.forEach((item, index) => {
        if (pid === item._id) {
          var img = item.P_images.slice('12');
  
          document.getElementById('pname').innerText = item.P_name;
          document.getElementById('pprice').innerText = item.P_price;
          document.getElementById('product_detail').innerText = item.P_detail;
          document.getElementById('product_desc').innerText = item.P_detail;
          document.getElementById('MainImg').src = "images/" + img;
        }
      });
    };
    return(
        <>
        <div className="Yourcomponent">
        <h1>Product Details</h1>
        <p> <Link to="/">home</Link> Product </p>
    </div>


    <section className="section-p1" id="prodetail1">

        <form enctype="multipart/form-data" id="addcart">

            <div className="single-pro-image">
                
                <img src="" width="100%" height="310px" id="MainImg" alt=""/>

                <div className="small-img-group">
                    <div className="small-img-col">
                        <img src="images/spray1.png" width="100%" className="small-img" alt=""/>
                    </div>
                    <div className="small-img-col">
                        <img src="images/spray3.png" width="100%" className="small-img" alt=""/>
                    </div>
                    <div className="small-img-col">
                        <img src="images/spray2.png" width="100%" className="small-img" alt=""/>
                    </div>
                    <div className="small-img-col">
                        <img src="images/spray1.png" width="100%" className="small-img" alt=""/>
                    </div>
                </div>
            </div>

            <div className="single-pro-details">
                <h4 id="pname">Seed Fertilizer</h4>
                <h2 id="pprice">.</h2>
                <h5>Product Details</h5>
                <span id="product_detail">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolorem sapiente repellat modi eaque, cum laborum atque explicabo saepe velit sequi illum omnis neque nam quam soluta. Vero ex rerum nemo, consequuntur animi doloremque eveniet nostrum nulla atque, nesciunt eos minus!
                </span>
                <h5>Avaiable Options</h5>
                <select name="size" id="psize" required>
                    <option selected hidden value=""> Select Size</option>
                    <option value="xl"> XL Size</option>
                    <option value="large"> large Size</option>
                    <option value="medium"> Medium Siza</option>
                    <option value="small"> Small Size</option>
                </select>
                <input type="number" value="1" max="100" min="1" name="" id="pquantity" onKeyPress="if(this.value.length==2) return false;"/>
                <button type="submit" className="normal"  readonly>Add To Cart</button>

                <button onclick = "window.location.to='./conform_order.html';" className="normal buynow"  readonly>Buy Now</button>
                
            </div>

        </form>


    </section>


    <section className="desc" id="descreption">
            <div className="head">Description
            </div>
            <hr></hr>
            <div className="body">
                <p id="product_desc">
                    Online Agriculture Product Store is an online store that contains all the product that is required in farming and in agriculture.
                 This project will fulfill all aspects of agriculture such as farming seeds, pesticides, fertilizer and hybrid seeds. </p>
                 The main purpose to build this store is to facilitate farmer to buy seeds, pesticides and fertilizers from anywhere through internet connectivity.
                 This project will fulfill all aspects of agriculture such as farming seeds, pesticides, fertilizer and hybrid seeds. 
                 The main purpose to build this store is to facilitate farmer to buy seeds, pesticides and fertilizers from anywhere through internet connectivity.
                
            </div>
        
            
    </section>

    <section className="review-section">
        <h1 className="section-title">whats our <span>customer</span> says about us</h1>
        <div className="review-container">
            <div className="review-card">
                <div className="user-dp" data-rating="4.9"><img src="images/user.png" alt=""/></div>
                <h2 className="review-title">Best Quality More then my expectation</h2>
                <p className="review">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus nisi enim aspernatur molestias excepturi quae molestiae sed Link neque sapiente.</p>
            </div>

            <div className="review-card">
                <div className="user-dp" data-rating="4.9"><img src="images/user.png" alt=""/></div>
                <h2 className="review-title">the Best seller ever for me</h2>
                <p className="review">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus nisi enim aspernatur molestias excepturi quae molestiae sed Link neque sapiente.</p>
            </div>

            <div className="review-card">
                <div className="user-dp" data-rating="4.9"><img src="images/user.png" alt=""/></div>
                <h2 className="review-title">reach the delivery on time best review</h2>
                <p className="review">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus nisi enim aspernatur molestias excepturi quae molestiae sed Link neque sapiente.</p>
            </div>

            <div className="review-card">
                <div className="user-dp" data-rating="4.9"><img src="images/user.png" alt=""/></div>
                <h2 className="review-title">Best Quality More then my expectation</h2>
                <p className="review">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus nisi enim aspernatur molestias excepturi quae molestiae sed Link neque sapiente.</p>
            </div>
        </div>
    </section>


    
    <section className="add-review-section" id="add-review-section">
        <h1 className="section-title">Add Link review</h1>
        <input type="text" className="review-headline" placeholder="Review Headline"/>
        <textarea className="review-field" placeholder="review"></textarea>
        <p className="rating-text"> how much you like the product</p>
        <div className="star" id="star">
            <i className="fa fa-star rating-star"></i>
            <i className="fa fa-star rating-star"></i>
            <i className="fa fa-star rating-star"></i>
            <i className="fa fa-star rating-star"></i>
        </div>
        <button className="add-review-btn"> Add Review</button>
    </section>







    <section id="product1" className="section-p1 product1">
        <h2 >Releated Products</h2>
        <div className="box-container">
    
            <div className="box">
                <span className="discount">-33%</span>
                <div className="icons">
                    <Link to="#" className="fa fa-heart"></Link>
                    <Link to="#" className="fa fa-share"></Link>
                    <Link to="#" className="fa fa-eye"></Link>
                </div>
                <img src="images/spray3.png" alt=""/>
                <h3>pestiside spray</h3>
                <div className="stars">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star-half-alt"></i>
                </div>
                <div className="price"> $10.50 <span> $13.20 </span> </div>
                <Link to="#" className="btn">add to cart</Link>
            </div>
    
    
            <div className="box">
                <span className="discount">-33%</span>
                <div className="icons">
                    <Link to="#" className="fa fa-heart"></Link>
                    <Link to="#" className="fa fa-share"></Link>
                    <Link to="#" className="fa fa-eye"></Link>
                </div>
                <img src="images/spray2.png" alt=""/>
                <h3>pestiside spray</h3>
                <div className="stars">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star-half-alt"></i>
                </div>
                <div className="price"> $10.50 <span> $13.20 </span> </div>
                <Link to="#" className="btn">add to cart</Link>
            </div>
    
            <div className="box">
                <span className="discount">-33%</span>
                <div className="icons">
                    <Link to="#" className="fa fa-heart"></Link>
                    <Link to="#" className="fa fa-share"></Link>
                    <Link to="#" className="fa fa-eye"></Link>
                </div>
                <img src="images/spray1.png" alt=""/>
                <h3>pestiside spray</h3>
                <div className="stars">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star-half-alt"></i>
                </div>
                <div className="price"> $10.50 <span> $13.20 </span> </div>
                <Link to="#" className="btn">add to cart</Link>
            </div>
    
            <div className="box">
                <span className="discount">-33%</span>
                <div className="icons">
                    <Link to="#" className="fa fa-heart"></Link>
                    <Link to="#" className="fa fa-share"></Link>
                    <Link to="#" className="fa fa-eye"></Link>
                </div>
                <img src="images/spray3.png" alt=""/>
                <h3>pestiside spray</h3>
                <div className="stars">
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star-half-alt"></i>
                </div>
                <div className="price"> $10.50 <span> $13.20 </span> </div>
                <Link to="#" className="btn">add to cart</Link>
            </div>
    
            
    
            
        </div>
    
    </section>
        </>
    )};
export default YourComponent;