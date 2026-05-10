import React, { useState } from 'react';
import { Heart } from 'lucide-react';

interface LikeButtonProps {
  isLiked: boolean;
  likesCount: number;
  onToggle: () => void;
}

export const LikeButton: React.FC<LikeButtonProps> = ({ isLiked, likesCount, onToggle }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    onToggle();
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <button
      onClick={handleClick}
      className={`
        flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300
        ${isLiked 
          ? 'text-red-500 bg-red-500/10' 
          : 'text-gray-400 hover:text-red-500 hover:bg-red-500/10'}
      `}
    >
      <Heart 
        className={`
          w-5 h-5 transition-all duration-300
          ${isLiked ? 'fill-current scale-110' : ''}
          ${isAnimating ? 'scale-150' : ''}
        `} 
      />
      <span className="text-sm font-medium">
        {likesCount > 0 ? likesCount : ''}
      </span>
      
      {isAnimating && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-red-500 rounded-full animate-particle"
              style={{
                left: '50%',
                top: '50%',
                transform: `rotate(${i * 60}deg) translateY(-20px)`,
                animation: 'particle 0.5s ease-out forwards'
              }}
            />
          ))}
        </div>
      )}
    </button>
  );
};
