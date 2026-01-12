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
    return this.posts.find(post => post.id === id);
  }

  create(post: Omit<Post, 'id'>) {
    const newPost = { id: this.idCounter++, ...post };
    this.posts.push(newPost);
    return newPost;
  }

  update(id: number, data: Partial<Post>) {
    const post = this.findOne(id);
    if (!post) return null;

    Object.assign(post, data);
    return post;
  }

  delete(id: number) {
    this.posts = this.posts.filter(post => post.id !== id);
    return { message: 'Deleted successfully' };
  }
}
