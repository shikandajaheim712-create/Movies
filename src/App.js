import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Signup from './component/Signup';
import Signin from './component/Signin';
import Getmovies from './component/Getmovies';
import Addmovies from './component/Addmovies';
import Mpesapayment from './component/Mpesapayment';
function App() {
  return (
     <Router>
    <div className="App">
     <div className='App-header'>
      <h1 className=' text-danger'>Welcome to Movies site collection</h1>
    </div>
 
    {/* Linking Routes */}
    <nav className='justify-content-center'>
      <Link to='/signup' className='btn btn-outline-dark ms-2'>Sign Up</Link>
      <Link to="/signin" className='btn btn-outline-danger ms-2'>Sign in</Link>
      <Link to="/addproduct" className='btn btn-outline-warning ms-2'>Add movies</Link>
      <Link to="/" className='btn btn-outline-dark ms-2'>Get movies</Link>
      
    </nav>
    <Routes>
      <Route path='/signup' element={<Signup/>} />
      <Route path='/signin' element={<Signin/>}/>
      <Route path='/addproduct' element={<Addmovies/>}/>
      <Route path='/' element={<Getmovies/>}/>
      <Route path='/makepayment' element={<Mpesapayment/>}/>
 
    </Routes>

    </div>
    </Router>
  
  );
}

export default App;
