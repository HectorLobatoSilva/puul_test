import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { Task } from '../../tasks/entities/task.entity';

export enum UserRole {
  ADMINISTRADOR = 'administrador',
  MIEMBRO = 'miembro',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.MIEMBRO,
  })
  role: UserRole;

  @ManyToMany(() => Task, (task) => task.users)
  tasks: Task[];
}
