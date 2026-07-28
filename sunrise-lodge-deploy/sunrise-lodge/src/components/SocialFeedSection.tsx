import React, { useState } from 'react';
import { SOCIAL_POSTS, SOCIAL_LINKS } from '../data/hotelData';
import { SocialPost } from '../types';
import { Heart, MessageCircle, Share2, Instagram, Camera, Sparkles, Check, Send, X, ExternalLink } from 'lucide-react';
import { SocialShareModal } from './SocialShareModal';

interface SocialFeedSectionProps {
  onOpenBooking?: (roomId?: string) => void;
}

export const SocialFeedSection: React.FC<SocialFeedSectionProps> = ({ onOpenBooking }) => {
  const [posts, setPosts] = useState<SocialPost[]>(SOCIAL_POSTS);
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [shareData, setShareData] = useState<{ isOpen: boolean; post: SocialPost | null }>({
    isOpen: false,
    post: null,
  });

  // Share Stay Story State
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [newPostAuthor, setNewPostAuthor] = useState('');
  const [newPostHandle, setNewPostHandle] = useState('');
  const [newPostImage, setNewPostImage] = useState('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800');
  const [newPostCaption, setNewPostCaption] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const toggleLike = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const isLiked = likedPosts[postId];
    setLikedPosts((prev) => ({ ...prev, [postId]: !isLiked }));
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            likesCount: isLiked ? p.likesCount - 1 : p.likesCount + 1,
          };
        }
        return p;
      })
    );
  };

  const handleSharePost = (post: SocialPost, e: React.MouseEvent) => {
    e.stopPropagation();
    setShareData({
      isOpen: true,
      post,
    });
  };

  const handleCreatePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostAuthor || !newPostCaption) return;

    const createdPost: SocialPost = {
      id: `custom-sp-${Date.now()}`,
      authorName: newPostAuthor,
      authorHandle: newPostHandle ? (newPostHandle.startsWith('@') ? newPostHandle : `@${newPostHandle}`) : '@guest_enugu',
      authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      platform: 'instagram',
      image: newPostImage,
      caption: newPostCaption,
      hashtags: ['#SunriseLodgeEnugu', '#GuestStory'],
      likesCount: 1,
      commentsCount: 0,
      location: 'Sunrise Lodge, Enugu',
      date: 'Just now',
    };

    setPosts([createdPost, ...posts]);
    setSubmittedMessage(true);
    setTimeout(() => {
      setSubmittedMessage(false);
      setIsSubmitModalOpen(false);
      setNewPostAuthor('');
      setNewPostHandle('');
      setNewPostCaption('');
    }, 2000);
  };

  return (
    <section className="space-y-8 my-12">
      {/* Header & Banner */}
      <div className="bg-white rounded-[32px] p-6 sm:p-10 border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#3d2b1f] text-xs font-bold uppercase tracking-wider">
              <Instagram className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>GUEST MOMENTS & SOCIAL WALL</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3d2b1f]">
              Tagged on #SunriseLodgeEnugu
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Explore authentic moments captured by our guests during their stay. Follow our official channels or share your own experience to be featured on our live gallery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={SOCIAL_LINKS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#3d2b1f] text-white text-xs font-bold hover:bg-[#5a4030] transition-all shadow-xs flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <Instagram className="w-4 h-4 text-[#d4af37]" />
              <span>Follow {SOCIAL_LINKS.instagram.handle}</span>
            </a>
            <button
              onClick={() => setIsSubmitModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#d4af37] text-[#3d2b1f] text-xs font-bold hover:bg-[#c39f2f] transition-all shadow-xs flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <Camera className="w-4 h-4 text-[#3d2b1f]" />
              <span>Share Your Moment</span>
            </button>
          </div>
        </div>

        {/* Live Social Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-stone-100">
          <a
            href={SOCIAL_LINKS.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 border border-purple-100 flex items-center justify-between group hover:shadow-sm transition-all"
          >
            <div>
              <div className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">Instagram</div>
              <div className="text-sm font-bold text-[#3d2b1f] group-hover:text-purple-700">{SOCIAL_LINKS.instagram.followers} Followers</div>
            </div>
            <Instagram className="w-5 h-5 text-pink-600 shrink-0" />
          </a>

          <a
            href={SOCIAL_LINKS.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-between group hover:shadow-sm transition-all"
          >
            <div>
              <div className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">WhatsApp</div>
              <div className="text-sm font-bold text-[#3d2b1f] group-hover:text-emerald-700">Instant Chat</div>
            </div>
            <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          </a>

          <a
            href={SOCIAL_LINKS.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-between group hover:shadow-sm transition-all"
          >
            <div>
              <div className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">Facebook</div>
              <div className="text-sm font-bold text-[#3d2b1f] group-hover:text-blue-700">{SOCIAL_LINKS.facebook.followers} Likes</div>
            </div>
            <ExternalLink className="w-5 h-5 text-blue-600 shrink-0" />
          </a>

          <a
            href={SOCIAL_LINKS.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-2xl bg-stone-100 border border-stone-200 flex items-center justify-between group hover:shadow-sm transition-all"
          >
            <div>
              <div className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">TikTok</div>
              <div className="text-sm font-bold text-[#3d2b1f] group-hover:text-stone-900">{SOCIAL_LINKS.tiktok.followers} Fans</div>
            </div>
            <Sparkles className="w-5 h-5 text-stone-800 shrink-0" />
          </a>
        </div>
      </div>

      {/* Social Feed Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {posts.map((post) => {
          const isLiked = likedPosts[post.id];
          return (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              {/* Card Header (Author) */}
              <div className="p-3.5 flex items-center justify-between gap-2 border-b border-stone-100">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={post.authorAvatar}
                    alt={post.authorName}
                    className="w-8 h-8 rounded-full object-cover border border-stone-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-[#3d2b1f] truncate leading-tight">
                      {post.authorName}
                    </h4>
                    <p className="text-[10px] text-stone-400 truncate">
                      {post.authorHandle}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider bg-stone-100 px-2 py-0.5 rounded-md shrink-0">
                  {post.platform}
                </span>
              </div>

              {/* Photo */}
              <div className="relative h-56 overflow-hidden bg-stone-100">
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-medium flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" /> Click to view post
                  </span>
                </div>
              </div>

              {/* Caption & Hashtags */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <p className="text-xs text-stone-700 line-clamp-2 leading-relaxed">
                  {post.caption}
                </p>

                <div className="flex flex-wrap gap-1">
                  {post.hashtags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] font-bold text-[#d4af37]">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer Interaction Bar */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <button
                    onClick={(e) => toggleLike(post.id, e)}
                    className={`flex items-center gap-1 font-bold text-xs transition-colors cursor-pointer ${
                      isLiked ? 'text-red-500' : 'hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                    <span>{post.likesCount}</span>
                  </button>

                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[11px]">
                      <MessageCircle className="w-3.5 h-3.5 text-stone-400" />
                      <span>{post.commentsCount}</span>
                    </span>
                    <button
                      onClick={(e) => handleSharePost(post, e)}
                      className="p-1.5 hover:bg-stone-100 rounded-full text-stone-600 transition-colors cursor-pointer"
                      aria-label="Share post"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Post Detail Modal */}
      {selectedPost && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-900/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-stone-200 my-auto flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Side */}
            <div className="relative md:w-1/2 bg-stone-900 h-64 md:h-auto min-h-[280px]">
              <img
                src={selectedPost.image}
                alt={selectedPost.caption}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedPost(null)}
                className="md:hidden absolute top-3 right-3 p-2 bg-black/60 text-white rounded-full z-10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Info Side */}
            <div className="md:w-1/2 p-5 sm:p-6 flex flex-col justify-between space-y-4 bg-white">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedPost.authorAvatar}
                      alt={selectedPost.authorName}
                      className="w-10 h-10 rounded-full object-cover border border-stone-200"
                    />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#3d2b1f]">
                        {selectedPost.authorName}
                      </h4>
                      <p className="text-[10px] text-stone-400">
                        {selectedPost.authorHandle} • {selectedPost.date}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="hidden md:block p-1.5 hover:bg-stone-100 rounded-full text-stone-400 hover:text-stone-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-2">
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {selectedPost.caption}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedPost.hashtags.map((tag, idx) => (
                      <span key={idx} className="text-xs font-bold text-[#d4af37]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedPost.location && (
                  <div className="text-[11px] text-stone-400 flex items-center gap-1 font-medium pt-2 border-t border-stone-100">
                    📍 {selectedPost.location}
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-3 border-t border-stone-100">
                <div className="flex items-center justify-between">
                  <button
                    onClick={(e) => toggleLike(selectedPost.id, e)}
                    className="flex items-center gap-2 text-xs font-bold text-red-500"
                  >
                    <Heart className={`w-4 h-4 ${likedPosts[selectedPost.id] ? 'fill-red-500' : ''}`} />
                    <span>{selectedPost.likesCount} Likes</span>
                  </button>
                  <button
                    onClick={(e) => handleSharePost(selectedPost, e)}
                    className="flex items-center gap-1.5 text-xs font-bold text-[#3d2b1f] hover:text-[#d4af37]"
                  >
                    <Share2 className="w-4 h-4" /> Share Post
                  </button>
                </div>

                {selectedPost.roomId && onOpenBooking && (
                  <button
                    onClick={() => {
                      setSelectedPost(null);
                      onOpenBooking(selectedPost.roomId);
                    }}
                    className="w-full py-2.5 rounded-full bg-[#3d2b1f] text-white text-xs font-bold hover:bg-[#5a4030] transition-colors shadow-sm"
                  >
                    Book This Room Style
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Stay Story Modal */}
      {isSubmitModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-900/70 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
          onClick={() => setIsSubmitModalOpen(false)}
        >
          <div 
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#3d2b1f] text-white p-5 sm:p-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-serif font-bold text-white">
                  Share Your Stay Experience
                </h3>
                <p className="text-xs text-stone-300">
                  Tag #SunriseLodgeEnugu or post your photo story below.
                </p>
              </div>
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="p-2 text-stone-300 hover:text-white hover:bg-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              {submittedMessage ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-serif font-bold text-[#3d2b1f]">
                    Thank You for Sharing!
                  </h4>
                  <p className="text-xs text-stone-600">
                    Your post has been added to our live guest moments wall.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleCreatePostSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#3d2b1f] mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Amaechi O."
                        value={newPostAuthor}
                        onChange={(e) => setNewPostAuthor(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-[#3d2b1f] focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#3d2b1f] mb-1">
                        Social Handle (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="@amaechi_o"
                        value={newPostHandle}
                        onChange={(e) => setNewPostHandle(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-[#3d2b1f] focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3d2b1f] mb-1">
                      Choose Photo Style
                    </label>
                    <select
                      value={newPostImage}
                      onChange={(e) => setNewPostImage(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-[#3d2b1f] focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                    >
                      <option value="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800">
                        Lodge Exterior & Gardens
                      </option>
                      <option value="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800">
                        Deluxe Suite View
                      </option>
                      <option value="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800">
                        Garden Restaurant Feast
                      </option>
                      <option value="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800">
                        Courtyard Pool Relax
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3d2b1f] mb-1">
                      Your Caption or Story
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tell us what you loved about your stay in Enugu..."
                      value={newPostCaption}
                      onChange={(e) => setNewPostCaption(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-[#3d2b1f] focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#3d2b1f] text-white text-xs font-bold hover:bg-[#5a4030] transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#d4af37]" />
                    <span>Post to Guest Wall</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Share Modal Triggered from Social Post */}
      {shareData.isOpen && shareData.post && (
        <SocialShareModal
          isOpen={shareData.isOpen}
          onClose={() => setShareData({ isOpen: false, post: null })}
          data={{
            title: `Guest Moment by ${shareData.post.authorName}`,
            text: `"${shareData.post.caption}" - Sunrise Lodge Enugu`,
            url: window.location.href,
            image: shareData.post.image,
          }}
        />
      )}
    </section>
  );
};
