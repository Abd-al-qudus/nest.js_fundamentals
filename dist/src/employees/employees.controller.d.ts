import { EmployeesService } from './employees.service.js';
import { Prisma } from '../../generated/prisma/client.js';
export declare class EmployeesController {
    private readonly employeesService;
    constructor(employeesService: EmployeesService);
    private readonly logger;
    create(createEmployeeDto: Prisma.UserCreateInput): Promise<{
        email: string;
        fullname: string | null;
        createdAt: Date;
        updatedAt: Date;
        roles: import("../../generated/prisma/enums.js").Role;
        id: number;
    }>;
    findAll(ip: string, role?: 'ADMIN' | 'ENGINEER' | 'INTERN'): Promise<{
        email: string;
        fullname: string | null;
        createdAt: Date;
        updatedAt: Date;
        roles: import("../../generated/prisma/enums.js").Role;
        id: number;
    }[]>;
    findOne(id: string): Promise<{
        email: string;
        fullname: string | null;
        createdAt: Date;
        updatedAt: Date;
        roles: import("../../generated/prisma/enums.js").Role;
        id: number;
    } | null>;
    update(id: string, updateEmployeeDto: Prisma.UserUpdateInput): Promise<{
        email: string;
        fullname: string | null;
        createdAt: Date;
        updatedAt: Date;
        roles: import("../../generated/prisma/enums.js").Role;
        id: number;
    }>;
    remove(id: string): Promise<{
        email: string;
        fullname: string | null;
        createdAt: Date;
        updatedAt: Date;
        roles: import("../../generated/prisma/enums.js").Role;
        id: number;
    }>;
}
