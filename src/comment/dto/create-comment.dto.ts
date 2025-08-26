import { Field, InputType, Int } from "@nestjs/graphql";
// import { Post } from "src/post/entities/post.entity";
// import { User } from "src/user/entities/user.entity";

@InputType()
export class CreateCommentInput {
    @Field()
    content: string

    @Field(() => Int)
    authorId: number

    @Field(() => Int)
    postId: number

}