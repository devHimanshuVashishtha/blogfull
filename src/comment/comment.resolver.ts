import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { comment } from './enitties/comment.entity';
import { CommentService } from './comment.service';
import { CreateCommentInput } from './dto/create-comment.dto';

@Resolver(() => comment)
export class CommentResolver {
    constructor(private readonly commentService: CommentService) { }

    @Mutation(() => comment)
    createComment(@Args('CreateCommentInput') data: CreateCommentInput) {
        return this.commentService.create(data)
    }

    @Query(() => [comment], { name: 'comments' })
    findAll() {
        return this.commentService.findAll()
    }
    @Query(() => [comment], { name: 'comments' })
    findOne(@Args("id", { type: () => Int }) id: number) {
        return this.commentService.findOne(id)
    }


}
