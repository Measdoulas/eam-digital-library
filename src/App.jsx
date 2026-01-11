import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import Home from './pages/Home';
import Library from './pages/Library';
import ResourceDetail from './pages/ResourceDetail';
import SubmitResource from './pages/SubmitResource';
import ValidationDashboard from './pages/ValidationDashboard';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Protected App Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="library" element={<Library />} />
          <Route path="resource/:id" element={<ResourceDetail />} />
          <Route path="videos" element={<div className="p-4">Vidéos (En construction)</div>} />
          <Route path="theses" element={<div className="p-4">Mémoires (En construction)</div>} />
          <Route path="submit" element={<SubmitResource />} />
          <Route path="validation" element={<ValidationDashboard />} />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
