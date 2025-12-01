import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Task } from './entities/task.entity';
import { User } from './../users/entities/user.entity';
import { mockTasksRepositoryForTasks, mockUserRepositoryForTasks } from './../data/mock-repositories';
import { mockRequestTaskWithAssignedUsers, mockRequestTaskWithoutAssignedUsers } from './../data/mock-request-data';
import { NotFoundException } from '@nestjs/common';
import {
    mockResponseCreateTaskWithAssignedUsers,
    mockResponseCreateTaskWithoutAssignedUsers,
    mockResponseUpdateTaskWithAssignedUsers,
    mockResponseUpdateTaskWithoutAssignedUsers
} from './../data/mock-response-data';

describe('TasksService', () => {
    let service: TasksService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                TasksService,
                {
                    provide: getRepositoryToken(Task),
                    useValue: mockTasksRepositoryForTasks,
                },
                {
                    provide: getRepositoryToken(User),
                    useValue: mockUserRepositoryForTasks,
                },
            ],
        }).compile();

        service = module.get<TasksService>(TasksService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a task without assigned users', async () => {
            const result = await service.create(mockRequestTaskWithoutAssignedUsers);
            expect(result).toEqual(mockResponseCreateTaskWithoutAssignedUsers);
            expect(mockTasksRepositoryForTasks.create).toHaveBeenCalledWith(mockRequestTaskWithoutAssignedUsers);
            expect(mockTasksRepositoryForTasks.save).toHaveBeenCalledWith(mockRequestTaskWithoutAssignedUsers);
        });

        it('should create a task with assigned users', async () => {
            const result = await service.create(mockRequestTaskWithAssignedUsers);
            const { assigned_users, ...taskData } = mockRequestTaskWithAssignedUsers;

            expect(result).toEqual(mockResponseCreateTaskWithAssignedUsers)
            expect(mockTasksRepositoryForTasks.create).toHaveBeenCalledWith(taskData);
            expect(mockUserRepositoryForTasks.findBy).toHaveBeenCalled();
            expect(mockTasksRepositoryForTasks.save).toHaveBeenCalled();
        });
    });

    describe('findAll', () => {
        it('should return an array of tasks', async () => {
            const result = await service.findAll({});
            expect(result).toBeInstanceOf(Array);
            expect(mockTasksRepositoryForTasks.createQueryBuilder).toHaveBeenCalled();
        });

        it('should apply filters', async () => {
            const result = await service.findAll({ title: 'Test' });
            expect(result).toBeInstanceOf(Array);
            expect(mockTasksRepositoryForTasks.createQueryBuilder).toHaveBeenCalled();
        });
    });

    describe('update', () => {
        it('should update a task without assigned users', async () => {
            const result = await service.update('c78cceee-acc0-40d9-9f97-225273fd54c3', { title: 'Updated Title' });
            expect(result).toEqual(mockResponseUpdateTaskWithoutAssignedUsers)
            expect(mockTasksRepositoryForTasks.findOne).toHaveBeenCalled();
            expect(mockTasksRepositoryForTasks.save).toHaveBeenCalled();
        });

        it('should update a task with assigned users', async () => {
            const result = await service.update('c78cceee-acc0-40d9-9f97-225273fd54c3', { title: 'Updated Title', assigned_users: mockRequestTaskWithAssignedUsers.assigned_users });
            expect(result).toEqual(mockResponseUpdateTaskWithAssignedUsers)
            expect(mockTasksRepositoryForTasks.findOne).toHaveBeenCalled();
            expect(mockTasksRepositoryForTasks.save).toHaveBeenCalled();
        });

        it('should throw NotFoundException if task not found', async () => {
            await expect(service.update('c78cceee-acc0-40d9-9f97-225273fd54c3', { title: 'Updated Title' })).rejects.toThrow(NotFoundException);
        });
    });

    describe('remove', () => {
        it('should remove a task', async () => {
            const result = await service.remove('uuid');
            expect(result).toEqual({ deleted: true });
            expect(mockTasksRepositoryForTasks.delete).toHaveBeenCalled();
        });

        it('should throw NotFoundException if task not found', async () => {
            await expect(service.remove("uuid")).rejects.toThrow(NotFoundException);
        });
    });
});
