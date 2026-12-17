"use client";

import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
} from "react";
import Loading from "../components/Loading";

import { useRouter } from "next/navigation";
import { request } from "@/src/api/client";
import { API_CONFIG } from "@/src/config/api";

interface User {
    name: string;
    email: string;
}

interface AuthContextType {
    token: string | null;
    user: User | null;
    login: (token: string) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
    token: null,
    user: null,
    login: () => {},
    logout: () => {},
    isAuthenticated: false,
});

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("token");
        }
        return null;
    });
    const [status, setStatus] = useState<'loading' | 'authenticated' | 'anonymous'>('loading');
    const [user, setUser] = useState<User | null>(null);
    const router = useRouter();

    useEffect(() => {
        const storedToken = localStorage.getItem("token");

        if (storedToken) {
            request<User>(API_CONFIG.AUTH.ME)
                .then((user) => {
                    setUser(user);
                    setStatus('authenticated');
                })
                .catch(() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    setToken(null);
                    setUser(null);
                    setStatus('anonymous');
                });
        } else {
            // eslint-disable-next-line react-hooks/set-state-in-effect -- Auth initialization requires async status update
            setStatus('anonymous');
        }
    }, []);

    const login = (newToken: string) => {
        localStorage.setItem("token", newToken);
        setToken(newToken);
        request<User>(API_CONFIG.AUTH.ME).then((user) => {
            localStorage.setItem("user", JSON.stringify(user));
            setUser(user);
            setStatus('authenticated');
            router.push("/");
        });
    };

    const logout = () => {
        request(API_CONFIG.AUTH.LOGOUT, { method: "POST" }).finally(() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setToken(null);
            setUser(null);
            setStatus('anonymous');
            router.push("/login");
        });
    };

    if (status === 'loading') return <Loading />;

    return (
        <AuthContext.Provider
            value={{ token, user, login, logout, isAuthenticated: status === 'authenticated' }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
