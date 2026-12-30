import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './Navigation';
import Home from './Pages/Home/Home';
import Reminder from './Pages/Reminder/Reminder';
import UserProfile from './Pages/UserProfile/Profile';
import SignUp from './Pages/UserProfile/SignUp';
import Login from './Pages/UserProfile/Login';
import './App.css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />}> </Route>
          <Route path="/reminder" element={<Reminder />}></Route>
          <Route path="/userProfile" element={<UserProfile />}></Route>
          <Route path="/signup" element={<SignUp />}></Route>
          <Route path='login' element={<Login />}></Route>
        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
