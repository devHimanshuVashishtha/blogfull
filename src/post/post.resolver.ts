import { Args, Mutation, Resolver, Query, Int } from '@nestjs/graphql';
import { PostService } from './post.service';
import { Post } from './entities/post.entity';
import { CreatePostInput } from './dto/create-post.input';

@Resolver(() => Post)
export class PostResolver {
    constructor(private postService: PostService) { }

    @Mutation(() => Post)
    createPost(@Args('createPostInput') createPostInput: CreatePostInput) {
        return this.postService.create(createPostInput)
    }

    @Query(() => [Post], { name: 'posts' })
    findAll() {
        return this.postService.findAll()
    }

    @Query(() => Post, { name: 'post', nullable: true })
    findOne(@Args('id', { type: () => Int }) id: number) {
        return this.postService.findOne(id);
    }


}
