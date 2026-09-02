import { Navigate } from 'react-router-dom';
import { useAuth } from '../services/authcontext';
import type { ReactNode } from 'react';

interface PublicRouteProps {
    children: ReactNode;
}

export default function PublicRoute({ children }: PublicRouteProps) {
    const { isLoggedIn } = useAuth();

    if (isLoggedIn) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
}