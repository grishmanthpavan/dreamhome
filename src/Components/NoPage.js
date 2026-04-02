import React from 'react'
import errorImg from './assets/error.webp'

const NoPage = () => {
  return (
    <div className='container p-5 text-center'>
        <img src={errorImg} alt='' className='w-50'/>
    </div>
  )
}

export default NoPage