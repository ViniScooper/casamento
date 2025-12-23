import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userRole, setUserRole] = useState(null); // 'guest', 'admin'
    const [guestData, setGuestData] = useState(null);

    useEffect(() => {
        // Check local storage for persisted session
        const storedAuth = localStorage.getItem('wedding_auth');
        if (storedAuth) {
            const { role, data } = JSON.parse(storedAuth);
            setIsAuthenticated(true);
            setUserRole(role);
            setGuestData(data);
        }
    }, []);

    const login = async (password) => {
        try {
            const response = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ password }),
            });

            const data = await response.json();

            if (response.ok) {
                // Sucesso
                const role = data.email.includes('admin') ? 'admin' : 'guest'; // Lógica simples de role por email ou outro campo se tiver
                const authData = { role, data };

                setIsAuthenticated(true);
                setUserRole(role);
                setGuestData(data);
                localStorage.setItem('wedding_auth', JSON.stringify(authData));
                return { success: true };
            } else {
                // Erro da API
                return { success: false, message: data.message || 'Senha inválida' };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'Erro de conexão com o servidor' };
        }
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUserRole(null);
        setGuestData(null);
        localStorage.removeItem('wedding_auth');
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, userRole, guestData, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
