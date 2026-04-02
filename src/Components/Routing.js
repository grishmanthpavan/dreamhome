import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import House from './House'
import Dashboard from './Admin/Dashboard'
import AddHouse from './Admin/AddHouse'
import ViewHouse from './Admin/ViewHouse'
import AdminLogin from './Admin/AdminLogin'
import HouseDetails from './HouseDetails'
import NoPage from './NoPage'
import AddReview from './Admin/AddReview'
import ViewReview from './Admin/ViewReview'
import SendBooking from './SendBooking'
import ViewBookings from './Admin/ViewBookings'
import Welcome from './Admin/Welcome'
import PurchasePage from './PuchasePage'
import LoginPage from './LoginPage'


const Routing = () => {
  return (
    <Routes>
        <Route path='/' Component={Home} />
        <Route path='/login' Component={LoginPage} />
        <Route path='/about' Component={About} />
        <Route path='/house'  Component={House} />
        <Route path='/houseDetails/:id' Component={HouseDetails} />
        <Route path='/addreview/:houseId' Component={AddReview} />
        <Route path='/viewreview/:houseId' Component={ViewReview} />
        <Route path='/contact' Component={Contact} />
        <Route path='/booking/:houseId' Component={SendBooking} />
        <Route path='/purchase/:id' Component={PurchasePage} />

        <Route path='/admin'  Component={AdminLogin} />
        <Route path='/dashboard' Component={Dashboard} >
        <Route path='' Component={Welcome} />
          <Route path='addhouse' Component={AddHouse} />
          <Route path='viewhouse' Component={ViewHouse} />
          <Route path='viewbookings' Component={ViewBookings} />
        </Route>

        <Route path='*' Component={NoPage} />
    </Routes>
  )
}

export default Routing