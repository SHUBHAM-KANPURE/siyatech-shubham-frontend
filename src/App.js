import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import IndexPage from './views/IndexPage';
import Signup from './views/Signup';
import Signin from './views/Signin';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<IndexPage />} ></Route>
          <Route path='/signup' element={<Signup />} ></Route>
          <Route path='/signin' element={<Signin />} ></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
