import React, { useState } from 'react';
import { CommunityPost, UserRole } from '../types';
import { MOCK_COMMUNITY_POSTS, TRENDING_HASHTAGS } from '../data/mockData';
import {
  Users,
  Send,
  Heart,
  MessageSquare,
  Repeat,
  Bookmark,
  MapPin,
  Image,
  BookOpen,
  CheckCircle2,
  Tag,
  Hash,
} from 'lucide-react';

interface CommunityLayerProps {
  userRole: UserRole;
}

export const CommunityLayer: React.FC<CommunityLayerProps> = ({ userRole }) => {
  const [posts, setPosts] = useState<CommunityPost[]>(MOCK_COMMUNITY_POSTS);
  const [postContent, setPostContent] = useState('');
  const [postLocation, setPostLocation] = useState('');
  const [postImage, setPostImage] = useState('');
  const [postResearchRef, setPostResearchRef] = useState('');

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author: {
        name: userRole === 'researcher' ? 'Dr. Faculty Member' : userRole === 'student' ? 'Student Member' : 'Environmental Citizen',
        handle: `${userRole}_user`,
        role: userRole,
        verified: userRole === 'researcher' || userRole === 'ecologist',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      },
      content: postContent,
      createdAt: new Date().toISOString(),
      location: postLocation
        ? {
            countryCode: 'IN',
            countryName: 'India',
            stateProvince: postLocation,
            coordinates: { lat: 10.8505, lng: 76.2711 },
          }
        : undefined,
      imageUrl: postImage || undefined,
      researchRefTitle: postResearchRef || undefined,
      likesCount: 0,
      commentsCount: 0,
      repostsCount: 0,
    };

    setPosts([newPost, ...posts]);
    setPostContent('');
    setPostLocation('');
    setPostImage('');
    setPostResearchRef('');
  };

  const handleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const isLiked = !p.isLiked;
          return {
            ...p,
            isLiked,
            likesCount: isLiked ? p.likesCount + 1 : p.likesCount - 1,
          };
        }
        return p;
      })
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Banner */}
      <div className="p-6 rounded-2xl bg-[#11141c] border border-slate-800 shadow-xl space-y-1">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-100 flex items-center gap-3">
          <Users className="w-7 h-7 text-emerald-400" />
          <span>ENVIRONMENTAL COMMUNITY NETWORK</span>
        </h2>
        <p className="text-xs font-mono text-slate-400">
          Connect researchers, students, ecologists, activists, and citizen reporters observing environmental change.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Feed Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Post Composer Box */}
          <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 space-y-4 shadow-lg">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-300 font-bold">
              <span>Share Field Observation or Research Update</span>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-3 font-mono text-xs">
              <textarea
                rows={3}
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="What environmental changes, species sightings, or research updates are you observing?"
                className="w-full p-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-sans text-xs"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={postLocation}
                  onChange={(e) => setPostLocation(e.target.value)}
                  placeholder="📍 Location (e.g. Wayanad)"
                  className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500"
                />
                <input
                  type="text"
                  value={postImage}
                  onChange={(e) => setPostImage(e.target.value)}
                  placeholder="🖼️ Image URL (optional)"
                  className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500"
                />
                <input
                  type="text"
                  value={postResearchRef}
                  onChange={(e) => setPostResearchRef(e.target.value)}
                  placeholder="🔬 Linked Research Paper Title"
                  className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-500"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-slate-500">Posting as <strong className="text-emerald-400">{userRole.toUpperCase()}</strong></span>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish Post</span>
                </button>
              </div>
            </form>
          </div>

          {/* Posts Feed */}
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="p-5 rounded-xl bg-[#11141c] border border-slate-800 space-y-4 shadow-lg"
              >
                {/* Author Info */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-10 h-10 rounded-full object-cover border border-slate-700"
                    />
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-100">
                        <span>{post.author.name}</span>
                        {post.author.verified && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        <span className="px-1.5 py-0.2 rounded text-[10px] bg-slate-900 border border-slate-800 text-slate-400 uppercase font-normal">
                          {post.author.role}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        @{post.author.handle} {post.author.institution ? `• ${post.author.institution}` : ''}
                      </div>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono text-slate-500">
                    {new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {/* Content */}
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">{post.content}</p>

                {/* Location Tag */}
                {post.location && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{post.location.countryName} ({post.location.stateProvince || post.location.city})</span>
                  </div>
                )}

                {/* Image */}
                {post.imageUrl && (
                  <div className="rounded-xl overflow-hidden border border-slate-800 max-h-72">
                    <img src={post.imageUrl} alt="Community Attachment" className="w-full h-full object-cover" />
                  </div>
                )}

                {/* Linked Research Paper Reference */}
                {post.researchRefTitle && (
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-purple-300 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-purple-400 flex-shrink-0" />
                    <span className="line-clamp-1">Linked Paper: {post.researchRefTitle}</span>
                  </div>
                )}

                {/* Post Actions Bar */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1.5 transition-colors ${
                      post.isLiked ? 'text-rose-400 font-bold' : 'hover:text-rose-400'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-400 text-rose-400' : ''}`} />
                    <span>{post.likesCount}</span>
                  </button>

                  <button className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.commentsCount} Comments</span>
                  </button>

                  <button className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                    <Repeat className="w-4 h-4" />
                    <span>{post.repostsCount}</span>
                  </button>

                  <button className="p-1 rounded hover:text-slate-200">
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Sidebar: Trending Topics & Active Guidelines */}
        <div className="space-y-6">
          <div className="p-5 rounded-xl bg-[#11141c] border border-slate-800 space-y-4 shadow-lg">
            <div className="font-mono text-xs font-bold text-slate-100 uppercase flex items-center gap-2 border-b border-slate-800 pb-3">
              <Hash className="w-4 h-4 text-emerald-400" />
              <span>TRENDING ENVIRONMENTAL TOPICS</span>
            </div>

            <div className="space-y-3">
              {TRENDING_HASHTAGS.map((trend) => (
                <div key={trend.tag} className="flex items-center justify-between font-mono text-xs">
                  <div>
                    <div className="font-bold text-slate-200 hover:text-emerald-400 cursor-pointer">{trend.tag}</div>
                    <div className="text-[10px] text-slate-500">{trend.topic}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-[10px] text-emerald-400 border border-slate-800">
                    {trend.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
