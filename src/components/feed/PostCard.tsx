import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { Post } from '../../data/types';
import { Avatar } from '../common/Avatar';
import { LikeButton } from './LikeButton';
import { getUserById } from '../../data/mockUsers';
import { useAuthStore } from '../../context/authStore';
import { useFeedStore } from '../../context/feedStore';
import { formatDate } from '../../utils/formatDate';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const author = getUserById(post.authorId);
  const { currentUser } = useAuthStore();
  const { likePost, unlikePost, addComment } = useFeedStore();

  if (!author) return null;

  const isLiked = currentUser ? post.likes.includes(currentUser.id) : false;
  const likesCount = post.likes.length;

  const handleLikeToggle = () => {
    if (!currentUser) return;
    if (isLiked) {
      unlikePost(post.id, currentUser.id);
    } else {
      likePost(post.id, currentUser.id);
    }
  };

  const handleAddComment = () => {
    if (!currentUser || !commentText.trim()) return;
    addComment(post.id, {
      authorId: currentUser.id,
      content: commentText.trim()
    });
    setCommentText('');
  };

  return (
    <article className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5">
      <div className="p-4">
        <div className="flex items-start justify-between mb-4">
          <Link to={`/profile/${author.id}`} className="flex items-center gap-3 group">
            <Avatar src={author.avatar} alt={author.username} size="lg" />
            <div>
              <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors">
                {author.username}
              </h3>
              <p className="text-sm text-gray-400">
                {formatDate(post.createdAt)}
              </p>
            </div>
          </Link>
          <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>

        <p className="text-white/90 leading-relaxed mb-4 whitespace-pre-wrap">
          {post.content}
        </p>

        {post.images.length > 0 && (
          <div className={`grid gap-2 mb-4 ${
            post.images.length === 1 ? 'grid-cols-1' :
            post.images.length === 2 ? 'grid-cols-2' :
            'grid-cols-2'
          }`}>
            {post.images.map((image, index) => (
              <div 
                key={index}
                className={`
                  relative overflow-hidden rounded-xl bg-white/5
                  ${post.images.length === 3 && index === 0 ? 'row-span-2' : ''}
                `}
              >
                <img
                  src={image}
                  alt=""
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-4 pt-4 border-t border-white/10">
          <LikeButton 
            isLiked={isLiked}
            likesCount={likesCount}
            onToggle={handleLikeToggle}
          />
          
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            {post.comments.length > 0 && (
              <span className="text-sm">{post.comments.length}</span>
            )}
          </button>
          
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-400 hover:text-green-400 hover:bg-green-400/10 transition-all">
            <Share2 className="w-5 h-5" />
            {post.shares > 0 && (
              <span className="text-sm">{post.shares}</span>
            )}
          </button>
        </div>

        {showComments && (
          <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
            {post.comments.map((comment) => {
              const commentAuthor = getUserById(comment.authorId);
              if (!commentAuthor) return null;
              
              return (
                <div key={comment.id} className="flex gap-3">
                  <Avatar src={commentAuthor.avatar} alt={commentAuthor.username} size="sm" />
                  <div className="flex-1 bg-white/5 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-white">{commentAuthor.username}</span>
                      <span className="text-xs text-gray-400">{formatDate(comment.createdAt)}</span>
                    </div>
                    <p className="text-sm text-gray-300">{comment.content}</p>
                  </div>
                </div>
              );
            })}
            
            <div className="flex gap-3 pt-2">
              <Avatar src={currentUser?.avatar} alt={currentUser?.username || ''} size="sm" />
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                  placeholder="写下你的评论..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 transition-colors"
                />
                <button
                  onClick={handleAddComment}
                  disabled={!commentText.trim()}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-full text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  发送
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
