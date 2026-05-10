import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, UserPlus, Share2 } from 'lucide-react';
import { Notification as NotificationType } from '../../data/types';
import { Avatar } from '../common/Avatar';
import { getUserById } from '../../data/mockUsers';
import { formatDate } from '../../utils/formatDate';

interface NotificationItemProps {
  notification: NotificationType;
  onClick?: () => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onClick }) => {
  const fromUser = getUserById(notification.fromUserId);
  
  if (!fromUser) return null;

  const getIcon = () => {
    switch (notification.type) {
      case 'like':
        return <Heart className="w-5 h-5 text-red-500 fill-current" />;
      case 'comment':
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      case 'friend':
        return <UserPlus className="w-5 h-5 text-green-500" />;
      case 'share':
        return <Share2 className="w-5 h-5 text-purple-500" />;
      default:
        return null;
    }
  };

  const getMessage = () => {
    switch (notification.type) {
      case 'like':
        return '赞了你的动态';
      case 'comment':
        return '评论了你的动态';
      case 'friend':
        return '关注了你';
      case 'share':
        return '分享了你的动态';
      default:
        return '';
    }
  };

  const getBgColor = () => {
    switch (notification.type) {
      case 'like':
        return 'bg-red-500/20';
      case 'comment':
        return 'bg-blue-500/20';
      case 'friend':
        return 'bg-green-500/20';
      case 'share':
        return 'bg-purple-500/20';
      default:
        return 'bg-gray-500/20';
    }
  };

  return (
    <div 
      className={`
        flex items-start gap-4 p-4 rounded-xl transition-all duration-300 cursor-pointer
        ${notification.read 
          ? 'bg-white/5 hover:bg-white/10' 
          : 'bg-cyan-500/5 hover:bg-cyan-500/10 border-l-4 border-cyan-400'}
      `}
      onClick={onClick}
    >
      <Link to={`/profile/${fromUser.id}`}>
        <Avatar 
          src={fromUser.avatar} 
          alt={fromUser.username}
          size="lg"
        />
      </Link>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Link 
              to={`/profile/${fromUser.id}`}
              className="font-semibold text-white hover:text-cyan-400 transition-colors"
            >
              {fromUser.username}
            </Link>
            <span className="text-gray-300">{getMessage()}</span>
          </div>
          <div className={`p-2 rounded-full ${getBgColor()} flex-shrink-0`}>
            {getIcon()}
          </div>
        </div>
        
        <p className="text-sm text-gray-400 mt-1">
          {formatDate(notification.createdAt)}
        </p>
      </div>
      
      {!notification.read && (
        <div className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0 mt-2"></div>
      )}
    </div>
  );
};
