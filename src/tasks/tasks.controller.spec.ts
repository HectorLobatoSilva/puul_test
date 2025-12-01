import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { mockRequestTaskWithAssignedUsers } from './../data/mock-request-data';
import { mockTasksServiceForTasks } from './../data/mock-services';
import { mockResponseCreateTaskWithAssignedUsers, mockResponseCreateTaskWithoutAssignedUsers, mockResponseUpdateTaskWithoutAssignedUsers } from './../data/mock-response-data';

describe('TasksController', () => {
    let controller: TasksController;
    let service: TasksService;



    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [TasksController],
            providers: [
                {
                    provide: TasksService,
                    useValue: mockTasksServiceForTasks,
                },
            ],
        }).compile();

        controller = module.get<TasksController>(TasksController);
        service = module.get<TasksService>(TasksService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('create', () => {
        it('should create a task', async () => {
            const result = await controller.create(mockRequestTaskWithAssignedUsers);
            expect(result).toEqual(mockResponseCreateTaskWithAssignedUsers);
            expect(service.create).toHaveBeenCalledWith(mockRequestTaskWithAssignedUsers);
        });
    });

    describe('findAll', () => {
        it('should return an array of tasks', async () => {
            const result = await controller.findAll({});
            expect(result).toEqual([mockResponseCreateTaskWithAssignedUsers, mockResponseCreateTaskWithoutAssignedUsers]);
            expect(service.findAll).toHaveBeenCalled();
        });
    });

    describe('update', () => {
        it('should update a task', async () => {
            const result = await controller.update('uuid', { title: 'Updated Title' });
            expect(result).toEqual(mockResponseUpdateTaskWithoutAssignedUsers);
            expect(service.update).toHaveBeenCalled();
        });
    });

    describe('remove', () => {
        it('should remove a task', async () => {
            const result = await controller.remove('uuid');
            expect(result).toEqual({ deleted: true });
            expect(service.remove).toHaveBeenCalled();
        });
    });
});
