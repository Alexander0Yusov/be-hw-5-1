import { Injectable, NotFoundException } from '@nestjs/common';
import { Blog } from '../domain/blog/blog.entity';

@Injectable()
export class BlogsRepository {
  constructor(
    // @InjectModel(Blog.name)
    private BlogModel: any,
    // BlogModelType
  ) {}

  async findOrNotFoundFail(id: string): Promise<any> {
  // BlogDocument
    const blog = await this.BlogModel.findById(id);

    if (!blog) {
      //TODO: replace with domain exception
      throw new NotFoundException('blog not found');
    }

    return blog;
  }

  async findById(id: string): Promise<
    | any
    // BlogDocument
    | null
  > {
    return this.BlogModel.findById(id);
  }

  async save(
    blog: any,
    // BlogDocument
  ) {
    await blog.save();
  }

  async delete(id: string): Promise<void> {
    const result = await this.BlogModel.findByIdAndDelete(id);

    if (!result) {
      throw new NotFoundException(`Blog with id ${id} not found`);
    }
  }
}
