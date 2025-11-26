import './Admin.css';

const header=()=>{
    return(
        <>
          <header>
            <h2>
                <label for="nav-toggle">
                    <span className="las la-bars" id="icon"></span>
                </label>
                Dashboard
            </h2>

            <div className="search-wrapper">
                <span className="las la-search"></span>
                <input type="search" placeholder="search here" alt=""/>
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
        </>
    )
}
export default header;