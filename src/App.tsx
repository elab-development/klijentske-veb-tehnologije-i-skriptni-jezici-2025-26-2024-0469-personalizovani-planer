import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthProvider';
import Home from './pages/Home';
import Planners from './pages/Planners';
import Login from './pages/Login';
import MakePlanner from './pages/MakePlanner';
import Profile from './pages/Profile';

function App() {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route
              path='/'
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path='/planners'
              element={
                <ProtectedRoute>
                  <Planners />
                </ProtectedRoute>
              }
            />
            <Route path='/login' element={<Login />} />
            <Route
              path='/make-planner'
              element={
                <ProtectedRoute>
                  <MakePlanner />
                </ProtectedRoute>
              }
            />
            <Route
              path='/profile'
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </BrowserRouter>

      <ToastContainer
        autoClose={2600}
        closeOnClick
        pauseOnHover
        position='top-right'
        theme='light'
      />
    </>
  );
}

export default App;
