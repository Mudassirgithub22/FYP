
// import './Admin.css'
// import './Admin1.css'
function Admincustomer(){
    return(
            <>
    <input type="checkbox" id="nav-toggle"/>
       
        <div className="main-content_customer main-content">
       

            <main>
                <div className="main-content">
                    <header>
                        <h2>
                            <label for="nav-toggle">
                                <span className="las la-bars" id="icon"></span>
                            </label>
                            Customers
                        </h2>
            
                        <div className="search-wrapper">
                            <span className="las la-search"></span>
                            <input type="search" placeholder="search here"/>
                        </div>
            
                        
            
                        <div className="user-wrapper">
                            <div className="notification">
                                <span className="fa fa-bell" id="icon"></span>
                            </div>
                            <img src="images/poster1.jpg" width="40px" height="40px" alt=""/>
                            <div>
                                <h4 id="adminloginfo">.</h4>
                                <small>Super admin</small>
                            </div>
                            
                        </div>
                        
            
                </header>
            
                    <main className="customer_main">
                        <div className="content">
                            <p>All Customers</p><br></br>
            
                            <table>
                                <thead>
                                    <tr>
                                        <th scope="col" width="160px">Name</th>
                                        <th scope="col" width="290px">Adress</th>
                                        <th scope="col" width="120px">Phone</th>
                                        <th scope="col" width="100px">Country</th>
                                        <th scope="col" width="100px">City</th>
                                        <th scope="col" width="90px">Postal</th>
                                        
                                    </tr>
                                </thead>
            
                                
                            </table>
                        </div>
                   </main>
            
                
                </div>
            
                
            </main>

        
        </div>


            </>
        );
    }
export  default Admincustomer;
