import { Field, InputType, Int } from "@nestjs/graphql";
import { IsString } from "class-validator";


@InputType()
export class CreatePostInput {
    @Field()
    @IsString()
    title: string;

    @Field()
    @IsString()
    content: string;

    @Field(() => Int)
    
    authorId: number;

}