import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './App.css'
import Navbar from './Components/Navbar'
import HomePage from './Pages/HomePage'
import Features from './Pages/Features'
import TrustedBrands from './Pages/TrustedBrands'
import Pricing from './Pages/Pricing'
import Blog from './Pages/Blog'
import Footer from './Components/Footer'
import Contact from './Pages/Contact'

function App() {

  return (
    <>
      <BrowserRouter>
       <Navbar />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='features' element={<Features />} />
          <Route path='trustedbrands' element={<TrustedBrands />} />
          <Route path='pricing' element={<Pricing />} />
          <Route path='blog' element={<Blog />} />
          <Route path='contact' element={<Contact />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  )
}

export default App
