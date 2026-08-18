import React, { useState, useEffect } from 'react';
import { 
  Apple, 
  Dumbbell, 
  ListOrdered, 
  TrendingUp, 
  BookOpen, 
  Users, 
  Home as HomeIcon,
  Plus,
  Trash2,
  X,
  MessageSquare,
  Heart,
  Send,
  Sparkles
} from 'lucide-react';
import { ScreenName, TransitionType, CommunityPost, PostComment } from '../types';

interface CommunityScreenProps {
  onNavigate: (screen: ScreenName, transition: TransitionType) => void;
}

const defaultPosts: CommunityPost[] = [
  {
    id: 'p1',
    userName: 'Sarah Jenkins',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    category: 'Workout Log',
    content: 'Just hit a personal best on deadlifts! 3 sets of 225 lbs. The progressive overload workouts are really paying off. Feels amazing!',
    likes: 45,
    hasLiked: false,
    timestamp: '2 hours ago',
    comments: [
      { id: 'c1', userName: 'David Miller', text: 'Huge milestone! Form looked solid too.', timestamp: '1 hour ago' },
      { id: 'c2', userName: 'Alex Rivera', text: 'Let\'s go! Absolute power.', timestamp: '45 mins ago' }
    ]
  },
  {
    id: 'p2',
    userName: 'David Miller',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    category: 'Diet Tip',
    content: 'Clean eating tip: Prep your protein sources on Sunday. Baked chicken breast and grilled tofu are so easy to weigh and log in the Nutrition tracker during the week!',
    likes: 32,
    hasLiked: false,
    timestamp: '5 hours ago',
    comments: [
      { id: 'c3', userName: 'Emily Chen', text: 'Prepping protein is a lifesaver for fat loss goals.', timestamp: '3 hours ago' }
    ]
  },
  {
    id: 'p3',
    userName: 'Alex Rivera',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    category: 'Motivation',
    content: 'Don\'t let yesterday\'s slip-up ruin today\'s routine. Consistency beats perfection every single time. Get up, log your sets, and keep moving forward!',
    likes: 64,
    hasLiked: false,
    timestamp: '1 day ago',
    comments: [
      { id: 'c4', userName: 'Marcus Brody', text: 'Exactly what I needed to read today. Heading to gym now!', timestamp: '20 hours ago' },
      { id: 'c5', userName: 'Sarah Jenkins', text: 'Preach! Consistency is key.', timestamp: '18 hours ago' }
    ]
  }
];

