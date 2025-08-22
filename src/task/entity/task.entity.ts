// task.entity.ts
import { Comment } from 'src/comment/entity/comment.entity';
import { Project } from 'src/project/entity/project.entity';
import { User } from 'src/users/entity/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';

@Entity({ schema: "pmt", name: "tasks" })
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ default: false })
  completed: boolean;

  @ManyToOne(() => User, user => user.tasks)
  assignee: User;

  @ManyToOne(() => Project, project => project.tasks)
  project: Project;

  @OneToMany(() => Comment, comment => comment.task)
  comments: Comment[];
}
