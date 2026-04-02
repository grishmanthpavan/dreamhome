import React from 'react'
import useCallApi from './CallApi'

const Welcome = () => {
  const house = useCallApi(`house`)
  const booking = useCallApi(`booking`)
  const reviews = useCallApi(`reviews`)
  return (
    <div className='container p-5 text-center'>
    <h1>Welcome to Admin Dashboard</h1>
    <div className='row'>
      <div className='col-lg-4'>
        <div className='card'>
          <div className='card-body'>
            <h1>{house.length}+</h1>
            <p>houses</p>
          </div>
        </div>
      </div>
       <div className='col-lg-4'>
        <div className='card'>
          <div className='card-body'>
            <h1>{booking.length}+</h1>
            <p>booking</p>
          </div>
        </div>
      </div>
       <div className='col-lg-4'>
        <div className='card'>
          <div className='card-body'>
            <h1>{reviews.length}+</h1>
            <p>reviews</p>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Welcome