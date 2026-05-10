import React from 'react';
import { Bell, MessageCircle } from 'lucide-react';
import { NotificationItem } from '../components/messages/NotificationItem';
import { mockNotifications } from '../data/mockNotifications';

export const MessagesPage: React.FC = () => {
  const unreadNotifications = mockNotifications.filter(n => !n.read);
  const readNotifications = mockNotifications.filter(n => n.read);

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">消息中心</h1>
          <p className="text-gray-400">查看你的通知和互动</p>
        </div>

        <div className="space-y-8">
          {unreadNotifications.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-5 h-5 text-cyan-400" />
                <h2 className="text-xl font-semibold text-white">新通知</h2>
                <span className="bg-cyan-400 text-black text-xs font-bold px-2 py-1 rounded-full">
                  {unreadNotifications.length}
                </span>
              </div>
              <div className="space-y-3">
                {unreadNotifications.map((notification) => (
                  <NotificationItem 
                    key={notification.id} 
                    notification={notification} 
                  />
                ))}
              </div>
            </section>
          )}

          {readNotifications.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-white mb-4">更早的通知</h2>
              <div className="space-y-3">
                {readNotifications.map((notification) => (
                  <NotificationItem 
                    key={notification.id} 
                    notification={notification} 
                  />
                ))}
              </div>
            </section>
          )}

          {mockNotifications.length === 0 && (
            <div className="text-center py-16">
              <MessageCircle className="w-20 h-20 text-gray-600 mx-auto mb-6" />
              <h3 className="text-2xl font-semibold text-white mb-3">暂无通知</h3>
              <p className="text-gray-400 max-w-md mx-auto">
                当有人关注你、点赞或评论你的动态时，这里会显示通知
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
