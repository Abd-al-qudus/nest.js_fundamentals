var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
let EmployeesService = class EmployeesService {
    databaseService;
    constructor(databaseService) {
        this.databaseService = databaseService;
    }
    async create(createEmployeeDto) {
        return this.databaseService.user.create({
            data: createEmployeeDto,
        });
    }
    async findAll(role) {
        if (role) {
            return this.databaseService.user.findMany({
                where: { roles: role },
            });
        }
        return this.databaseService.user.findMany();
    }
    async findOne(id) {
        return this.databaseService.user.findUnique({
            where: {
                id: id,
            },
        });
    }
    async update(id, updateEmployeeDto) {
        return this.databaseService.user.update({
            where: { id: id },
            data: updateEmployeeDto,
        });
    }
    async remove(id) {
        return this.databaseService.user.delete({
            where: {
                id: id,
            },
        });
    }
};
EmployeesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService])
], EmployeesService);
export { EmployeesService };
//# sourceMappingURL=employees.service.js.map