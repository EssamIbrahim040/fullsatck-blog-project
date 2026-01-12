import { Injectable } from '@nestjs/common';
import { Post } from './post.interface';

@Injectable()
export class PostsService {
  private posts: Post[] = [];
  private idCounter = 1;

  findAll() {
    return this.posts;
  }

  findOne(id: number) {
    return this.posts.find(p => p.id === id);
  }

  create(data: { title: string; content: string }) {
    const post = { id: this.idCounter++, ...data };
    this.posts.push(post);
    return post;
  }

  update(id: number, data: Partial<Post>) {
    const post = this.findOne(id);
    if (!post) return null;
    Object.assign(post, data);
    return post;
  }

  delete(id: number) {
    this.posts = this.posts.filter(p => p.id !== id);
    return { message: 'Deleted' };
  }
}
