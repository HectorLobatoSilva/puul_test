import { mockResponseAdminUser, mockResponseAnalytics, mockResponseMemberUser, mockResponseCreateTaskWithAssignedUsers, mockResponseCreateTaskWithoutAssignedUsers, mockResponseUpdateTaskWithoutAssignedUsers, mockResponseUpdateTaskWithAssignedUsers } from "./mock-response-data";

export const mockTasksRepositoryForTasks = {
    create: jest.fn().mockImplementation((dto) => dto),
    save: jest.fn()
        // Create mock
        .mockResolvedValueOnce(mockResponseCreateTaskWithoutAssignedUsers)
        .mockResolvedValueOnce(mockResponseCreateTaskWithAssignedUsers)
        // Update mock
        .mockResolvedValueOnce(mockResponseUpdateTaskWithoutAssignedUsers)
        .mockResolvedValueOnce(mockResponseUpdateTaskWithAssignedUsers),
    findOne: jest.fn()
        .mockResolvedValueOnce(mockResponseCreateTaskWithoutAssignedUsers)
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce(mockResponseCreateTaskWithoutAssignedUsers),
    delete: jest.fn()
        .mockResolvedValueOnce({ affected: 1 })
        .mockResolvedValueOnce({ affected: 0 }),
    createQueryBuilder: jest.fn(() => ({
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue([mockResponseCreateTaskWithoutAssignedUsers, mockResponseCreateTaskWithAssignedUsers]),
    })),
};

export const mockUserRepositoryForTasks = {
    findBy: jest.fn().mockResolvedValue([mockResponseAdminUser, mockResponseMemberUser]),
};

export const mockTaskRepositoryForAnalytics = {
    createQueryBuilder: jest.fn(() => ({
        select: jest.fn().mockReturnThis(),
        addSelect: jest.fn().mockReturnThis(),
        groupBy: jest.fn().mockReturnThis(),
        getRawMany: jest.fn().mockReturnValue([
            { state: 'activa', count: '9', cost_sum: '900' },
            { state: 'terminada', count: '2', cost_sum: '100' }
        ])
    }))
}

export const mockUserRepositoryForAnalytics = {
    createQueryBuilder: jest.fn(() => ({
        leftJoin: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        addSelect: jest.fn().mockReturnThis(),
        groupBy: jest.fn().mockReturnThis(),
        addGroupBy: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        getRawOne: jest.fn()
            .mockReturnValueOnce(mockResponseAnalytics.most_active_user)
            .mockReturnValueOnce(mockResponseAnalytics.least_active_user)
    }))
}

export const mockUserRepositoryForUsers = {
    create: jest.fn().mockImplementation((dto) => dto),
    save: jest.fn()
        .mockResolvedValueOnce(mockResponseMemberUser)
        .mockResolvedValueOnce(mockResponseAdminUser),
    createQueryBuilder: jest.fn(() => ({
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue([
            {
                ...mockResponseAdminUser,
                tasks: [
                    { cost: 100, state: 'terminada' },
                    { cost: 200, state: 'terminada' }
                ]
            },
            {
                ...mockResponseMemberUser,
                tasks: []
            }
        ]),
    })),
};

export const mockTasksRepositoryForUsers = {
    // TasksRepository is not directly used in UsersService, but adding mock as requested
    find: jest.fn(),
};

