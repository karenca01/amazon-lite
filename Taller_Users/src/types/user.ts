export interface User {
    userId: string;
    email: string;
    name: string;
    role: "buyer" | "seller";
    password: string;
    createdAt: string;
    updatedAt: string;
}