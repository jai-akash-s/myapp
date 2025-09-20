
import './App.css';
import {BrowserRouter,Link,Routes,Route,} from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home';
import About from './pages/About';
import Register from './pages/Register';
import Contact from './pages/Contact';



function App() {
  return (
    <div>
  <BrowserRouter>
    {/*Navbar*/}
    <center><h1>Bannari Amman Institute Of Technology</h1></center>
    <nav>
      <ul style={{liststyle: 'none',display:'flex',gap: '20px',justifycontent:'center'}}>
      <li><Link to='/'>Home</Link></li>
      <li><Link  to='/about'> About</Link></li>
      <li><Link  to='/register'>Register</Link></li>
      <li><Link  to='/contact'>Contact</Link></li>
         </ul>
    </nav>
 
        {/* Route Configuration */}
        <Routes>
          <Route path='/' element= {<Home/>}/>
          <Route path='/about' element= {<About/>}/>
          <Route path='/register' element= {<Register/>}/>
          <Route path='/contact' element= {<Contact/>}/>
        </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
