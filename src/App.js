import './App.css';

import  Contact from './component/Contact';
import  About from './component/About';
import  Home from './component/Home';
import  Cart from './component/Cart';

import  Products from './component/Products';
import  SprayProducts from './component/Sprayproduct';
import  SeedProducts from './component/Seedproducts';
import  Productdetail from './component/Productdetail';
import  Machineryproducts from './component/Machineryproducts';
import  Topheader from './component/top-header';
import  Bottomfooter from './component/Bottom-footer';
import  Signupform  from './component/Signupform';
import  Adminlogin  from './component/Admin-login';
import  Admin from './Admin/Admin';
import  Admincustomer from './Admin/Admin-customer';
import  AdminInventory from './Admin/Admin-inventory';
import  AdminAccount from './Admin/Admin-account';
import  Sidebar from './Admin/Sidebar';
import  Header from './Admin/Adminheader';
import  AddInventory from './Admin/Admin-add-invent';



import React from 'react';
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Outlet
} from "react-router-dom"


function App() {
  const AdminLayout = () => {
    return (
      <div>
        <Header/>
        <Sidebar/>
        <Outlet/>
      </div>
    );
  };
  
  const UserLayout = () => {
    return (
      <div>
        <Topheader />
        <Outlet />
        <Bottomfooter />
      </div>
    );
  };
  
  return (
    <>
    
<Router>
    <Routes>
        <Route element={<UserLayout/>}>

            <Route path='/' element={<Home/>}>
            </Route>
            <Route path='/Contact' element={<Contact/>}>
            </Route>
            <Route path='/About' element={<About/>}>
            </Route>
            <Route path='/SignupForm' element={<Signupform/>}>
            </Route>
            <Route path='/Products' element={<Products/>}>
            </Route>
            <Route path='/SprayProducts' element={<SprayProducts/>}>
            </Route>
            <Route path='/Machineryproducts' element={<Machineryproducts/>}>
            </Route>
            <Route path='/SeedProducts' element={<SeedProducts/>}>
            </Route>
            <Route path='/Productsdetail' element={<Productdetail/>}>
              </Route>
              <Route path='/Cart' element={<Cart/>}>
              </Route>
          </Route>
          <Route path='/Admin-login' element={<Adminlogin/>}>
          </Route> 

          <Route element={<AdminLayout/>}>
                <Route path='/Admin' element={<Admin/>}>
                  </Route>

                  <Route path='/AdminInventory' element={<AdminInventory/>}>
                  </Route>
                  <Route path='/AdminAccount' element={<AdminAccount/>}>
                  </Route>
                  <Route path='/AddInventory' element={<AddInventory/>}>
                  </Route>
                <Route  path='/Admincustomer' element={<Admincustomer/>}>
                  </Route>
          </Route>             
  </Routes>  
</Router>


 </>
  );
}
export default App;
