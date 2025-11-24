import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import { Search, Calendar, User, ArrowRight, Gavel, FileText, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';

const Blog = () => {
  const { t } = useI18n();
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

  const featuredPost = t.blog.posts[0];

  return (
    <div className="bg-slate-50 min-h-screen">
      <SEO 
        title={t.blog.hero.title} 
        description={t.blog.hero.subtitle}
      />

      {/* 1️⃣ Hero / Header Section */}
      <div className="relative bg-navy-900 h-[350px] flex items-center">
         <div className="absolute inset-0 z-0">
             <img 
                src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
                alt="Legal Library" 
                className="w-full h-full object-cover opacity-20"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent"></div>
         </div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 animate-fade-in-up">{t.blog.hero.title}</h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8 animate-fade-in-up delay-100">{t.blog.hero.subtitle}</p>
            <Link 
                to="/appointment"
                className="inline-block bg-gold-600 hover:bg-gold-700 text-white font-bold py-3 px-8 rounded-md transition transform hover:-translate-y-1 shadow-lg animate-fade-in-up delay-200"
            >
                {t.blog.hero.cta}
            </Link>
         </div>
      </div>

      {/* 2️⃣ Introduction Section */}
      <div className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="text-xl text-slate-700 leading-relaxed font-light">
                {t.blog.intro}
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* 4️⃣ Featured / Important Updates (Top Section) */}
        {featuredPost && (
            <div className="mb-16">
                 <h2 className="text-2xl font-serif font-bold text-navy-900 mb-6 flex items-center">
                    <Gavel className="w-6 h-6 mr-3 text-gold-600 rtl:ml-3 rtl:mr-0" />
                    {t.blog.featuredTitle}
                 </h2>
                 <Link to={`/blog/${featuredPost.slug}`} className="group block">
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100 flex flex-col md:flex-row h-full md:h-[400px]">
                        <div className="md:w-1/2 relative overflow-hidden">
                            <img 
                                src={featuredPost.image} 
                                alt={featuredPost.title} 
                                className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                            />
                            <div className="absolute top-4 left-4 bg-gold-600 text-white text-sm font-bold px-4 py-1.5 rounded uppercase tracking-wider">
                                {featuredPost.category}
                            </div>
                        </div>
                        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                            <h3 className="text-2xl md:text-3xl font-bold text-navy-900 mb-4 group-hover:text-gold-600 transition">
                                {featuredPost.title}
                            </h3>
                            <p className="text-slate-600 text-lg mb-6 line-clamp-3">
                                {featuredPost.excerpt}
                            </p>
                            <div className="flex items-center text-sm text-slate-500 mb-8 space-x-6 rtl:space-x-reverse">
                                <span className="flex items-center"><User className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {featuredPost.author}</span>
                                <span className="flex items-center"><Calendar className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {featuredPost.date}</span>
                            </div>
                            <span className="inline-flex items-center font-bold text-gold-600 group-hover:text-navy-900 transition">
                                {t.blog.readMore} <ArrowRight className="ml-2 w-5 h-5 rtl:mr-2 rtl:ml-0 rtl:rotate-180" />
                            </span>
                        </div>
                    </div>
                 </Link>
            </div>
        )}

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* 3️⃣ Blog / News Feed (Main Content) */}
          <div className="lg:w-2/3">
            
            {/* Mobile Search */}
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100 hover:shadow-lg transition duration-300 flex flex-col h-full group">
                    <div className="h-56 relative overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-navy-900 text-xs font-bold px-3 py-1 rounded">
                        {post.date}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="mb-3">
                         <span className="text-xs font-bold text-gold-600 uppercase tracking-wider">{post.category}</span>
                      </div>
                      <h2 className="text-xl font-bold text-navy-900 mb-3 line-clamp-2 group-hover:text-gold-600 transition">
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p className="text-slate-600 text-sm mb-6 line-clamp-3 flex-grow">
                        {post.excerpt}
                      </p>
                      
                      <div className="pt-4 border-t border-slate-100 mt-auto">
                        <Link to={`/blog/${post.slug}`} className="text-gold-600 font-bold text-sm flex items-center hover:text-navy-900 transition">
                          {t.blog.readMore} <ArrowRight className="w-4 h-4 ml-1 rtl:rotate-180 rtl:mr-1 rtl:ml-0" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border border-slate-100">
                 <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                 <p className="text-slate-500 text-lg">{t.blog.noResults}</p>
                 <button onClick={() => {setSearchQuery(''); setSelectedCategory('All')}} className="mt-4 text-gold-600 font-medium hover:underline">Clear filters</button>
              </div>
            )}
            
            {/* Pagination (Visual Only) */}
            {filteredPosts.length > 0 && (
                <div className="mt-12 flex justify-center space-x-2 rtl:space-x-reverse">
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:text-navy-900 hover:border-navy-900 transition">1</button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-navy-900 text-white font-bold">2</button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:text-navy-900 hover:border-navy-900 transition">3</button>
                </div>
            )}

          </div>

          {/* 6️⃣ Search & Categories (Sidebar) */}
          <div className="lg:w-1/3 space-y-8">
            {/* Search Widget */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hidden lg:block sticky top-24">
               <h3 className="text-lg font-bold text-navy-900 mb-4">Search</h3>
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
            
               {/* Categories Widget */}
               <div className="mt-8">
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
                <div className="mt-8 pt-8 border-t border-slate-100">
                    <h3 className="text-lg font-bold text-navy-900 mb-4 border-l-4 border-gold-500 pl-3 rtl:pl-0 rtl:pr-3">{t.blog.latestPosts}</h3>
                    <div className="space-y-4">
                        {t.blog.posts.slice(0, 3).map(post => (
                            <Link to={`/blog/${post.slug}`} key={post.id} className="flex space-x-3 rtl:space-x-reverse group cursor-pointer">
                                <img src={post.image} alt={post.title} className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-navy-900 leading-tight group-hover:text-gold-600 transition line-clamp-2">
                                        {post.title}
                                    </h4>
                                    <span className="text-xs text-slate-400 mt-1 block">{post.date}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* 7️⃣ Call-to-Action Section */}
      <div className="bg-navy-900 py-20 text-center relative overflow-hidden">
         <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-600/10 rounded-full translate-x-1/3 translate-y-1/3"></div>

         <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-8">{t.blog.footerCta.title}</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link 
                    to="/appointment"
                    className="inline-block bg-gold-600 hover:bg-gold-700 text-white font-bold py-4 px-10 rounded-md transition transform hover:-translate-y-1 shadow-lg"
                >
                    {t.blog.footerCta.button}
                </Link>
                <a 
                    href="https://wa.me/212707737373" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white font-bold py-4 px-10 rounded-md hover:bg-white hover:text-navy-900 transition"
                >
                    <MessageCircle className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" /> WhatsApp
                </a>
            </div>
         </div>
      </div>

    </div>
  );
};

export default Blog;