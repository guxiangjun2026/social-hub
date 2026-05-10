import { create } from 'zustand';
import { Post, Comment } from '../data/types';
import { mockPosts, getFeedPosts } from '../data/mockPosts';

interface FeedState {
  posts: Post[];
  userPosts: Post[];
  addPost: (post: Omit<Post, 'id' | 'createdAt' | 'likes' | 'comments' | 'shares'>) => void;
  likePost: (postId: string, userId: string) => void;
  unlikePost: (postId: string, userId: string) => void;
  addComment: (postId: string, comment: Omit<Comment, 'id' | 'createdAt'>) => void;
  sharePost: (postId: string) => void;
  loadFeed: (friendIds: string[]) => void;
  loadUserPosts: (authorId: string) => void;
}

export const useFeedStore = create<FeedState>((set, get) => ({
  posts: [],
  userPosts: [],
  
  addPost: (postData) => {
    const newPost: Post = {
      ...postData,
      id: `post${Date.now()}`,
      createdAt: new Date(),
      likes: [],
      comments: [],
      shares: 0
    };
    
    set((state) => ({
      posts: [newPost, ...state.posts],
      userPosts: [newPost, ...state.userPosts]
    }));
  },
  
  likePost: (postId: string, userId: string) => {
    set((state) => ({
      posts: state.posts.map(post =>
        post.id === postId
          ? { ...post, likes: [...post.likes, userId] }
          : post
      ),
      userPosts: state.userPosts.map(post =>
        post.id === postId
          ? { ...post, likes: [...post.likes, userId] }
          : post
      )
    }));
  },
  
  unlikePost: (postId: string, userId: string) => {
    set((state) => ({
      posts: state.posts.map(post =>
        post.id === postId
          ? { ...post, likes: post.likes.filter(id => id !== userId) }
          : post
      ),
      userPosts: state.userPosts.map(post =>
        post.id === postId
          ? { ...post, likes: post.likes.filter(id => id !== userId) }
          : post
      )
    }));
  },
  
  addComment: (postId: string, commentData) => {
    const newComment: Comment = {
      ...commentData,
      id: `comment${Date.now()}`,
      createdAt: new Date()
    };
    
    set((state) => ({
      posts: state.posts.map(post =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      ),
      userPosts: state.userPosts.map(post =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    }));
  },
  
  sharePost: (postId: string) => {
    set((state) => ({
      posts: state.posts.map(post =>
        post.id === postId
          ? { ...post, shares: post.shares + 1 }
          : post
      ),
      userPosts: state.userPosts.map(post =>
        post.id === postId
          ? { ...post, shares: post.shares + 1 }
          : post
      )
    }));
  },
  
  loadFeed: (friendIds: string[]) => {
    const feedPosts = getFeedPosts(friendIds);
    set({ posts: feedPosts });
  },
  
  loadUserPosts: (authorId: string) => {
    const userPosts = mockPosts.filter(post => post.authorId === authorId);
    set({ userPosts });
  }
}));