export const CommunityScreen: React.FC<CommunityScreenProps> = ({ onNavigate }) => {
  const [profileName, setProfileName] = useState(() => {
    const saved = localStorage.getItem('fitforall_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name) return parsed.name;
      } catch (e) {}
    }
    return 'MANVENDRA';
  });

  useEffect(() => {
    const saved = localStorage.getItem('fitforall_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name) setProfileName(parsed.name);
      } catch (e) {}
    }
  }, []);

  const [posts, setPosts] = useState<CommunityPost[]>(() => {
    const saved = localStorage.getItem('fitforall_community_feed');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return defaultPosts;
  });

  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<CommunityPost['category']>('Motivation');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});

  useEffect(() => {
    localStorage.setItem('fitforall_community_feed', JSON.stringify(posts));
  }, [posts]);

  // Handle post submit
  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost: CommunityPost = {
      id: 'post-' + Date.now(),
      userName: profileName,
      userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
      category: newPostCategory,
      content: newPostContent.trim(),
      likes: 0,
      hasLiked: false,
      comments: [],
      timestamp: 'Just now'
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setNewPostCategory('Motivation');
  };

  // Handle post deletion
  const handleDeletePost = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  // Like Toggle
  const handleLikeToggle = (postId: string) => {
    const updated = posts.map(post => {
      if (post.id === postId) {
        const alreadyLiked = post.hasLiked || false;
        return {
          ...post,
          likes: alreadyLiked ? post.likes - 1 : post.likes + 1,
          hasLiked: !alreadyLiked
        };
      }
      return post;
    });
    setPosts(updated);
  };

  // Comment submit
  const handleCommentSubmit = (postId: string) => {
    const text = commentInputs[postId] || '';
    if (!text.trim()) return;

    const newComment: PostComment = {
      id: 'comment-' + Date.now(),
      userName: profileName,
      text: text.trim(),
      timestamp: 'Just now'
    };

    const updated = posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    });

    setPosts(updated);
    setCommentInputs({ ...commentInputs, [postId]: '' });
    setExpandedComments({ ...expandedComments, [postId]: true });
  };

  const handleCommentInputChange = (postId: string, val: string) => {
    setCommentInputs({ ...commentInputs, [postId]: val });
  };

  const toggleCommentsExpansion = (postId: string) => {
    setExpandedComments({
      ...expandedComments,
      [postId]: !expandedComments[postId]
    });
  };

  return (
    <div id="community-screen" className="min-h-screen bg-[#020617] text-slate-100 flex font-sans select-none pb-24 lg:pb-12 animate-in fade-in duration-300">
      
      {/* Left Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-slate-800 bg-slate-900 p-6 justify-between shrink-0 fixed top-0 bottom-0 left-0 z-20">
        <div className="space-y-8">
          {/* Logo */}
          <div 
            onClick={() => onNavigate('FitForAll | Home', 'push_back')}
            className="text-2xl font-bold tracking-tight text-teal-400 cursor-pointer"
          >
            FitForAll
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {/* Workouts */}
            <a
              href="#workouts"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Explore Workouts', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <Dumbbell className="w-5 h-5" />
              <span>Workouts</span>
            </a>

            {/* Exercises */}
            <a
              href="#exercises"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Explore Exercises', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <ListOrdered className="w-5 h-5" />
              <span>Exercises</span>
            </a>

            {/* Nutrition */}
            <a
              href="#nutrition"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Nutrition', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <Apple className="w-5 h-5" />
              <span>Nutrition</span>
            </a>

            {/* Progress */}
            <a
              href="#progress"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Dashboard', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <TrendingUp className="w-5 h-5" />
              <span>Progress</span>
            </a>

            {/* Learn */}
            <a
              href="#learn"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('FitForAll | Learn', 'none');
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-colors cursor-pointer"
            >
              <BookOpen className="w-5 h-5" />
              <span>Learn</span>
            </a>

            {/* Community (Active Highlight) */}
            <a
              href="#community"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-teal-500 text-slate-950 font-bold text-sm transition-all shadow-[0_0_15px_rgba(45,212,191,0.2)] cursor-pointer"
            >
              <Users className="w-5 h-5" />
              <span>Community</span>
            </a>
          </nav>
        </div>

        {/* Bottom Profile Info */}
        <div 
          onClick={() => onNavigate('FitForAll | Profile', 'none')}
          className="pt-4 border-t border-slate-800 flex items-center gap-3 cursor-pointer hover:bg-slate-800/50 p-2.5 rounded-xl border border-transparent hover:border-slate-800 transition-all"
        >
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"
            alt={`${profileName} Avatar`}
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover border border-slate-700"
          />
          <div>
            <h4 className="text-sm font-bold text-slate-100 leading-tight truncate max-w-[120px]">{profileName}</h4>
            <p className="text-xs text-slate-400">Pro Member</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        
        {/* Top Header Bar */}
        <header className="w-full bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between gap-4 sticky top-0 z-10">
          <div 
            onClick={() => onNavigate('FitForAll | Home', 'push_back')}
            className="lg:hidden text-xl font-bold text-teal-400 cursor-pointer shrink-0"
          >
            FitForAll
          </div>

          <div className="space-y-0.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-100 tracking-tight flex items-center gap-2">
              <span>Community Feed</span>
              <span className="text-teal-400"><Users className="w-5 h-5" /></span>
            </h1>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-6 lg:p-8 max-w-4xl w-full mx-auto space-y-8 animate-in fade-in duration-300">
          
          {/* Create Post Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl p-5.5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-slate-200">Share Progress, Questions or Tips</h3>
            </div>

            <form onSubmit={handlePostSubmit} className="space-y-3.5">
              <textarea
                required
                rows={3}
                placeholder="What did you workout today? Ask a fitness question or share a dietary tip..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors resize-none"
              />

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-slate-800/60 pt-3">
                {/* Category select */}
                <div className="flex items-center gap-2.5">
                  <span className="text-2xs text-slate-500 font-bold uppercase tracking-wider">Category:</span>
                  <select
                    value={newPostCategory}
                    onChange={(e) => setNewPostCategory(e.target.value as any)}
                    className="bg-slate-950 border border-slate-800 text-teal-450 font-bold text-xs px-3.5 py-1.5 rounded-lg focus:outline-none focus:border-teal-500"
                  >
                    <option value="Motivation">Motivation</option>
                    <option value="Workout Log">Workout Log</option>
                    <option value="Diet Tip">Diet Tip</option>
                    <option value="Question">Question</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="bg-teal-500 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-lg hover:bg-teal-400 active:scale-95 transition-all shadow-[0_0_12px_rgba(45,212,191,0.2)] flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>Post to Feed</span>
                </button>
              </div>
            </form>
          </div>

          {/* Posts Feed List */}
          <div className="space-y-6">
            {posts.map((post) => {
              const categoryColors: Record<string, string> = {
                'Workout Log': 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
                'Diet Tip': 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
                'Motivation': 'bg-pink-500/10 border-pink-500/30 text-pink-405',
                'Question': 'bg-amber-500/10 border-amber-500/30 text-amber-400'
              };
              const colorClass = categoryColors[post.category] || 'bg-slate-800 border-slate-700 text-slate-350';
              const isOwner = post.userName === profileName;

              return (
                <div key={post.id} className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-300">
                  
                  {/* Post Header */}
                  <div className="p-5 flex items-center justify-between border-b border-slate-800/40">
                    <div className="flex items-center gap-3">
                      <img 
                        src={post.userAvatar} 
                        alt={post.userName} 
                        className="w-10 h-10 rounded-full object-cover border border-slate-850"
                      />
                      <div>
                        <h4 className="text-sm font-bold text-slate-200">{post.userName}</h4>
                        <span className="text-[10px] text-slate-500 font-semibold">{post.timestamp}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${colorClass}`}>
                        {post.category}
                      </span>
                      {isOwner && (
                        <button
                          onClick={() => handleDeletePost(post.id)}
                          className="text-slate-650 hover:text-rose-450 p-1 transition-colors cursor-pointer"
                          title="Delete Post"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="p-5.5 text-sm text-slate-300 leading-relaxed font-normal whitespace-pre-wrap select-text">
                    {post.content}
                  </div>

                  {/* Post Stats/Actions bar */}
                  <div className="px-5.5 py-3.5 bg-slate-950/30 border-t border-b border-slate-800/40 flex items-center gap-6">
                    <button
                      onClick={() => handleLikeToggle(post.id)}
                      className={`flex items-center gap-2 text-xs font-extrabold transition-all cursor-pointer ${
                        post.hasLiked ? 'text-rose-500 scale-105' : 'text-slate-500 hover:text-rose-450'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.hasLiked ? 'fill-rose-500' : ''}`} />
                      <span>{post.likes} Likes</span>
                    </button>

                    <button
                      onClick={() => toggleCommentsExpansion(post.id)}
                      className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-teal-400 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{post.comments.length} Comments</span>
                    </button>
                  </div>

                  {/* Comments Block */}
                  {expandedComments[post.id] && (
                    <div className="bg-slate-950/45 p-5 border-t border-slate-800/40 space-y-4">
                      
                      {/* Comments Thread */}
                      {post.comments.length > 0 && (
                        <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1.5 custom-scrollbar divide-y divide-slate-800/50">
                          {post.comments.map((comm) => (
                            <div key={comm.id} className="pt-3 first:pt-0 flex items-start gap-2.5 text-xs">
                              <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center font-extrabold text-teal-400 text-3xs shrink-0 select-none border border-slate-700">
                                {comm.userName[0].toUpperCase()}
                              </div>
                              <div className="space-y-1 flex-1">
                                <div className="flex justify-between items-center">
                                  <strong className="text-slate-350">{comm.userName}</strong>
                                  <span className="text-[10px] text-slate-600 font-semibold">{comm.timestamp}</span>
                                </div>
                                <p className="text-slate-400 font-normal leading-relaxed select-text">{comm.text}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Comment Input */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Write a comment..."
                          value={commentInputs[post.id] || ''}
                          onChange={(e) => handleCommentInputChange(post.id, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleCommentSubmit(post.id);
                          }}
                          className="flex-1 px-3.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500"
                        />
                        <button
                          onClick={() => handleCommentSubmit(post.id)}
                          className="w-8.5 h-8.5 bg-teal-500 rounded-lg flex items-center justify-center text-slate-950 hover:bg-teal-450 transition-colors cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </main>
      </div>

      {/* Fixed Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-6 py-3 flex items-center justify-around z-30 lg:hidden shadow-2xl">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('FitForAll | Dashboard', 'none');
          }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
        >
          <HomeIcon className="w-5 h-5" />
          <span>Home</span>
        </a>

        <a
          href="#workouts"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('FitForAll | Explore Workouts', 'none');
          }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
        >
          <Dumbbell className="w-5 h-5" />
          <span>Workouts</span>
        </a>

        <a
          href="#exercises"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('FitForAll | Explore Exercises', 'none');
          }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
        >
          <ListOrdered className="w-5 h-5" />
          <span>Exercises</span>
        </a>

        <a
          href="#progress"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('FitForAll | Dashboard', 'none');
          }}
          className="flex flex-col items-center gap-1 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
        >
          <TrendingUp className="w-5 h-5" />
          <span>Progress</span>
        </a>
      </nav>
    </div>
  );
};
