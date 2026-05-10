export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  friends: string[];
  posts: string[];
  createdAt: Date;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  images: string[];
  likes: string[];
  comments: Comment[];
  shares: number;
  createdAt: Date;
}

export interface Comment {
  id: string;
  authorId: string;
  content: string;
  createdAt: Date;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'friend' | 'share';
  fromUserId: string;
  postId?: string;
  read: boolean;
  createdAt: Date;
}

export interface Story {
  id: string;
  authorId: string;
  image: string;
  views: string[];
  createdAt: Date;
}
