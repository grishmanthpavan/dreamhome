import React, { useState } from 'react'

const SendEnquiry = () => {
    const [details, setDetails] = useState({ name:'', mobile:'', email:'' })
    const changeData = (e)=>{
      console.log(e.target.name , e.target.value);
      setDetails({... details, [e.target.name]: e.target.value})
      
    }
    const submitHandler = (e) =>{
      console.log(details);
      e.preventDefault()

      const nameError = document.getElementById('nameError')
      const mobileError = document.getElementById('mobileError')
      const emailError = document.getElementById('emailError')

      const alphaExp = /^[a-z,A-Z\s]+$/
      const numExp = /^[0-9\s]+$/
      const emailExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

      const{name, mobile, email} = details

      if(name === ''){
        nameError.textContent = `Name is Mandatory`
      }
      else{
          if(name.match(alphaExp)){
            nameError.textContent = ``
          }
          else{
            nameError.textContent = `Name should be contains only alphabets`
          }
      }

      if(mobile === ''){
        mobileError.textContent = 'Mobile Number is Mandatory'
      }
      else{
        if(mobile.match(numExp)){
          if(mobile.length === 10){
            mobileError.textContent = ``
          }
          else{
            mobileError.textContent = `Mobile Number should be 10 digits`
          }
        }
        else{
          mobileError.textContent = `Mobile Number should be only numbers `
        }
      }

       
        if(email === ''){
          emailError.textContent = `email is Mandatory`
        }
        else{
          if(email.match(emailExp)){
            emailError.textContent = ``
          }
          else{
            emailError.textContent = `email is invalid`
          }
        }


    }


    return (
    <form onSubmit={submitHandler}>
        <input type='text' name='name' placeholder='Enter Name' onChange={changeData} className='form-control mb-3' />
        <p id='nameError'></p>
          <input type='number' name='mobile' placeholder='Mobile Number' onChange={changeData} className=' form-control mb-3' />
          <p id='mobileError'></p>
            <input type='text' name='email' placeholder='Enter email' onChange={changeData} className=' form-control mb-3' />
            <p id='emailError'></p>
              <input type='submit'  className=' form-control mb-3' />
    </form>
  )
}

export default SendEnquiry
