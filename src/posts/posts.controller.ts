import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { PostsService } from './provider/posts.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreatePostDto } from './dtos/create-posts.dto';
import { PatchPostDto } from './dtos/patch-post.dto';
import { GetPostDto } from './dtos/get-post.dto';

@Controller('posts')
@ApiTags("Posts")
export class PostsController {
    constructor(private readonly postsService: PostsService){};
    
    @Get(":id?")
    getAllPosts(
        @Param("id")id: string,
        @Query () postQuery : GetPostDto
){
        return this.postsService.allPost(postQuery, id);
    }

    @ApiOperation({summary: "Create a new blog post"})
    @ApiResponse({
        status: 201,
        description: "Post created successfully"
    })
    @Post()
    createPost(@Body() createPostDto: CreatePostDto){
        return this.postsService.createPost(createPostDto);
    } 

    @ApiOperation({ summary: 'Update a new blog post' })
    @ApiResponse({
        status: 200,
        description: 'Post Update successfully',
  })
  @Patch()
  updatePost(@Body() patchPostDto: PatchPostDto) {
    return this.postsService.updatePost(patchPostDto);
  }

  @Delete()
  public deletePost(@Query("id", ParseIntPipe) postId : number ) {
    return this.postsService.deletePost(postId);
  }
}
