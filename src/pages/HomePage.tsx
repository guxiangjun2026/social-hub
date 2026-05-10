import React, { useEffect } from 'react';
import { PostCard } from '../components/feed/PostCard';
import { StoryCircle, AddStoryCircle } from '../components/feed/StoryCircle';
import { useAuthStore } from '../context/authStore';
import { useFeedStore } from '../context/feedStore';
import { mockStories } from '../data/mockNotifications';

export const HomePage: React.FC = () => {
  const { currentUser } = useAuthStore();
  const { posts, loadFeed } = useFeedStore();

  useEffect(() => {
    if (currentUser) {
      loadFeed(currentUser.friends);
    }
  }, [currentUser, loadFeed]);

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 mb-6 overflow-x-auto">
          <div className="flex gap-4 min-w-max">
            <AddStoryCircle />
            {mockStories.map((story) => (
              <StoryCircle key={story.id} story={story} />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {posts.length > 0 ? (
            posts.map((post, index) => (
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
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-xl font-semibold text-white mb-2">暂无动态</h3>
              <p className="text-gray-400">关注更多人来查看他们的动态吧</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
