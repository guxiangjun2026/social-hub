import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ProfileHeader } from '../components/profile/ProfileHeader';
import { PostCard } from '../components/feed/PostCard';
import { useAuthStore } from '../context/authStore';
import { useFeedStore } from '../context/feedStore';
import { getUserById } from '../data/mockUsers';
import { mockPosts } from '../data/mockPosts';

export const ProfilePage: React.FC = () => {
  const { userId } = useParams<{ userId?: string }>();
  const { currentUser } = useAuthStore();
  const { userPosts, loadUserPosts } = useFeedStore();
  
  const isOwnProfile = !userId || userId === currentUser?.id;
  const profileUser = isOwnProfile 
    ? currentUser 
    : userId 
      ? getUserById(userId) 
      : null;

  useEffect(() => {
    const targetUserId = isOwnProfile ? currentUser?.id : userId;
    if (targetUserId) {
      loadUserPosts(targetUserId);
    }
  }, [isOwnProfile, currentUser?.id, userId, loadUserPosts]);

  if (!profileUser) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h3 className="text-xl font-semibold text-white mb-2">用户不存在</h3>
        </div>
      </div>
    );
  }

  const displayPosts = isOwnProfile ? userPosts : mockPosts.filter(p => p.authorId === profileUser.id);

  return (
    <div className="min-h-screen pt-20 pb-8">
      <ProfileHeader user={profileUser} isOwnProfile={isOwnProfile} />
      
      <div className="max-w-4xl mx-auto px-4 mt-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white">动态</h2>
        </div>

        <div className="space-y-6">
          {displayPosts.length > 0 ? (
            displayPosts.map((post, index) => (
              <div
                key={post.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <PostCard post={post} />
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-white mb-2">暂无动态</h3>
              {isOwnProfile && (
                <p className="text-gray-400">发布你的第一条动态吧！</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
