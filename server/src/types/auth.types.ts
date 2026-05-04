export interface RegisterBody {
    username: string;
    displayName: string;
    email: string;
    password: string;
}

export interface LoginBody {
    username?: string;
    email?: string;
    password: string;
}