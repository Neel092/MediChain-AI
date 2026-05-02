"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { type User, type UserRole } from "@/lib/data";
import { fetcher } from "./utils";

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<boolean>;
    register: (data: Partial<User>) => Promise<boolean>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    login: async () => false,
    register: async () => false,
    logout: () => { },
    isLoading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem("medichain_user");
        if (stored) {
            try {
                setUser(JSON.parse(stored));
            } catch { }
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        try {
            const userData = await fetcher<User>("/api/auth/login", {
                method: "POST",
                body: JSON.stringify({ email, password }),
            });

            if (userData) {
                setUser(userData);
                localStorage.setItem("medichain_user", JSON.stringify(userData));
                return true;
            }
            return false;
        } catch (error) {
            console.error("Login failed:", error);
            return false;
        }
    };

    const register = async (data: Partial<User>): Promise<boolean> => {
        try {
            const userData = await fetcher<User>("/api/auth/register", {
                method: "POST",
                body: JSON.stringify(data),
            });

            if (userData) {
                setUser(userData);
                localStorage.setItem("medichain_user", JSON.stringify(userData));
                return true;
            }
            return false;
        } catch (error) {
            console.error("Registration failed:", error);
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("medichain_user");
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
