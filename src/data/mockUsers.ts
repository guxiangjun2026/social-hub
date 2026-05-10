import { User } from './types';

export const mockUsers: User[] = [
  {
    id: 'user1',
    username: 'TechExplorer',
    email: 'tech@example.com',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    bio: '热爱科技的探索者，关注AI和区块链技术',
    friends: ['user2', 'user3', 'user4', 'user5'],
    posts: ['post1', 'post2'],
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'user2',
    username: 'DesignMaster',
    email: 'design@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    bio: '设计师，专注于用户体验和界面美学',
    friends: ['user1', 'user3', 'user6'],
    posts: ['post3', 'post4'],
    createdAt: new Date('2024-02-20')
  },
  {
    id: 'user3',
    username: 'CodeWarrior',
    email: 'code@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: '全栈开发工程师，开源爱好者',
    friends: ['user1', 'user2', 'user4'],
    posts: ['post5'],
    createdAt: new Date('2024-03-10')
  },
  {
    id: 'user4',
    username: 'TravelBug',
    email: 'travel@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: '旅行摄影师，用镜头记录世界',
    friends: ['user1', 'user3', 'user7'],
    posts: ['post6', 'post7'],
    createdAt: new Date('2024-04-05')
  },
  {
    id: 'user5',
    username: 'MusicSoul',
    email: 'music@example.com',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop&crop=face',
    bio: '独立音乐制作人，音乐改变生活',
    friends: ['user1', 'user6', 'user8'],
    posts: ['post8'],
    createdAt: new Date('2024-05-12')
  },
  {
    id: 'user6',
    username: 'FoodieChef',
    email: 'food@example.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    bio: '美食博主，热爱烹饪和探店',
    friends: ['user2', 'user5', 'user9'],
    posts: ['post9', 'post10'],
    createdAt: new Date('2024-06-18')
  },
  {
    id: 'user7',
    username: 'ArtSpirit',
    email: 'art@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    bio: '数字艺术家，创作NFT艺术作品',
    friends: ['user4', 'user10'],
    posts: ['post11'],
    createdAt: new Date('2024-07-22')
  },
  {
    id: 'user8',
    username: 'GamerPro',
    email: 'gamer@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    bio: '电竞选手，游戏攻略创作者',
    friends: ['user5', 'user11'],
    posts: ['post12'],
    createdAt: new Date('2024-08-30')
  },
  {
    id: 'user9',
    username: 'BookWorm',
    email: 'book@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bio: '书评人，每年阅读100本书',
    friends: ['user6', 'user10'],
    posts: ['post13'],
    createdAt: new Date('2024-09-14')
  },
  {
    id: 'user10',
    username: 'FitnessFreak',
    email: 'fitness@example.com',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    bio: '健身教练，健康生活方式倡导者',
    friends: ['user7', 'user9', 'user11'],
    posts: ['post14', 'post15'],
    createdAt: new Date('2024-10-20')
  },
  {
    id: 'user11',
    username: 'StartupFounder',
    email: 'startup@example.com',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
    bio: '创业者，专注科技创新领域',
    friends: ['user8', 'user10'],
    posts: ['post16'],
    createdAt: new Date('2024-11-05')
  },
  {
    id: 'user12',
    username: 'NatureLover',
    email: 'nature@example.com',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face',
    bio: '自然摄影师，保护环境从我做起',
    friends: ['user13', 'user14'],
    posts: ['post17'],
    createdAt: new Date('2024-11-25')
  },
  {
    id: 'user13',
    username: 'ScienceGeek',
    email: 'science@example.com',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    bio: '物理学博士，科学传播者',
    friends: ['user12', 'user15'],
    posts: ['post18'],
    createdAt: new Date('2024-12-10')
  },
  {
    id: 'user14',
    username: 'MovieBuff',
    email: 'movie@example.com',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    bio: '影评人，电影节评委',
    friends: ['user12', 'user15'],
    posts: ['post19'],
    createdAt: new Date('2025-01-02')
  },
  {
    id: 'user15',
    username: 'PhotoArtist',
    email: 'photo@example.com',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    bio: '街头摄影师，捕捉城市瞬间',
    friends: ['user13', 'user14'],
    posts: ['post20'],
    createdAt: new Date('2025-01-15')
  }
];

export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const getFriendsByUserId = (userId: string): User[] => {
  const user = getUserById(userId);
  if (!user) return [];
  return mockUsers.filter(u => user.friends.includes(u.id));
};
