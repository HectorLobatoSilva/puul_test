import { mockRequestAdminUser, mockRequestMemberUser, mockRequestTaskWithAssignedUsers, mockRequestTaskWithoutAssignedUsers } from "./mock-request-data"

export const mockResponseAdminUser = {
    id: "eda8134a-f9d4-4a87-8f30-a660cbff656d",
    ...mockRequestMemberUser
}

export const mockResponseMemberUser = {
    id: "53c6f63c-db38-4abf-bca7-befde7374583",
    ...mockRequestAdminUser
}

export const mockResponseCreateTaskWithoutAssignedUsers = {
    id: "54710e1b-a6e8-47b3-86fd-7ed87c4eb560",
    ...mockRequestTaskWithoutAssignedUsers
}

export const mockResponseCreateTaskWithAssignedUsers = {
    id: "c78cceee-acc0-40d9-9f97-225273fd54c3",
    title: mockRequestTaskWithAssignedUsers.title,
    description: mockRequestTaskWithAssignedUsers.description,
    estimated_hours: mockRequestTaskWithAssignedUsers.estimated_hours,
    cost: mockRequestTaskWithAssignedUsers.cost,
    due_date: mockRequestTaskWithAssignedUsers.due_date,
    state: mockRequestTaskWithAssignedUsers.state,
    users: [
        mockResponseAdminUser,
        mockResponseMemberUser
    ]
}

export const mockResponseDeleteTask = {
    deleted: true
}

export const mockResponseUpdateTaskWithoutAssignedUsers = {
    ...mockResponseCreateTaskWithoutAssignedUsers,
    title: "Updated Title"
}

export const mockResponseUpdateTaskWithAssignedUsers = {
    ...mockResponseCreateTaskWithAssignedUsers,
    title: "Updated Title"
}

export const mockResponseAnalytics = {
    active_tasks_count: 9,
    active_tasks_cost_sum: 900,
    completed_tasks_count: 2,
    completed_tasks_cost_sum: 100,
    most_active_user: {
        ...mockResponseAdminUser,
        completed_count: 2,
        total_generated: 100
    },
    least_active_user: {
        ...mockResponseMemberUser,
        completed_count: 0,
        total_generated: 0
    }
}