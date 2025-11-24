
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import { Search, Calendar, User, Clock, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const Blog = () => {
  const { t, dir } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(t.blog.posts.map(p => p.category));
    return ['All', ...Array.from(cats)];
  }, [t.blog.posts]);

  // Filter posts
  const filteredPosts = useMemo(() => {
    return t.blog.posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [t.blog.posts, searchQuery, selectedCategory]);

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <SEO 
        title={t.blog.hero.title} 
        description="Latest legal insights, guides, and news regarding Moroccan real estate, corporate law, and family law."
      />

      {/* Header */}
      <div className="bg-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">{t.blog.hero.title}</h1>
          <p className="text-slate-300 text-lg">{t.blog.hero.subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Main Content */}
          <div className="lg:w-2/3">
            
            {/* Search Bar (Mobile only) */}
            <div className="lg:hidden mb-8">
               <div className="relative">
                  <input 
                    type="text" 
                    placeholder={t.blog.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  />
                  <Search className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 rtl:right-3 rtl:left-auto" />
               </div>
            </div>

            {filteredPosts.length > 0 ? (
              <div className="grid gap-8">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100 hover:shadow-md transition duration-300 flex flex-col md:flex-row h-full md:h-64">
                    <div className="md:w-2/5 h-48 md:h-full relative overflow-hidden group">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-gold-600 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-6 md:w-3/5 flex flex-col justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-navy-900 mb-3 line-clamp-2 hover:text-gold-600 transition">
                          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                        </h2>
                        <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                        <div className="flex items-center text-xs text-slate-500 space-x-4 rtl:space-x-reverse">
                            <span className="flex items-center"><Calendar className="w-3 h-3 mr-1 rtl:ml-1" /> {post.date}</span>
                            <span className="flex items-center"><Clock className="w-3 h-3 mr-1 rtl:ml-1" /> {post.readTime} {t.blog.readTime}</span>
                        </div>
                        <Link to={`/blog/${post.slug}`} className="text-gold-600 font-semibold text-sm flex items-center hover:underline">
                          {t.blog.readMore} <ArrowRight className="w-4 h-4 ml-1 rtl:rotate-180 rtl:mr-1 rtl:ml-0" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border border-slate-100">
                 <p className="text-slate-500 text-lg">{t.blog.noResults}</p>
                 <button onClick={() => {setSearchQuery(''); setSelectedCategory('All')}} className="mt-4 text-gold-600 font-medium hover:underline">Clear filters</button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3 space-y-8">
            {/* Search Widget */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hidden lg:block">
               <div className="relative">
                  <input 
                    type="text" 
                    placeholder={t.blog.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                  />
                  <Search className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 rtl:right-3 rtl:left-auto" />
               </div>
            </div>

            {/* Categories Widget */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-navy-900 mb-4 border-l-4 border-gold-500 pl-3 rtl:pl-0 rtl:pr-3">{t.blog.categories}</h3>
                <ul className="space-y-2">
                    {categories.map(cat => (
                        <li key={cat}>
                            <button 
                                onClick={() => setSelectedCategory(cat)}
                                className={`w-full text-left rtl:text-right px-3 py-2 rounded transition flex justify-between items-center ${
                                    selectedCategory === cat 
                                    ? 'bg-navy-50 text-gold-600 font-medium' 
                                    : 'text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                <span>{cat}</span>
                                {cat !== 'All' && (
                                    <span className="bg-slate-100 text-slate-400 text-xs py-0.5 px-2 rounded-full">
                                        {t.blog.posts.filter(p => p.category === cat).length}
                                    </span>
                                )}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Latest Posts Widget */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-navy-900 mb-4 border-l-4 border-gold-500 pl-3 rtl:pl-0 rtl:pr-3">{t.blog.latestPosts}</h3>
                <div className="space-y-4">
                    {t.blog.posts.slice(0, 3).map(post => (
                        <div key={post.id} className="flex space-x-3 rtl:space-x-reverse group cursor-pointer">
                            <img src={post.image} alt={post.title} className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
                            <div>
                                <h4 className="text-sm font-bold text-navy-900 leading-tight group-hover:text-gold-600 transition">
                                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                                </h4>
                                <span className="text-xs text-slate-400 mt-1 block">{post.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Blog;
