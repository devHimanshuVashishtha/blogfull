import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateCommentInput } from './dto/create-comment.dto';

@Injectable()
export class CommentService {
    constructor(private prisma: PrismaService) { }

    create(data: CreateCommentInput) {
        return this.prisma.comment.create({
            data: {
                content: data.content,
                author: { connect: { id: data.authorId } },
                post: { connect: { id: data.postId } }
            },
            include: { author: true, post: true }
        })
    }
    findAll() {
        return this.prisma.comment.findMany({
            include: { author: true, post: true }
        })
    }

    findOne(id: number) {
        return this.prisma.comment.findUnique({
            where: { id },
            include: { author: true, post: true }
        })
    }
}
