import { Injectable, NotFoundException } from '@nestjs/common';
import { Post } from '../domain/post/post.entity';

@Injectable()
export class PostsRepository {
  constructor(
    // @InjectModel(Post.name)
    private PostModel: any,
    // PostModelType
  ) {}

  async findOrNotFoundFail(id: string): Promise<any> {
  // PostDocument
    const post = await this.PostModel.findById(id);

    if (!post) {
      //TODO: replace with domain exception
      throw new NotFoundException('post not found');
    }

    return post;
  }

  async save(
    post: any,
    // PostDocument
  ): Promise<void> {
    await post.save();
  }

  async delete(id: string): Promise<void> {
    const result = await this.PostModel.findByIdAndDelete(id);

    if (!result) {
      throw new NotFoundException(`Post with id ${id} not found`);
    }
  }
}
