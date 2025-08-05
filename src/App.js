import Register from './views/Register';
import Login from './views/Login';
import Home from './views/Home';
import Welcome from './views/Welcome';
import Fund from './views/Fund';
import FundHistory from './views/FundHistory';
import NewHistory from './views/NewHistory';
import Navbar from './components/Navbar';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Welcome />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={
          <>
            <Navbar />
            <Home />
          </>
        } />

        <Route path='/fund/:id' element={
          <>
            <Navbar />
            <Fund />
          </>
        } />
        <Route path='/new-history/:id' element={
          <>
            <Navbar />
            <NewHistory />
          </>
        }/>
        <Route path='/fund/single/:id' element={
          <>
            <Navbar />
            <FundHistory />
          </>
        }/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
