import { useState } from "react";
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import { useThemeStore } from "../store/useThemeStore";
import { useAuthStore } from "../store/useAuthStore";

export function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const theme = useThemeStore((state) => state.theme);
    const toggleTheme = useThemeStore((state) => state.toggleTheme);
    const user = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    function handleLogOut(): void{
        logout();
        setMenuOpen(false);
        navigate('/');
    }

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `text-sm transition-colors py-1 border-b-2 ${
      isActive
        ? 'border-accent text-ink font-medium'
        : 'border-transparent text-muted hover:text-ink'
        }`;
    
    
}