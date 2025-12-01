import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { mockUserRepositoryForUsers } from '../data/mock-repositories';
import { mockRequestAdminUser, mockRequestMemberUser } from '../data/mock-request-data';
import { mockResponseAdminUser, mockResponseMemberUser } from '../data/mock-response-data';

describe('UsersService', () => {
    let service: UsersService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                UsersService,
                {
                    provide: getRepositoryToken(User),
                    useValue: mockUserRepositoryForUsers,
                },
            ],
        }).compile();

        service = module.get<UsersService>(UsersService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create a member user', async () => {
            const result = await service.create(mockRequestMemberUser);
            expect(result).toEqual(mockResponseMemberUser);
            expect(mockUserRepositoryForUsers.create).toHaveBeenCalledWith(mockRequestMemberUser);
            expect(mockUserRepositoryForUsers.save).toHaveBeenCalledWith(mockRequestMemberUser);
        });

        it('should create an admin user', async () => {
            const result = await service.create(mockRequestAdminUser);
            expect(result).toEqual(mockResponseAdminUser);
            expect(mockUserRepositoryForUsers.create).toHaveBeenCalledWith(mockRequestAdminUser);
            expect(mockUserRepositoryForUsers.save).toHaveBeenCalledWith(mockRequestAdminUser);
        });
    });

    describe('findAll', () => {
        it('should return an array of users with task stats', async () => {
            const result = await service.findAll({});
            expect(result).toBeInstanceOf(Array);
            expect(result.length).toBe(2);

            // Check first user stats (mocked with 2 tasks, cost 100 and 200)
            expect(result[0]).toHaveProperty('completed_tasks_count', 2);
            expect(result[0]).toHaveProperty('completed_tasks_cost_sum', 300);

            // Check second user stats (mocked with 0 tasks)
            expect(result[1]).toHaveProperty('completed_tasks_count', 0);
            expect(result[1]).toHaveProperty('completed_tasks_cost_sum', 0);

            expect(mockUserRepositoryForUsers.createQueryBuilder).toHaveBeenCalled();
        });

        it('should apply filters', async () => {
            await service.findAll({ name: 'Test' });
            expect(mockUserRepositoryForUsers.createQueryBuilder).toHaveBeenCalled();
        });
    });
});
