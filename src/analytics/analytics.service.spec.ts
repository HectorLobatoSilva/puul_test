import { Test, TestingModule } from '@nestjs/testing';
import { AnalyticsService } from './analytics.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Task } from '../tasks/entities/task.entity';
import { User } from '../users/entities/user.entity';
import { mockTaskRepositoryForAnalytics, mockUserRepositoryForAnalytics } from '../data/mock-repositories';
import { mockResponseAnalytics } from '../data/mock-response-data';

describe('AnalyticsService', () => {
    let service: AnalyticsService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                AnalyticsService,
                {
                    provide: getRepositoryToken(Task),
                    useValue: mockTaskRepositoryForAnalytics,
                },
                {
                    provide: getRepositoryToken(User),
                    useValue: mockUserRepositoryForAnalytics,
                },
            ],
        }).compile();

        service = module.get<AnalyticsService>(AnalyticsService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('getStats', () => {
        it('should return analytics stats', async () => {
            const result = await service.getStats();
            expect(result).toEqual(mockResponseAnalytics);
            expect(mockTaskRepositoryForAnalytics.createQueryBuilder).toHaveBeenCalled();
            expect(mockUserRepositoryForAnalytics.createQueryBuilder).toHaveBeenCalled();
        });
    });
});
