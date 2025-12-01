import { mockResponseAdminUser, mockResponseAnalytics, mockResponseCreateTaskWithAssignedUsers, mockResponseCreateTaskWithoutAssignedUsers, mockResponseMemberUser, mockResponseUpdateTaskWithoutAssignedUsers } from "./mock-response-data";

export const mockAnalyticsService = {
    getStats: jest.fn().mockResolvedValue(mockResponseAnalytics),
};

export const mockAuthService = {
    login: jest.fn().mockResolvedValue({ access_token: 'mock-token' }),
};

export const mockConfigService = {
    get: jest.fn().mockImplementation((key: string) => {
        if (key === 'ADMIN_USERNAME') return 'admin';
        if (key === 'ADMIN_PASSWORD') return 'admin';
        return null;
    }),
};

export const mockJwtService = {
    sign: jest.fn().mockReturnValue('mock-token'),
};

export const mockTasksServiceForTasks = {
    create: jest.fn().mockResolvedValue(mockResponseCreateTaskWithAssignedUsers),
    findAll: jest.fn().mockResolvedValue([mockResponseCreateTaskWithAssignedUsers, mockResponseCreateTaskWithoutAssignedUsers]),
    update: jest.fn().mockResolvedValue(mockResponseUpdateTaskWithoutAssignedUsers),
    remove: jest.fn().mockResolvedValue({ deleted: true }),
};

export const mockUsersService = {
    create: jest.fn()
        .mockResolvedValueOnce(mockResponseMemberUser)
        .mockResolvedValueOnce(mockResponseAdminUser),
    findAll: jest.fn().mockResolvedValue([mockResponseMemberUser, mockResponseAdminUser]),
};