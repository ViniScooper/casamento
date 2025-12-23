import { Outlet } from 'react-router-dom';

export default function PublicLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-wedding-off-white text-wedding-charcoal font-sans">
            <main className="flex-grow">
                <Outlet />
            </main>
            <footer className="py-6 text-center text-sm text-gray-500">
                <p>&copy; 2025 Casamento. Todos os direitos reservados.</p>
            </footer>
        </div>
    );
}
