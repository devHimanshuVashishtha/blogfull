import { Args, Mutation, Resolver, Query, Int, ResolveField, Parent } from '@nestjs/graphql';
import { User } from './entities/user.entity';
import { UserService } from './user.service';
import { CreateUserInput } from './dto/create-user.input';
import { BadRequestException } from '@nestjs/common';
import { Post } from 'src/post/entities/post.entity';
import { UpdateUserInput } from './dto/update-user.input';


@Resolver(() => User)
export class UserResolver {
    constructor(private readonly userService: UserService) { }
    @Mutation(() => User)
    async createUser(@Args('createUserInput') createUserInput: CreateUserInput) {
        try {
            return await this.userService.create(createUserInput);
        } catch (error) {
            console.error(error);
            throw new BadRequestException(error.message);
        }
    }
    @Query(() => [User], { name: 'users' })
    findAll() {
        return this.userService.findAll()
    }
    @Query(() => User, { name: 'user' })
    findOne(@Args('id', { type: () => Int }) id: number) {
        return this.userService.findOne(id);
    }

    @ResolveField(() => [Post], { nullable: true })
    async posts(@Parent() user: User) { return this.userService.getPosts(user.id) }


    @Mutation(() => User)
    updateUser(@Args('updateUserInput') updateUserInput: UpdateUserInput) {
        return this.userService.update(updateUserInput.id, updateUserInput)
    }

    @Mutation(() => User)
    removeUser(@Args('id', { type: () => Int }) id: number) {
        return this.userService.remove(id)
    }
}
