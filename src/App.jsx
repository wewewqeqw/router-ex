
import './App.css'
import { Routes,Route,NavLink} from 'react-router-dom'
import About from './pages/About'
import Company from './pages/Company'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import AboutDetail from './pages/AboutDetail'
import Contact from './pages/Contact'
import CompanyDetail from './pages/CompanyDetail'

function App() {

  return (
    <div>
      <h1>라우터 실습</h1>
      <nav className='nav'>
        <NavLink to="/">홈</NavLink>
        <NavLink to="/about">소개</NavLink>
        <NavLink to="/company">회사</NavLink>
        <NavLink to="/contact">연락처</NavLink>
      </nav>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/about/:id' element={<AboutDetail/>}/>
        <Route path='/company' element={<Company/>}/>
        <Route path='/company/:id' element={<CompanyDetail/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </div>
  )
}

export default App