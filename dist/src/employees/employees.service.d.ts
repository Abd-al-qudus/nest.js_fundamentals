import { Prisma } from '../../generated/prisma/client.js';
import { DatabaseService } from '../database/database.service.js';
export declare class EmployeesService {
    private readonly databaseService;
    constructor(databaseService: DatabaseService);
    create(createEmployeeDto: Prisma.UserCreateInput): Promise<{
        email: string;
        fullname: string | null;
        createdAt: Date;
        updatedAt: Date;
        roles: import("../../generated/prisma/enums.js").Role;
        id: number;
    }>;
    findAll(role?: 'ADMIN' | 'ENGINEER' | 'INTERN'): Promise<{
        email: string;
        fullname: string | null;
        createdAt: Date;
        updatedAt: Date;
        roles: import("../../generated/prisma/enums.js").Role;
        id: number;
    }[]>;
    findOne(id: number): Promise<{
        email: string;
        fullname: string | null;
        createdAt: Date;
        updatedAt: Date;
        roles: import("../../generated/prisma/enums.js").Role;
        id: number;
    } | null>;
    update(id: number, updateEmployeeDto: Prisma.UserUpdateInput): Promise<{
        email: string;
        fullname: string | null;
        createdAt: Date;
        updatedAt: Date;
        roles: import("../../generated/prisma/enums.js").Role;
        id: number;
    }>;
    remove(id: number): Promise<{
        email: string;
        fullname: string | null;
        createdAt: Date;
        updatedAt: Date;
        roles: import("../../generated/prisma/enums.js").Role;
        id: number;
    }>;
}
