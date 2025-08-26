import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreatePostInput } from './dto/create-post.input';

@Injectable()
export class PostService {
    constructor(private prisma: PrismaService) { }

    async create(data: CreatePostInput) {
        const user = await this.prisma.user.findUnique({
            where: { id: data.authorId },
        });

        if (!user) {
            throw new Error(`User with id ${data.authorId} does not exist.`);
        }

        return this.prisma.post.create({
            data: {
                title: data.title,
                content: data.content,
                author: {
                    connect: { id: data.authorId },
                },
            },
            include: {
                author: true,
            },
        });

    }

    findAll() {
        return this.prisma.post.findMany({ include: { author: true } })
    }

    findOne(id: number) {
        return this.prisma.post.findUnique({
            where: { id },
            include: {
                author: true,
                comments: {
                    include: {
                        author: true,
                    },
                },
            },
        });
    }
}
