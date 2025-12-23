import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

export default function ProtectedLayout() {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="min-h-screen bg-wedding-off-white font-sans">
            <Navbar />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet />
            </main>
            <footer className="bg-white border-t border-gray-200 mt-12 py-8">
                <div className="max-w-7xl mx-auto px-4 text-center text-gray-500">
                    <p className="font-serif text-lg text-wedding-gold mb-2">Isaac & Sthe</p>
                    <p className="text-sm">25 de Outubro de 2025 • Recife, PE</p>
                </div>
            </footer>
        </div>
    );
}
