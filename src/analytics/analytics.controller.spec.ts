import { Test, TestingModule } from '@nestjs/testing';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { mockResponseAnalytics } from './../data/mock-response-data';
import { mockAnalyticsService } from './../data/mock-services';


describe('AnalyticsController', () => {
    let controller: AnalyticsController;
    let service: AnalyticsService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [AnalyticsController],
            providers: [
                {
                    provide: AnalyticsService,
                    useValue: mockAnalyticsService,
                },
            ],
        }).compile();

        controller = module.get<AnalyticsController>(AnalyticsController);
        service = module.get<AnalyticsService>(AnalyticsService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('getStats', () => {
        it('should return analytics stats', async () => {
            const result = await controller.getStats();
            expect(result).toEqual(mockResponseAnalytics);
            expect(service.getStats).toHaveBeenCalled();
        });
    });
});
