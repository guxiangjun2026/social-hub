import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Image, Smile, X, Send } from 'lucide-react';
import { Avatar } from '../components/common/Avatar';
import { Button } from '../components/common/Button';
import { useAuthStore } from '../context/authStore';
import { useFeedStore } from '../context/feedStore';

export const ComposePage: React.FC = () => {
  const [content, setContent] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [isPosting, setIsPosting] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useAuthStore();
  const { addPost } = useFeedStore();

  const handlePost = async () => {
    if (!content.trim() && images.length === 0) return;
    
    setIsPosting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (currentUser) {
      addPost({
        authorId: currentUser.id,
        content: content.trim(),
        images
      });
    }
    
    setIsPosting(false);
    navigate('/');
  };

  const handleAddImage = () => {
    const newImage = `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=800&h=600&fit=crop`;
    if (images.length < 4) {
      setImages([...images, `https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop`]);
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
          <div className="p-6">
            <div className="flex items-start gap-4">
              <Avatar 
                src={currentUser?.avatar} 
                alt={currentUser?.username || ''} 
                size="lg"
              />
              <div className="flex-1">
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="分享你的想法..."
                  className="w-full bg-transparent text-white placeholder-gray-400 text-lg resize-none focus:outline-none min-h-[120px]"
                  rows={5}
                />
              </div>
            </div>

            {images.length > 0 && (
              <div className={`grid gap-2 mt-4 ${
                images.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
              }`}>
                {images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt=""
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <button
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-2 right-2 p-2 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={handleAddImage}
                disabled={images.length >= 4}
                className="p-3 rounded-full bg-white/5 text-cyan-400 hover:bg-cyan-400/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Image className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-full bg-white/5 text-cyan-400 hover:bg-cyan-400/20 transition-all">
                <Smile className="w-5 h-5" />
              </button>
            </div>

            <Button
              onClick={handlePost}
              disabled={(!content.trim() && images.length === 0) || isPosting}
              className="min-w-[120px]"
            >
              {isPosting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  发布
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="mt-8 p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-4">发布提示</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
              可以发布图片、文字或两者结合
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
              最多支持4张图片
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
              请遵守社区规范，发布积极健康的内容
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
              你的动态将展示给关注你的人
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
