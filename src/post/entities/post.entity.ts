import { Field, Int, ObjectType } from "@nestjs/graphql";
import { User } from "src/user/entities/user.entity";
import { comment } from "src/comment/enitties/comment.entity";

@ObjectType()
export class Post {
    @Field(() => Int)
    id: number;

    @Field()
    title: string;

    @Field()
    content: string;

    @Field(() => User)
    author: User;

    @Field(() => [comment], { nullable: 'itemsAndList' })
    comments?: comment[];
}