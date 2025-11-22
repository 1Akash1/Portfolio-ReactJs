
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar/Navbar'
import Home from './components/navbar/Home/Home'
import About from './components/navbar/About/About'
import Skill from './components/navbar/Skill/Skill'
import Resume from './components/Resume/Resume'
import Contact from './components/Contact/Contact'

function App() {
  

  return (
    <div className='App'>
      <Navbar/>
      <Home/>
      <About/>
      <Skill/>
      <Resume/>
      <Contact/>
    </div>
  )
}

export default App
