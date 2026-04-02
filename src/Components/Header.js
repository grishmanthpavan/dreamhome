import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  const [customer, setCustomer] = useState(null)

  useEffect(() => {
  const updateCustomer = () => {
    const data = localStorage.getItem("customer");
    if (data) {
      setCustomer(JSON.parse(data));
    } else {
      setCustomer(null);
    }
  };

  updateCustomer(); // initial load

  window.addEventListener("login", updateCustomer); 
  window.addEventListener("storage", updateCustomer); 

  return () => {
    window.removeEventListener("login", updateCustomer);
    window.removeEventListener("storage", updateCustomer);
  };
}, []);

  const handleLogout = () => {
    localStorage.removeItem("customer"); 
    setCustomer(null);
  }

  return (
    <header className='container-fluid shadow'>
      <nav className='navbar navbar-expand-lg bg-body-tertiary'>
        <div className='container-fluid'>

          <Link className='navbar-brand' to='/'>
            <strong>
              <span className='text-secondary'>Dream</span>
              <i className="bi bi-house-heart-fill"></i>
              <span className='text-primary'>Home</span>
            </strong>
          </Link>

          <button className='navbar-toggler' type='button'
            data-bs-toggle="collapse"
            data-bs-target="#myNav"
            aria-controls='myNav'
            aria-expanded="false"
            aria-label='Toggle navigation'>

            <span className='navbar-toggler-icon'></span>
          </button>

          <div className='collapse navbar-collapse' id='myNav'>
            <ul className='navbar-nav ms-auto align-items-center'>

              <li className='nav-item'>
                <Link to='/' className='nav-link active'>Home</Link>
              </li>

              <li className='nav-item'>
                <Link to='/about' className='nav-link'>About</Link>
              </li>

              <li className='nav-item'>
                <Link to='/house' className='nav-link'>House</Link>
              </li>

              <li className='nav-item'>
                <Link to='/contact' className='nav-link'>Contact</Link>
              </li>

              {!customer ? (
                <li className='nav-item ms-2'>
                  <Link to="/login" className="btn btn-secondary btn-sm">
                    Login
                  </Link>
                </li>
              ) : (
                <li className='nav-item d-flex align-items-center gap-2 ms-2'>
                  <span className="text-dark"> </span>
                  <button className="btn btn-danger btn-sm" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              )}

            </ul>
          </div>

        </div>
      </nav>
    </header>
  )
}

export default Header