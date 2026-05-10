import { Post } from './types';

export const mockPosts: Post[] = [
  {
    id: 'post1',
    authorId: 'user1',
    content: '刚刚体验了最新的AI助手，震惊于它的创作能力！未来已来，你准备好了吗？🤖✨ #科技 #AI',
    images: ['https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop'],
    likes: ['user2', 'user3', 'user4', 'user5', 'user6'],
    comments: [
      { id: 'comment1', authorId: 'user2', content: '确实很强大！', createdAt: new Date('2025-01-20T10:30:00') },
      { id: 'comment2', authorId: 'user3', content: '期待体验一下', createdAt: new Date('2025-01-20T11:45:00') }
    ],
    shares: 12,
    createdAt: new Date('2025-01-20T09:00:00')
  },
  {
    id: 'post2',
    authorId: 'user1',
    content: '区块链技术正在改变金融行业，去中心化的未来值得我们期待！',
    images: [],
    likes: ['user3', 'user4'],
    comments: [],
    shares: 5,
    createdAt: new Date('2025-01-18T15:20:00')
  },
  {
    id: 'post3',
    authorId: 'user2',
    content: '最新设计作品出炉！这是一套极简风格的UI套件，希望能给大家带来灵感。',
    images: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop'
    ],
    likes: ['user1', 'user4', 'user5', 'user6', 'user7', 'user8'],
    comments: [
      { id: 'comment3', authorId: 'user1', content: '太漂亮了！', createdAt: new Date('2025-01-19T14:00:00') }
    ],
    shares: 23,
    createdAt: new Date('2025-01-19T12:00:00')
  },
  {
    id: 'post4',
    authorId: 'user2',
    content: '设计最重要的不是好看，而是解决问题。保持简洁，聚焦核心功能。',
    images: [],
    likes: ['user1', 'user3'],
    comments: [
      { id: 'comment4', authorId: 'user3', content: '说得很对！', createdAt: new Date('2025-01-17T09:30:00') }
    ],
    shares: 8,
    createdAt: new Date('2025-01-17T08:00:00')
  },
  {
    id: 'post5',
    authorId: 'user3',
    content: '开源精神万岁！刚开源了一个React组件库，欢迎大家使用和贡献代码 🚀',
    images: ['https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=600&fit=crop'],
    likes: ['user1', 'user2', 'user4', 'user5'],
    comments: [
      { id: 'comment5', authorId: 'user1', content: '已Star，期待更多功能！', createdAt: new Date('2025-01-16T16:20:00') }
    ],
    shares: 15,
    createdAt: new Date('2025-01-16T15:00:00')
  },
  {
    id: 'post6',
    authorId: 'user4',
    content: '日本京都的清晨，樱花季就要来了🌸 这张照片是在清水寺附近拍摄的',
    images: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&h=600&fit=crop'
    ],
    likes: ['user1', 'user2', 'user6', 'user7', 'user8', 'user9', 'user10'],
    comments: [
      { id: 'comment6', authorId: 'user6', content: '好美！好想去！', createdAt: new Date('2025-01-15T11:00:00') },
      { id: 'comment7', authorId: 'user7', content: '照片拍得真好', createdAt: new Date('2025-01-15T12:30:00') }
    ],
    shares: 45,
    createdAt: new Date('2025-01-15T10:00:00')
  },
  {
    id: 'post7',
    authorId: 'user4',
    content: '冰岛的极光，宇宙的馈赠。当我亲眼看到的那一刻，眼泪都快流下来了',
    images: ['https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&h=600&fit=crop'],
    likes: ['user1', 'user2', 'user3', 'user5', 'user6', 'user7', 'user8', 'user9', 'user10', 'user11'],
    comments: [],
    shares: 67,
    createdAt: new Date('2025-01-13T20:00:00')
  },
  {
    id: 'post8',
    authorId: 'user5',
    content: '新专辑终于完成了！这是一张融合电子音乐和中国传统乐器的实验专辑，希望能给大家带来惊喜 🎵',
    images: ['https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop'],
    likes: ['user1', 'user6', 'user8', 'user10'],
    comments: [
      { id: 'comment8', authorId: 'user6', content: '期待新专辑！', createdAt: new Date('2025-01-12T09:15:00') }
    ],
    shares: 18,
    createdAt: new Date('2025-01-12T08:00:00')
  },
  {
    id: 'post9',
    authorId: 'user6',
    content: '今天尝试了这家新开的意大利餐厅，招牌意面绝了！强烈推荐给大家 📍',
    images: ['https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&h=600&fit=crop'],
    likes: ['user2', 'user5', 'user9', 'user10'],
    comments: [
      { id: 'comment9', authorId: 'user9', content: '看起来好美味！', createdAt: new Date('2025-01-11T13:20:00') }
    ],
    shares: 22,
    createdAt: new Date('2025-01-11T12:00:00')
  },
  {
    id: 'post10',
    authorId: 'user6',
    content: '周末在家做了个提拉米苏，步骤虽然多但值得！有需要教程的朋友吗？',
    images: ['https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=600&fit=crop'],
    likes: ['user9', 'user10', 'user11'],
    comments: [],
    shares: 11,
    createdAt: new Date('2025-01-10T17:30:00')
  },
  {
    id: 'post11',
    authorId: 'user7',
    content: '刚完成了一件NFT数字艺术品！这是一个关于赛博朋克城市的概念设计 🏙️',
    images: ['https://images.unsplash.com/photo-1515630278258-407f66498911?w=800&h=600&fit=crop'],
    likes: ['user1', 'user2', 'user4', 'user12'],
    comments: [
      { id: 'comment10', authorId: 'user1', content: '赛博朋克风格太酷了！', createdAt: new Date('2025-01-09T14:00:00') }
    ],
    shares: 34,
    createdAt: new Date('2025-01-09T13:00:00')
  },
  {
    id: 'post12',
    authorId: 'user8',
    content: '昨晚的直播观看人数破万了！感谢大家的支持，下周继续带大家上分 🎮',
    images: [],
    likes: ['user5', 'user10', 'user11'],
    comments: [],
    shares: 9,
    createdAt: new Date('2025-01-08T21:00:00')
  },
  {
    id: 'post13',
    authorId: 'user9',
    content: '读完《人类简史》后久久不能平静。作者用宏大的视角讲述了人类从动物到上帝的历程，强烈推荐给每一个想要理解人类过去和未来的人。',
    images: [],
    likes: ['user6', 'user10', 'user12', 'user13'],
    comments: [
      { id: 'comment11', authorId: 'user13', content: '这本书我也超喜欢！', createdAt: new Date('2025-01-07T10:30:00') }
    ],
    shares: 28,
    createdAt: new Date('2025-01-07T09:00:00')
  },
  {
    id: 'post14',
    authorId: 'user10',
    content: '晨跑打卡！每天早起跑步的感觉太棒了，精神一整天 💪',
    images: ['https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=600&fit=crop'],
    likes: ['user6', 'user7', 'user9', 'user11'],
    comments: [
      { id: 'comment12', authorId: 'user6', content: '跑步真的能让人精神！', createdAt: new Date('2025-01-06T07:45:00') }
    ],
    shares: 16,
    createdAt: new Date('2025-01-06T06:30:00')
  },
  {
    id: 'post15',
    authorId: 'user10',
    content: '分享一套我一直在用的健身计划：周一胸、周二背、周三腿、周四肩、周五臂，坚持一个月就能看到明显效果！',
    images: [],
    likes: ['user6', 'user9'],
    comments: [],
    shares: 41,
    createdAt: new Date('2025-01-05T18:00:00')
  },
  {
    id: 'post16',
    authorId: 'user11',
    content: '我们的创业项目获得天使轮融资了！感谢团队的的努力和投资人的信任，未来可期 🚀',
    images: ['https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop'],
    likes: ['user1', 'user2', 'user3', 'user8', 'user10'],
    comments: [
      { id: 'comment13', authorId: 'user1', content: '恭喜恭喜！', createdAt: new Date('2025-01-04T15:20:00') }
    ],
    shares: 52,
    createdAt: new Date('2025-01-04T14:00:00')
  },
  {
    id: 'post17',
    authorId: 'user12',
    content: '在森林深处发现了这个隐秘的瀑布，没有人知道它的存在。我会保守这个秘密 🌿',
    images: ['https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&h=600&fit=crop'],
    likes: ['user4', 'user7', 'user13', 'user14'],
    comments: [],
    shares: 38,
    createdAt: new Date('2025-01-03T16:30:00')
  },
  {
    id: 'post18',
    authorId: 'user13',
    content: '量子计算终于取得了突破性进展！这意味着未来十年，我们将迎来计算能力的指数级增长。科学改变世界！',
    images: [],
    likes: ['user1', 'user2', 'user11', 'user14'],
    comments: [
      { id: 'comment14', authorId: 'user1', content: '期待这一天的到来！', createdAt: new Date('2025-01-02T11:00:00') }
    ],
    shares: 29,
    createdAt: new Date('2025-01-02T10:00:00')
  },
  {
    id: 'post19',
    authorId: 'user14',
    content: '刚刚看完今年的最佳影片提名，每一部都太震撼了！你们最喜欢哪一部？🎬',
    images: ['https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=600&fit=crop'],
    likes: ['user12', 'user15'],
    comments: [
      { id: 'comment15', authorId: 'user12', content: '我都想看！', createdAt: new Date('2025-01-01T20:30:00') }
    ],
    shares: 14,
    createdAt: new Date('2025-01-01T19:00:00')
  },
  {
    id: 'post20',
    authorId: 'user15',
    content: '街头摄影的魅力在于捕捉那些转瞬即逝的瞬间。这是昨晚在霓虹灯下抓拍到的一个女孩 📷',
    images: ['https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800&h=600&fit=crop'],
    likes: ['user2', 'user4', 'user7', 'user12', 'user14'],
    comments: [],
    shares: 27,
    createdAt: new Date('2024-12-31T22:00:00')
  }
];

export const getPostById = (id: string): Post | undefined => {
  return mockPosts.find(post => post.id === id);
};

export const getPostsByAuthorId = (authorId: string): Post[] => {
  return mockPosts.filter(post => post.authorId === authorId);
};

export const getFeedPosts = (friendIds: string[]): Post[] => {
  return mockPosts
    .filter(post => friendIds.includes(post.authorId))
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
};
