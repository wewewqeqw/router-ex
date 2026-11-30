
import './App.css'
import { Routes,Route } from 'react-router-dom'
import About from './pages/About'
import Company from './pages/Company'
import Home from './pages/Home'
import Notfound from './pages/Notfound'
import AboutDetail from '../pages/AboutDetail'
import CompanyDetail from '../pages/CompanyDetail'

const App = () => {
  return (
    <div>
      <h1>라우터 실습</h1>
      <nav className='nav'>
        <navLink to="/">홈</navLink>
        <navLink to="/about">소개</navLink>
        <navLink to="/company">회사</navLink>
        <navLink to="/contact">연락처</navLink>
      </nav>
      <Routes>
        <Route path='/'element={<Home/>}/>      
        <Route path='/about'element={<About/>}/>      
        <Route path='/about/:id'element={<AboutDetail/>}/>      
        <Route path='/company'element={<Company/>}/>      
        <Route path='/CompanyDetail:id'element={<CompanyDetail/>}/>      
        <Route path='/contact'element={<Contact/>}/>      
        <Route path='*' element={<Notfound/>}/>      
        </Routes>
    </div>
  )
}

export default App