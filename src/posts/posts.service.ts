import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post} from '../posts/posts.entity';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}
  async create(post: Partial<Post>): Promise<Post> {
    const newPost = this.postsRepository.create(post);
    return this.postsRepository.save(newPost);
  }
  async findAll(): Promise<Post[]> {
    return this.postsRepository.find();
  }
  async findOne(id: number): Promise<Post> {
    const post =await
    this.postsRepository.findOneBy({id});
    if(!post){
      throw new
      NotFoundException(`post with id ${id}not found`);
    }
    return post;
  }
  async update(id: number, post: Partial<Post>): Promise<Post> {
    await this.postsRepository.update(id, post);
    return this.findOne(id);
  }
  async remove(id: number): Promise<void> {
    await this.postsRepository.delete(id);
  }
}
