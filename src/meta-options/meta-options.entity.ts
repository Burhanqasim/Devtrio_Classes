import { Post } from "src/posts/posts.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class MetaOptions {
    @PrimaryGeneratedColumn()
    id: number

    @Column({
        type: "varchar",
        length: 100,
        nullable: false
    })
    metaValue : string


    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @OneToOne(()=> Post, (post)=> post.metaOptions, {
        onDelete: "CASCADE"
    }
)
    @JoinColumn()
    post?: Post;

   
} 