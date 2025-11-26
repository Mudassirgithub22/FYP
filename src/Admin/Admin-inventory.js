import './Admin.css';
import { useNavigate } from 'react-router-dom';
import { useEffect,useState } from 'react';
import { Link } from 'react-router-dom';

                
            const YourComponent = () => {
                const navigate=useNavigate()
                // const navigation=()=>{
                //    window.location.href='/AddInventory';  
                // }
                const [products, setProducts] = useState([]);
              
                useEffect(() => {
                  const getAllProducts = async () => {
                    try {
                      const res = await fetch('http://localhost:5000/api/getAllProducts', { method: 'GET' });
                      const products = await res.json();
                      setProducts(products);
                    } catch (error) {
                      console.error('Error fetching products:', error);
                    }
                  };
              
                  getAllProducts();
                }, []);
              
                return (
                    <div className="main-content">
               
                  <section id="cart" className="section-p1">
                   <div className="card-header">
                    <h3>Add New Order</h3>
                 <Link to='/AddInventory '>  <button>Add Now <span className="las la-arrow-right">
                    </span></button></Link> 
                    </div>
               
                    {products.map((item) => {
                      const img = item.P_images.slice('12');
              
                      return (
                      
                     <div className='all_product_show'>
                        <div className="product_cont" key={item._id}>
                          <div className="product_show">
                            <span className="discount">{item.P_discount}</span>
                            <div className="icons">
                              <Link to={`./admin_invent_update.html?id=${item._id}`} className="fa fa-pencil"></Link>
                              {/* <Link to="#" className="fa fa-trash" id="product_delete" onClick={() => deleted(item._id)}></Link> */}
                              <Link to="/Productdetail" className="fa fa-eye"></Link>
                            </div>
                            <img src={`images/${img}`} alt="" />
                            <span className="pname">{item.P_name}</span>
                          </div>
                        </div>
                        </div>
                      );
                    
                     
                    })}
                 </section>
                   
                    </div>
                );
              };
export default YourComponent;
            
