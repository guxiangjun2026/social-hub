import React, { useState } from 'react';
import { Search, Users } from 'lucide-react';
import { FriendCard } from '../components/friends/FriendCard';
import { mockUsers, getFriendsByUserId } from '../data/mockUsers';
import { useAuthStore } from '../context/authStore';

export const FriendsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'friends' | 'requests' | 'suggestions'>('friends');
  const [searchQuery, setSearchQuery] = useState('');
  const { currentUser } = useAuthStore();

  const friends = currentUser ? getFriendsByUserId(currentUser.id) : [];
  const suggestions = mockUsers.filter(
    user => !currentUser?.friends.includes(user.id) && user.id !== currentUser?.id
  ).slice(0, 6);

  const filteredFriends = friends.filter(friend =>
    friend.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">好友</h1>
          <p className="text-gray-400">管理你的社交圈</p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索好友..."
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 transition-all"
            />
          </div>

          <div className="flex gap-2 bg-white/5 rounded-xl p-1">
            {[
              { key: 'friends', label: '好友', count: friends.length },
              { key: 'requests', label: '请求', count: 0 },
              { key: 'suggestions', label: '推荐', count: suggestions.length }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`
                  px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2
                  ${activeTab === tab.key 
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white' 
                    : 'text-gray-400 hover:text-white'}
                `}
              >
                {tab.label}
                <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'friends' && (
          <div>
            {filteredFriends.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFriends.map((friend, index) => (
                  <div
                    key={friend.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <FriendCard user={friend} isFriend />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">暂无好友</h3>
                <p className="text-gray-400">探索推荐好友，开始你的社交之旅</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">暂无好友请求</h3>
            <p className="text-gray-400">当有人关注你时，会在这里显示</p>
          </div>
        )}

        {activeTab === 'suggestions' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestions.map((user, index) => (
              <div
                key={user.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <FriendCard user={user} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
