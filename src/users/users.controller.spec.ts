import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { mockRequestAdminUser, mockRequestMemberUser } from '../data/mock-request-data';
import { mockResponseMemberUser, mockResponseAdminUser } from '../data/mock-response-data';
import { mockUsersService } from '../data/mock-services';

describe('UsersController', () => {
    let controller: UsersController;
    let service: UsersService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [UsersController],
            providers: [
                {
                    provide: UsersService,
                    useValue: mockUsersService,
                },
            ],
        }).compile();

        controller = module.get<UsersController>(UsersController);
        service = module.get<UsersService>(UsersService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('create', () => {
        it('should create a member user', async () => {
            const result = await controller.create(mockRequestMemberUser);
            expect(result).toEqual(mockResponseMemberUser);
            expect(service.create).toHaveBeenCalledWith(mockRequestMemberUser);
        });

        it('should create an admin user', async () => {
            const result = await controller.create(mockRequestAdminUser);
            expect(result).toEqual(mockResponseAdminUser);
            expect(service.create).toHaveBeenCalledWith(mockRequestAdminUser);
        });
    });

    describe('findAll', () => {
        it('should return an array of users', async () => {
            const result = await controller.findAll({});
            expect(result).toBeInstanceOf(Array);
            expect(result).toEqual([mockResponseMemberUser, mockResponseAdminUser]);
            expect(service.findAll).toHaveBeenCalled();
        });
    });
});
