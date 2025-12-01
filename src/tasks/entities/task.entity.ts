import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum TaskState {
    ACTIVA = 'activa',
    TERMINADA = 'terminada',
}

@Entity()
export class Task {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column('float')
    estimated_hours: number;

    @Column('float', { nullable: true })
    cost: number;

    @Column()
    due_date: Date;

    @Column({
        type: 'enum',
        enum: TaskState,
        default: TaskState.ACTIVA,
    })
    state: TaskState;

    @ManyToMany(() => User, (user) => user.tasks)
    @JoinTable()
    users: User[];
}
