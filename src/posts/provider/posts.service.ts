import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/providers/users.service';
import { CreatePostDto } from '../dtos/create-posts.dto';
import { PatchPostDto } from '../dtos/patch-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../posts.entity';
import { ObjectLiteral, Repository } from 'typeorm';
import { MetaOptions } from 'src/meta-options/meta-options.entity';
import { TagsService } from 'src/tags/providers/tags.service';
import { GetPostDto } from '../dtos/get-post.dto';
import { PaginationProvider } from 'src/common/pagination/provider/pagination.provider';
import { Paginated } from 'src/common/pagination/interface/paginated.interface';

@Injectable()
export class PostsService {
    constructor(
        private readonly userService: UsersService,
        private readonly tagsService: TagsService,
        private readonly paginationProvider: PaginationProvider<Post>,
        @InjectRepository(Post) private readonly postRepository: Repository<Post>,
        @InjectRepository(MetaOptions) private readonly metaOptionRepository : Repository<MetaOptions>                                 
    ){}

    async allPost(postQuery: GetPostDto,  id?: string) : Promise<Paginated<Post>> {
        return this.paginationProvider.paginateQuery({
          limit: postQuery.limit,
          page: postQuery.page,
        }, this.postRepository)
       

    }

    async createPost(createPostDto: CreatePostDto) : Promise<Post> {

        let author = await this.userService.findUserById(createPostDto.authorId);
        let tags = [];
          if ((createPostDto.tags.length ?? 0) > 0){
          tags = await this.tagsService.findmultipletags(createPostDto.tags);
        }
        let post = this.postRepository.create({
            ...createPostDto,
            tags: tags,
            author:author,
        });
        post = await this.postRepository.save(post);
        return post;
    }


    // getAllPosts(id? : number){
    //     const user = this.userService.findUserById(id);

    //     if(user){
    //         return [
    //         {"id": 1, "title": "posts", "body": "lorem epsum ........"},
    //         {"id": 1, "title": "posts", "body": "lorem epsum ........"},
    //         {"id": 1, "title": "posts", "body": "lorem epsum ........"},
    //     ]
    //     }
    //     return [
    //         {"id": 1, "title": "posts", "body": "lorem epsum ........"},
    //         {"id": 2, "title": "posts", "body": "lorem epsum ........"},
    //         {"id": 3, "title": "posts", "body": "lorem epsum ........"},
    //         {"id": 4, "title": "posts", "body": "lorem epsum ........"},
    //         {"id": 5, "title": "posts", "body": "lorem epsum ........"},
    //         {"id": 6, "title": "posts", "body": "lorem epsum ........"},
    
    //     ]
    // }

    // createPost(createPostDto : CreatePostDto){
    //     return createPostDto;
    // }

     async updatePost(patchPostDto: PatchPostDto) {
      let tags = await this.tagsService.findmultipletags(patchPostDto.tags)
      let post = await this.postRepository.findOneBy({
        id: patchPostDto.id
      })

      post.title = patchPostDto.title ?? post.title;
      post.content = patchPostDto.content ?? post.content;
      post.status = patchPostDto.status ?? post.status;
      post.slug = patchPostDto.slug ?? post.slug;
      post.featuredImageUrl = patchPostDto.featuredImageUrl ?? post.featuredImageUrl;
      post.postType = patchPostDto.postType ?? post.postType;
      post.publishedOn = patchPostDto.publishedOn ?? post.publishedOn;

      post.tags = tags ?? post.tags;

    return await this.postRepository.save(post);
  }

  async deletePost(id: number){ 
    // find post
    // const post = await this.postRepository.findOneBy({id});
    // // delete post 
    // await this.postRepository.delete(id);
    // // delete metaoptions which occurs in the post 
    // await this.metaOptionRepository.delete(post.metaOptions.id);

    await this.postRepository.delete(id);
    return {deleted: true, id}
  }

//     async deletePost(id: number){ 
//     // find post
//     const post = await this.postRepository.findOneBy({id});
   
    
//     // 
//     const meta_options = await this.metaOptionRepository.find({
//         where: {id: post.metaOptions.id},
//         relations : {post: true}
//     });

//     return meta_options;
//   }

}
