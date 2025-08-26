import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateUserInput } from './dto/create-user.input';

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
}
