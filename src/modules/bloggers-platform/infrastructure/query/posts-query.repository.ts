import { Injectable, NotFoundException } from '@nestjs/common';

import { Post } from '../../domain/post/post.entity';
import { PostViewDto } from '../../dto/post/post-view.dto';
import { Like } from '../../domain/like/like.entity';

import { GetPostsQueryParams } from '../../dto/post/get-posts-query-params.input-dto';
import { PaginatedViewDto } from '../../../../core/dto/base.paginated.view-dto';
import { Blog } from '../../domain/blog/blog.entity';

@Injectable()
export class PostsQueryRepository {
  constructor(
    // @InjectModel(Post.name)
    private PostModel: any,
    // PostModelType,
    // @InjectModel(Like.name)
    private LikeModel: any,
    // LikeModelType,
    // @InjectModel(Blog.name)
    private BlogModel: any,
    // BlogModelType,
  ) {}

  async findByIdOrNotFoundFail(id: string): Promise<PostViewDto> {
    const post = await this.PostModel.findById(id);

    if (!post) {
      throw new NotFoundException('post not found');
    }

    return PostViewDto.mapToView(post);
  }

  async getAll(
    query: GetPostsQueryParams,
    blogId?: string,
  ): Promise<PaginatedViewDto<PostViewDto[]>> {
    let filter = {};

    if (blogId) {
      const blog = await this.BlogModel.findById(blogId);
      if (!blog) {
        throw new NotFoundException('blog not found');
      }
      filter = {
        blogId: '', //new Types.ObjectId(blogId)
      };
    }

    const posts = await this.PostModel.find(filter)
      .sort({ [query.sortBy]: query.sortDirection })
      .skip(query.calculateSkip())
      .limit(query.pageSize);

    const totalCount = await this.PostModel.countDocuments(filter);

    const items = posts.map((post) => PostViewDto.mapToView(post));

    return PaginatedViewDto.mapToView({
      items,
      totalCount,
      page: query.pageNumber,
      size: query.pageSize,
    });
  }
}
