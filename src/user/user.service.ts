import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService) { }

    create(data: CreateUserInput) {
        try {
            return this.prisma.user.create({ data });
        } catch (error) {
            console.error('Prisma Error:', error);
            throw new Error('Failed to create user. ' + error.message);
        }
    }
    findAll() {
        return this.prisma.user.findMany()
    }
    findOne(id: number) {
        return this.prisma.user.findUnique({ where: { id } })
    }

    getPosts(userId: number) {
        return this.prisma.post.findMany({ where: { authorId: userId } })
    }

    async update(id: number, data: UpdateUserInput) {
        const existingUser = await this.prisma.user.findUnique({
            where: { id },
        });

        if (!existingUser) {
            throw new Error(`User with ID ${id} not found`);
        }

        return this.prisma.user.update({
            where: { id },
            data,
        });
    }

    async remove(id: number) {
        await this.prisma.comment.deleteMany({
            where: { authorId: id },
        });
        await this.prisma.post.deleteMany({
            where: { authorId: id },
        });
        return this.prisma.user.delete({
            where: { id },
        });


    }
}
