import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'

import Home from './pages/Home'
import Tentang from './pages/Tentang'
import DetailKaryawan from './pages/DetailKaryawan'

import KaryawanLayout from './pages/Karyawan/KaryawanLayout'
import SemuaKaryawan from './pages/Karyawan/SemuaKaryawan'
import Frontend from './pages/Karyawan/Frontend'
import Backend from './pages/Karyawan/Backend'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './pages/NotFound'

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/karyawan"
                    element={<KaryawanLayout />}
                >
                    <Route
                        index
                        element={<SemuaKaryawan />}
                    />

                    <Route
                        path="frontend"
                        element={<Frontend />}
                    />

                    <Route
                        path="backend"
                        element={<Backend />}
                    />
                </Route>

                <Route
                    path="/karyawan/:id"
                    element={<DetailKaryawan />}
                />

                <Route
                    path="/tentang"
                    element={<Tentang />}
                />

                <Route
                    path="/login"
                    element={<Login />} 
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<NotFound />} 
                />

            </Routes>

        </BrowserRouter>
    )
}

export default App