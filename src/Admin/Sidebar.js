import { Link } from "react-router-dom";
import './Admin.css';

const sidebar=()=>{
    return(
        <>
         <input type="checkbox" id="nav-toggle" alt=""/>
         <div className="slidebar">

        <div className="slidebar-brand">
            <h2><span className="lab la-accusoft"></span>
                <span>Admin</span></h2>
        </div>

        <div className="slidebar-menu">
            <ul>
                <li>
                    <Link to="/Admin" className="active">
                        <span className="las la-igloo"></span>
                        <span>Dashboard</span></Link>
                </li>
                <li>
                    <Link to="/Admincustomer">
                        <span className="las la-users"></span>
                        <span>Customer</span></Link>
                </li>
                <li>
                    <Link to="#">
                        <span className="las la-shopping-bag"></span>
                        <span>Orders</span></Link>
                </li>
                <li>
                    <Link to="/AdminInventory">
                        <span className="las la-receipt"></span>
                        <span>Inventory</span></Link>
                </li>
                <li>
                    <Link to="/AdminAccount">
                        <span className="las la-user-circle"></span>
                        <span>Accounts</span></Link>
                </li>
                <li>
                    <Link to="/" id="adminlogout">
                        <span className="fa fa-sign-out"></span>
                        <span>Log Out</span></Link>
                </li>
            </ul>
        </div>
    </div>
        </>
    )
}
export default sidebar;