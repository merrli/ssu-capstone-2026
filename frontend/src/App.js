import React, { createContext, useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './css/card.css';
import './index.css';
import getUserInfo from './utilities/decodeJwt.js';

import NavBar from './components/navbar.js';
import LandingPage from './components/pages/LandingPage.js';
import LoginPage from './components/pages/user/LoginPage.js';
import RegisterPage from './components/pages/user/RegisterPage.js';
import HomePage from './components/pages/user/HomePage.js';
import MatchingPage from './components/pages/user/MatchingPage.js';
//import ProfilePage from './components/pages/ProfilePage.js';
//import MatchPage from './components/pages/MatchPage.js';
//import HousingInfoPage from './components/pages/HousingInfoPage.js';

export const UserContext = createContext();

const App = () => {
  const [user, setUser] = useState();

  useEffect(() => {
    setUser(getUserInfo());
  },[]);

  return (
    <>
      <NavBar/>
      <UserContext.Provider value={user}>
        <Routes>
          <Route exact path = "/" element = {<LandingPage/>} />
          <Route path = "/login" element = {<LoginPage/>} />
          <Route path = "/register" element = {<RegisterPage/>} />
          <Route path = "/home" element = {<HomePage/>} />
          <Route path = "/match" element = {<MatchingPage/>} />
        </Routes>
      </UserContext.Provider>
    </>
  );
};




export default App;
