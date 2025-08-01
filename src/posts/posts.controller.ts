import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { Post as PostEntity } from './posts.entity';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/creates-posts.dto';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}
 @Post()
  create(@Body() post: CreatePostDto): Promise<PostEntity> {
    return this.postsService.create(post);
 }
  @Get()
  findAll(): Promise<PostEntity[]> {
    return this.postsService.findAll();
  }
  @Get(':id')
  findOne(@Param('id') id: string): Promise<PostEntity> {
    return this.postsService.findOne(+id);
  }
  @Put(':id')
  update(@Param('id') id: string, @Body() post: Partial<PostEntity>): Promise<PostEntity> {
    return this.postsService.update(+id, post);
  }
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.postsService.remove(+id);
  }
}

