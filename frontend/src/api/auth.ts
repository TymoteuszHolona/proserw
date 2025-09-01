import { User } from "@/models/user";

const apiUrl = "/api/auth";

export async function auth_login(email: string, password: string): Promise<User | Error> {
    try {
        console.log(JSON.stringify({ email: email, password: password }));
        const response = await fetch(`${apiUrl}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email: email, password: password }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Login failed");
        }
        return await response.json() as User;
    } catch (error) {
        console.error("Login error:", error);
        return error;
    }
}

export async function auth_register(email: string, password: string): Promise<Boolean | Error> {
    try {
        const response = await fetch(`${apiUrl}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Registration failed");
        }
        return await response.json() as Boolean;
    } catch (error) {
        console.error("Registration error:", error);
        return error;
    }
}