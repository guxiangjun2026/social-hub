import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Users, MessageCircle, PlusSquare, Search, Bell } from 'lucide-react';
import { useAuthStore } from '../../context/authStore';
import { Avatar } from '../common/Avatar';

export const Header: React.FC = () => {
  const { currentUser } = useAuthStore();
  const location = useLocation();

  const navItems = [
    { icon: Home, path: '/', label: '首页' },
    { icon: Users, path: '/friends', label: '好友' },
    { icon: MessageCircle, path: '/messages', label: '消息' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="text-white font-bold text-xl hidden sm:block">SocialHub</span>
        </Link>

        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索用户、动态..."
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all"
            />
          </div>
        </div>

        <nav className="flex items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  p-2 rounded-full transition-all duration-300
                  ${isActive 
                    ? 'bg-cyan-500/20 text-cyan-400' 
                    : 'text-gray-400 hover:text-white hover:bg-white/10'}
                `}
                title={item.label}
              >
                <Icon className="w-6 h-6" />
              </Link>
            );
          })}
          
          <Link
            to="/compose"
            className="p-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:scale-110 transition-transform"
            title="发布动态"
          >
            <PlusSquare className="w-6 h-6" />
          </Link>

          <Link
            to="/messages"
            className="relative p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            title="通知"
          >
            <Bell className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </Link>

          <Link to="/profile" className="ml-2">
            <Avatar 
              src={currentUser?.avatar} 
              alt={currentUser?.username || 'User'}
              size="md"
              showRing
            />
          </Link>
        </nav>
      </div>
    </header>
  );
};
