import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Post } from '../../post/entities/post.entity';
import { comment } from 'src/comment/enitties/comment.entity';

@ObjectType()
export class User {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field()
  email: string;

  @Field(() => [Post], { nullable: true })
  posts?: Post[];

  @Field(() => [comment], { nullable: 'itemsAndList' })
  comments?: comment[];
  
}
