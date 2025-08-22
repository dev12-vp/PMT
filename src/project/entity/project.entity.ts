// project.entity.ts
import { Task } from 'src/task/entity/task.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';


@Entity({ schema: "pmt", name: "projects" })
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => Task, task => task.project)
  tasks: Task[];
}
