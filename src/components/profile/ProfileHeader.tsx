import React, { useState } from 'react';
import { MapPin, Calendar, UserPlus, MessageCircle, Settings } from 'lucide-react';
import { User } from '../../data/types';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { useAuthStore } from '../../context/authStore';

interface ProfileHeaderProps {
  user: User;
  isOwnProfile?: boolean;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ user, isOwnProfile = false }) => {
  const { currentUser } = useAuthStore();
  const [isFollowing, setIsFollowing] = useState(false);
  const isFriend = currentUser ? user.friends.includes(currentUser.id) : false;

  const stats = [
    { label: '动态', value: user.posts.length },
    { label: '好友', value: user.friends.length },
    { label: '关注', value: Math.floor(Math.random() * 500) + 100 }
  ];

  return (
    <div className="relative">
      <div className="h-48 md:h-64 bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-cyan-400 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative -mt-20">
        <div className="flex flex-col md:flex-row items-start md:items-end gap-6 mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full p-1">
              <Avatar 
                src={user.avatar} 
                alt={user.username}
                size="xl"
                className="border-4 border-black"
              />
            </div>
          </div>

          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <div>
                <h1 className="text-3xl font-bold text-white mb-1">{user.username}</h1>
                <p className="text-gray-400">{user.bio}</p>
              </div>
              
              {!isOwnProfile && (
                <div className="flex gap-2">
                  <Button 
                    variant={isFollowing ? 'secondary' : 'primary'}
                    onClick={() => setIsFollowing(!isFollowing)}
                  >
                    <UserPlus className="w-4 h-4" />
                    {isFollowing ? '已关注' : '关注'}
                  </Button>
                  <Button variant="secondary">
                    <MessageCircle className="w-4 h-4" />
                    发消息
                  </Button>
                </div>
              )}

              {isOwnProfile && (
                <Button variant="secondary">
                  <Settings className="w-4 h-4" />
                  编辑资料
                </Button>
              )}
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-300">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>地球</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>加入于 {user.createdAt.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' })}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-8 border-b border-white/10 pb-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center cursor-pointer hover:text-cyan-400 transition-colors">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
