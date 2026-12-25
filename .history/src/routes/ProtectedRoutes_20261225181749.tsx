import type {ReactNode} from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';


interface ProtectedRouteProps { 
    children: ReactNode;
}

export function protectedRoute({ children }: ProtectedRouteProps) { 
    const checkSession = useAuthStore((state) => state.checkSession);
    const location = useLocation();

    if (!checkSession()) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }
    return <>{ children}</>
}