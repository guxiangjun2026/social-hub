import { Notification, Story } from './types';

export const mockNotifications: Notification[] = [
  {
    id: 'notif1',
    type: 'like',
    fromUserId: 'user2',
    postId: 'post1',
    read: false,
    createdAt: new Date('2025-01-20T14:30:00')
  },
  {
    id: 'notif2',
    type: 'comment',
    fromUserId: 'user3',
    postId: 'post1',
    read: false,
    createdAt: new Date('2025-01-20T13:15:00')
  },
  {
    id: 'notif3',
    type: 'friend',
    fromUserId: 'user4',
    read: true,
    createdAt: new Date('2025-01-19T10:00:00')
  },
  {
    id: 'notif4',
    type: 'like',
    fromUserId: 'user5',
    postId: 'post2',
    read: true,
    createdAt: new Date('2025-01-18T16:45:00')
  },
  {
    id: 'notif5',
    type: 'share',
    fromUserId: 'user6',
    postId: 'post1',
    read: true,
    createdAt: new Date('2025-01-17T09:20:00')
  },
  {
    id: 'notif6',
    type: 'comment',
    fromUserId: 'user7',
    postId: 'post2',
    read: true,
    createdAt: new Date('2025-01-16T14:30:00')
  },
  {
    id: 'notif7',
    type: 'like',
    fromUserId: 'user8',
    postId: 'post1',
    read: false,
    createdAt: new Date('2025-01-20T15:00:00')
  },
  {
    id: 'notif8',
    type: 'friend',
    fromUserId: 'user9',
    read: false,
    createdAt: new Date('2025-01-20T11:30:00')
  }
];

export const mockStories: Story[] = [
  {
    id: 'story1',
    authorId: 'user2',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=600&fit=crop',
    views: ['user1', 'user3'],
    createdAt: new Date('2025-01-20T08:00:00')
  },
  {
    id: 'story2',
    authorId: 'user3',
    image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=400&h=600&fit=crop',
    views: ['user1', 'user2'],
    createdAt: new Date('2025-01-20T07:30:00')
  },
  {
    id: 'story3',
    authorId: 'user4',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=600&fit=crop',
    views: ['user1'],
    createdAt: new Date('2025-01-19T20:00:00')
  },
  {
    id: 'story4',
    authorId: 'user5',
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=600&fit=crop',
    views: ['user2', 'user3', 'user4'],
    createdAt: new Date('2025-01-19T15:30:00')
  },
  {
    id: 'story5',
    authorId: 'user6',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=600&fit=crop',
    views: ['user5'],
    createdAt: new Date('2025-01-19T12:00:00')
  },
  {
    id: 'story6',
    authorId: 'user7',
    image: 'https://images.unsplash.com/photo-1515630278258-407f66498911?w=400&h=600&fit=crop',
    views: ['user1', 'user4'],
    createdAt: new Date('2025-01-18T18:45:00')
  }
];

export const getNotificationsByUserId = (userId: string): Notification[] => {
  return mockNotifications.filter(notif => !notif.read);
};

export const getStoriesByUserId = (userId: string): Story[] => {
  return mockStories.filter(story => !story.views.includes(userId));
};
