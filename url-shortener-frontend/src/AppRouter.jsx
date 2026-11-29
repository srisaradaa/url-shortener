import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'
import LandingPage from './components/LandingPage'
import AboutPage from './components/AboutPage'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import RegisterPage from './components/RegisterPage'
import LoginPage from './components/LoginPage'
import DashboardLayout from './components/dashboard/DashboardLayout'
import RedirectPage from './components/RedirectPage'
import ErrorPage from './components/ErrorPage'

const AppRouter = () => {
  return (
    <>
      <NavBar />
      <Toaster position='bottom-center' />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/login' element={<LoginPage />}></Route>
        <Route path='/dashboard' element={<DashboardLayout />} />
        <Route path="/s/:url" element={<RedirectPage />} />
        <Route path='/error' element={<ErrorPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default AppRouter

export const SubDomainRouter = () => {
  return (
    <Routes>
      <Route path='/s/:url' element={<RedirectPage />}></Route>
    </Routes>
  )
}
