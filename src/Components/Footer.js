import React from 'react';

const Footer = () => {
  return (
    <>
      <div className='container-fluid p-5 text-bg-dark text-center'>
        <div className='row align-items-center'>

          {/* LEFT SIDE */}
          <div className='col-lg-5'>
            <h4>
              Dream <i className="bi bi-house-heart-fill"></i>
              <span className='text-primary'>Home</span>
            </h4>

            <h5 className='mt-3'>Contact Us</h5>
            <h6>Toll Free - +91 98765 43210</h6>
            <h6>Email - support@dreamhome.com</h6>

            <h6 className='mt-3'>Connect with us</h6>

            <div className='d-flex justify-content-center mt-3 gap-3'>
              <i className="bi bi-facebook fs-4"></i>
              <i className="bi bi-youtube fs-4"></i>
              <i className="bi bi-twitter-x fs-4"></i>
              <i className="bi bi-instagram fs-4"></i>
            </div>
          </div>

          {/* VERTICAL LINE */}
          <div className='col-lg-2 d-flex justify-content-center'>
            <hr
              style={{
                width: "2px",
                height: "150px",
                backgroundColor: "white",
                border: "none"
              }}
            />
          </div>

          {/* RIGHT SIDE */}
          <div className='col-lg-5'>
            <h6>Properties in Hyderabad</h6>
            <p>
              Property in Kokapet | Property in Gachibowli | Property in Jubilee Hills | Property in Banjara Hills | Property in Madhapur
            </p>

            <h6>New Properties in Hyderabad</h6>
            <p>
              New Properties in Miyapur | New Properties in Manikonda | New Properties in Rasoolpura | New Properties in Secunderabad | New Properties in Kondapur
            </p>
          </div>

        </div>
      </div>

      {/* COPYRIGHT */}
      <div className='container-fluid text-center bg-light p-3'>
        <p className='mb-0'>
          All trademarks, logos and names are properties of their respective owners.
          All Rights Reserved. © Copyright 2026 DreamHome.
        </p>
      </div>
    </>
  );
};

export default Footer;