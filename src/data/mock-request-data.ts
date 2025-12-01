import { CreateTaskDto } from "../tasks/dto/create-task.dto";
import { CreateUserDto } from "../users/dto/create-user.dto";
import { UserRole } from "../users/entities/user.entity";
import { TaskState } from "../tasks/entities/task.entity";

export const mockRequestMemberUser: CreateUserDto = {
    name: 'Test User',
    email: 'test@test.com',
    role: UserRole.MIEMBRO,
};

export const mockRequestAdminUser: CreateUserDto = {
    name: 'Admin User',
    email: 'admin@test.com',
    role: UserRole.ADMINISTRADOR,
};

export const mockRequestTaskWithAssignedUsers: CreateTaskDto = {
    title: 'Test Task',
    description: 'Test Description',
    estimated_hours: 5,
    cost: 500,
    due_date: '2025-01-01',
    state: TaskState.ACTIVA,
    assigned_users: [
        "eda8134a-f9d4-4a87-8f30-a660cbff656d",
        "53c6f63c-db38-4abf-bca7-befde7374583"
    ],
};

export const mockRequestTaskWithoutAssignedUsers: CreateTaskDto = {
    title: 'Test Task',
    description: 'Test Description',
    estimated_hours: 5,
    cost: 500,
    due_date: '2025-01-01',
    state: TaskState.ACTIVA,
};

export const mockRequestLogin = {
    username: "admin",
    password: 'admin',
};