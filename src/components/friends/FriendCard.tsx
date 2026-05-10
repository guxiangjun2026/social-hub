import React from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, MessageCircle, UserMinus } from 'lucide-react';
import { User } from '../../data/types';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';

interface FriendCardProps {
  user: User;
  isFriend?: boolean;
  showActions?: boolean;
  onAddFriend?: () => void;
  onRemoveFriend?: () => void;
}

export const FriendCard: React.FC<FriendCardProps> = ({
  user,
  isFriend = false,
  showActions = true,
  onAddFriend,
  onRemoveFriend
}) => {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5 group">
      <div className="flex flex-col items-center text-center">
        <Link to={`/profile/${user.id}`} className="mb-4">
          <Avatar 
            src={user.avatar} 
            alt={user.username} 
            size="xl"
            showRing
            className="group-hover:scale-110 transition-transform duration-300"
          />
        </Link>
        
        <Link to={`/profile/${user.id}`}>
          <h3 className="text-lg font-semibold text-white mb-2 hover:text-cyan-400 transition-colors">
            {user.username}
          </h3>
        </Link>
        
        <p className="text-sm text-gray-400 mb-4 line-clamp-2 px-2">
          {user.bio}
        </p>

        <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
          <span>{user.friends.length} 好友</span>
          <span>•</span>
          <span>{user.posts.length} 动态</span>
        </div>

        {showActions && (
          <div className="flex gap-2 w-full">
            {isFriend ? (
              <>
                <Button 
                  variant="primary" 
                  size="sm" 
                  className="flex-1"
                  onClick={onRemoveFriend}
                >
                  <UserMinus className="w-4 h-4" />
                  取消关注
                </Button>
                <Button variant="secondary" size="sm">
                  <MessageCircle className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <Button 
                variant="primary" 
                size="sm" 
                className="flex-1"
                onClick={onAddFriend}
              >
                <UserPlus className="w-4 h-4" />
                加为好友
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
