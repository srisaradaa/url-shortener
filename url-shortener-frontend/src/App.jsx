import { BrowserRouter as Router } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import LandingPage from './components/LandingPage'
import AboutPage from './components/AboutPage'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import RegisterPage from './components/RegisterPage'
import LoginPage from './components/LoginPage'
import DashboardLayout from './components/dashboard/DashboardLayout'
import RedirectPage from './components/RedirectPage'
import ErrorPage from './components/ErrorPage'
import './App.css'

function App() {

  return (
    <Router>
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
    </Router>
  )
}

export default App
