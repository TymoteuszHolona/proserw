import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/models/user';
// import { isLoggedIn, user_login } from '@/api/api_user';
import { useToast } from '@/hooks/use-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import { auth_login, auth_register } from '@/api/auth';

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    isLoading: boolean;
    setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const savedUser = localStorage.getItem('Songuser');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        async function checkLoginStatus() {

            if (!user) {
                if (location.pathname !== '/login') {
                    navigate('/login', { state: { from: location } });
                }
                return;
            }

            const result = true;
            if (!result) {
                setUser(null);
                localStorage.removeItem('Songuser');
                if (location.pathname !== '/login') {
                    navigate('/login', { replace: true });
                }
                return;
            }
        }

        checkLoginStatus();
    }, [user, location.pathname, navigate]);

    const login = async (email: string, password: string): Promise<boolean> => {

        try {
            setIsLoading(true);

            if (!email || !password) {
                toast({
                    title: 'Login Failed',
                    description: 'Email and password are required.',
                    variant: 'destructive',
                });
                return false;
            }

            const response = await auth_login(email, password);


            if (response instanceof Error) {
                toast({
                    title: 'Login Failed',
                    description: response.message || 'Invalid email or password.',
                    variant: 'destructive',
                });
                return false;
            }

            const user = response as User;
            setUser(user);
            localStorage.setItem('Songuser', JSON.stringify(user));
            return true;
        }
        catch (error) {
            toast({
                title: 'Error',
                description: 'An error occurred while trying to log in.',
                variant: 'destructive',
            });
            return false;
        }
        finally {
            setIsLoading(false);
        }
    };

    const register = async (email: string, password: string): Promise<boolean> => {
        try {
            setIsLoading(true);
            if (!email || !password) {
                toast({
                    title: 'Registration Failed',
                    description: 'Email and password are required.',
                    variant: 'destructive',
                });
                return false;
            }
            const response = await auth_register(email, password);
            if (response instanceof Error) {
                toast({
                    title: 'Registration Failed',
                    description: response.message || 'Registration failed.',
                    variant: 'destructive',
                });
                return false;
            }
            return response as boolean;
        }
        catch (error) {
            toast({
                title: 'Error',
                description: 'An error occurred during registration.',
                variant: 'destructive',
            });
            return false;
        };
    }

    const logout = () => {
        setUser(null);
        localStorage.removeItem('Songuser');
        toast({
            title: 'Logged Out',
            description: 'You have successfully logged out.',
        });
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading, setIsLoading }}>
            {children}
        </AuthContext.Provider>
    );
};