
// import './Admin1.css'
// import './Admin.css';
import { useEffect } from "react";
function Admin(){
    let adminData = '';

    const getUserDetail = () => {
      if (localStorage.getItem('admin')) {
        adminData = JSON.parse(localStorage.getItem('admin'));
        document.getElementById('adminloginfo').innerText = adminData.name + adminData.lastName;
      }
    };
  
    useEffect(() => {
      getUserDetail();
      // getCartDetail()
      document.getElementById('adminlogout').onclick = () => {
        localStorage.clear();
       window.location.replace('/');
      };
    }, []);
    return(
        <>
        

    <div className="main-content">
      

        <main>
            <div className="cards">
                <div className="card-single">
                    <div>
                        <h1>14</h1>
                        <span>Customers</span>
                    </div>
                    <div>
                        <span className="las la-users"></span>
                    </div>
                </div>

                <div className="card-single">
                    <div>
                        <h1>20</h1>
                        <span>Orders</span>
                    </div>
                    <div>
                        <span className="las la-shopping-bag"></span>
                    </div>
                </div>

                <div className="card-single">
                    <div>
                        <h1>$6k</h1>
                        <span>Income</span>
                    </div>
                    <div>
                        <span className="lab la-google-wallet"></span>
                    </div>
                </div>
                <div className="card-single">
                    <div>
                        <h1>$6k</h1>
                        <span>Income</span>
                    </div>
                    <div>
                        <span className="lab la-google-wallet"></span>
                    </div>
                </div>
            </div>

            <div className="recent-grid">
                <div className="projects">
                    <div className="card">
                        <div className="card-header">
                            <h3>Recent Orders</h3>
                            <button onclick = "window.location.to='./admin1.html';">See all <span className="las la-arrow-right"> 
                            </span></button>

                        </div>

                        <div className="card-body">
                            <div className="table-responsive">
                                <table width="100%">
                                    <thead>
                                        <tr>
                                            <td>Order Name</td>
                                            <td>Catagorie</td>
                                            <td>Status</td>
                                        </tr>
                                    </thead>
                                    <tbody id="bord_order">
                                        
                                       
                                        
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="customers">
                    <div className="card">
                        <div className="card-header">
                            <h3>New Customer</h3>
                            <button onclick = "window.location.to='./admin_customer.html';">See all <span className="las la-arrow-right"> 
                            </span></button>

                        </div>

                        <div className="card-body" id="dash_customer">
                        
                        </div>

                    </div>

                </div>
            </div>



        </main>
    </div>
        </>
    )

};
export default Admin;