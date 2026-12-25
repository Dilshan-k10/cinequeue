export interface User{
    id: string;
    name: string;
    email: string;
}

export interface AuthToken { 
    value: string;
    expiresAt: number;
}

export interface LoginCredentials { 
    email: string;
    password: string;
}

export interface AuthSession { 
    user: User;
    token: AuthToken;
}