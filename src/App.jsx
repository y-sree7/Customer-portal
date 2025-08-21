import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/common/Sidebar';
import Header from './components/common/Header'; 
import Dashboard from './Layout/Dashboard';
import Policy from './Pages/Policy/Policy';
import Claims from './Pages/Claims/Claims'; 
import Billing from './Pages/Billing/Billing';
import Feedback from './Pages/Feedback/Feedback';
import Quote from './Pages/Quote/Quote';
import Login from './Pages/Login/Login';


function App() {
  return (
    <Router> 
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-4">
          <Header />
          <div className="flex-1 p-4">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/policy" element={<Policy />} />
            <Route path="/claims" element={<Claims />} />
            <Route path="/billing" element={<Billing/>}/>
            <Route path="/feedback" element={<Feedback/>}/>
            <Route path="/quote" element={<Quote/>}/>  
          </Routes>
        </div>
      </div>
      </div>
    </Router>

 
  );
}

export default App;
