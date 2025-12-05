export declare class UsersController {
    getAllUsers(role?: 'ADMIN' | 'ENGINEER' | 'INTERN'): {
        role: "INTERN" | "ENGINEER" | "ADMIN" | undefined;
    };
    getUserById(id: string): {
        id: string;
    };
    createUser(user: {}): {};
    updateUser(id: string, user: {}): {
        id: string;
    };
    deleteUser(id: string): {
        id: string;
    };
}
