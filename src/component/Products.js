import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './home.css';

const YourComponent = () => {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    getAllProducts();
  }, []);

  const getAllProducts = async () => {
    const res = await fetch('http://localhost:5000/api/getAllProducts', { method: 'GET' });
    const products = await res.json();
    setProducts(products);
  };

  return (
    <div className="product1_section section-p1 product1">
        <div className="featured-nav">
            <h2 >All <span> Products </span></h2>
        <div id="select-btn">
            <Link to="/Products" className="btnn">Fertilizer</Link>
            <Link to="/Products" className="btnn">Seeds</Link>
        </div>
        </div>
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

      <div class="box-container" id="product">
        {products.map(item => {
          if (item.P_id === 'simple') {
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
  );
};

export default YourComponent;
