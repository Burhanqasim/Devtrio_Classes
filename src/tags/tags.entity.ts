import { Post } from "src/posts/posts.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Tags {
    @PrimaryGeneratedColumn()
    id: number

    @Column({
        type: "varchar",
        length: 100,
        nullable: false
    })
    name: string

    @Column({
        type: "varchar",
        length: 512,
        nullable: true
    })
    description? : string
    

    @Column({
        type: "varchar",
        length: 1024,
        nullable: true
    })
    featuredImageUrl? : string

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @DeleteDateColumn()
    deletedAt: Date

    @ManyToMany(() => Post, (post) => post.tags,{
        onDelete: "CASCADE"
    })
    @JoinTable()
    posts: Post[];
} 