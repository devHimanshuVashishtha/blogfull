import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql'
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { UserModule } from './user/user.module';;
import { PrismaModule } from './prisma.module';
import { PostModule } from './post/post.module';
import { CommentService } from './comment/comment.service';
import { CommentResolver } from './comment/comment.resolver';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      playground: true,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
    }),
    UserModule,
    PrismaModule,
    PostModule

  ],
  controllers: [AppController],
  providers: [AppService, CommentService, CommentResolver],
})
export class AppModule { }
