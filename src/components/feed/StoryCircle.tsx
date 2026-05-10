import React from 'react';
import { Plus } from 'lucide-react';
import { Avatar } from '../common/Avatar';
import { Story } from '../../data/types';
import { getUserById } from '../../data/mockUsers';

interface StoryCircleProps {
  story: Story;
  onClick?: () => void;
}

export const StoryCircle: React.FC<StoryCircleProps> = ({ story, onClick }) => {
  const author = getUserById(story.authorId);

  if (!author) return null;

  return (
    <div 
      className="flex flex-col items-center gap-2 cursor-pointer group"
      onClick={onClick}
    >
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full p-0.5"></div>
        <div className="relative bg-gray-900 p-0.5 rounded-full">
          <Avatar 
            src={author.avatar} 
            alt={author.username}
            size="lg"
            className="group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-cyan-400 text-black text-xs font-bold px-2 py-0.5 rounded-full">
          NEW
        </div>
      </div>
      <span className="text-xs text-gray-300 group-hover:text-white transition-colors truncate w-16 text-center">
        {author.username}
      </span>
    </div>
  );
};

interface AddStoryCircleProps {
  onClick?: () => void;
}

export const AddStoryCircle: React.FC<AddStoryCircleProps> = ({ onClick }) => {
  return (
    <div 
      className="flex flex-col items-center gap-2 cursor-pointer group"
      onClick={onClick}
    >
      <div className="relative">
        <div className="w-14 h-14 rounded-full bg-white/10 border-2 border-dashed border-gray-500 flex items-center justify-center group-hover:border-cyan-400 transition-colors">
          <Plus className="w-6 h-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
        </div>
      </div>
      <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
        添加故事
      </span>
    </div>
  );
};
