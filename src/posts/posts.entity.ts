
import { postType } from './enum/postTypes.enum';
import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { status } from './enum/status.enum';
import { MetaOptions } from 'src/meta-options/meta-options.entity';
import { User } from 'src/users/users.entity';
import { Tags } from 'src/tags/tags.entity';

@Entity()
export class Post {

  @PrimaryGeneratedColumn()
  id: number

  @Column({
    type: 'varchar',
    nullable: false,
    length: 128,
  })
  title: string;

  @Column({
    type: "enum",
    enum: postType,
    nullable: false,
    default: postType.POST
  })
  postType: postType;

  @Column({
    type: 'varchar',
    nullable: false,
    length: 256,
  })
  slug: string;

  @Column({
    type: "enum",
    enum: status,
    nullable: false,
    default: status.DRAFT
  })
  status: status;

  @Column({
    type: 'varchar',
    nullable: true,
    length: 512,
  })
  content: string;

  @Column({
    type: 'varchar',
    nullable: true
  })
  schema: string;

  @Column({
    type: 'varchar',
    nullable: true,
    length: 1024,
  })
  featuredImageUrl: string;

  @Column({
    type: 'timestamp',
    nullable: true
  })
  publishedOn: Date;

  @OneToOne(()=> MetaOptions, (metaOption) => metaOption.post , 
  {cascade: true, eager: true})
  // @JoinColumn() // required decorator for relations // create metaOption id for FK 
  metaOptions?: MetaOptions 


  @ManyToMany(()=> Tags, (tag)=> tag.posts, {
    eager: true
  })
  @JoinTable()
  tags: Tags[];

  @ManyToOne(()=> User, (user)=> user.posts, {
    eager: true
  })
  @JoinColumn()
  author: User;
}