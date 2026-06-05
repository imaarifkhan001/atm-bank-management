import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Public Pages
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';

// Protected Pages
import Dashboard from '../pages/Dashboard';
import Deposit from '../pages/Deposit';
import Withdraw from '../pages/Withdraw';
import FastCash from '../pages/FastCash';
import Transfer from '../pages/Transfer';
import MiniStatement from '../pages/MiniStatement';
import BalanceEnquiry from '../pages/BalanceEnquiry';
import ChangePin from '../pages/ChangePin';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';

// Wrappers
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../components/DashboardLayout';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Banking Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="deposit" element={<Deposit />} />
        <Route path="withdraw" element={<Withdraw />} />
        <Route path="fast-cash" element={<FastCash />} />
        <Route path="transfer" element={<Transfer />} />
        <Route path="statement" element={<MiniStatement />} />
        <Route path="balance" element={<BalanceEnquiry />} />
        <Route path="change-pin" element={<ChangePin />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Fallback route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
