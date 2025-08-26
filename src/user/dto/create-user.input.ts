import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsString, Length } from 'class-validator';

@InputType()
export class CreateUserInput {
    @Field()
    @IsString()
    @Length(2, 8)
    name: string;

    @Field()
    @IsEmail()
    email: string;
}
