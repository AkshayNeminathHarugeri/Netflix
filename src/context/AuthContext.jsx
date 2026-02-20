import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../firebase/config';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    function signup(email, password) {
        if (import.meta.env.VITE_FIREBASE_API_KEY === 'dummy_key') {
            setCurrentUser({ email });
            return Promise.resolve({ user: { email } });
        }
        return createUserWithEmailAndPassword(auth, email, password);
    }

    function login(email, password) {
        if (import.meta.env.VITE_FIREBASE_API_KEY === 'dummy_key') {
            setCurrentUser({ email });
            return Promise.resolve({ user: { email } });
        }
        return signInWithEmailAndPassword(auth, email, password);
    }

    function logout() {
        return signOut(auth);
    }

    const [demoMode, setDemoMode] = useState(false);
    const isConfigured = !!import.meta.env.VITE_FIREBASE_API_KEY && import.meta.env.VITE_FIREBASE_API_KEY !== 'dummy_key';

    useEffect(() => {
        if (!isConfigured || demoMode) {
            setLoading(false);
            return;
        }
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
        });

        return unsubscribe;
    }, [isConfigured, demoMode]);


    const value = {
        currentUser: demoMode ? { email: 'demo@netflix.com' } : currentUser,
        signup,
        login,
        logout: () => {
            if (demoMode) return setDemoMode(false);
            return logout();
        }
    };


    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
