
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import { Calendar, Clock, User, ArrowLeft, Share2, Tag } from 'lucide-react';
import SEO from '../components/SEO';

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useI18n();
  
  const post = t.blog.posts.find(p => p.slug === id);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <SEO 
        title={post.title} 
        description={post.excerpt}
        image={post.image}
        type="article"
      />

      {/* Hero Image */}
      <div className="relative h-[400px] w-full">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 max-w-4xl mx-auto text-center">
             <span className="bg-gold-600 text-white px-3 py-1 rounded text-sm font-bold uppercase tracking-wider mb-4 inline-block">
                {post.category}
             </span>
             <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight mb-6">
                {post.title}
             </h1>
             <div className="flex flex-wrap justify-center items-center text-slate-300 text-sm space-x-6 rtl:space-x-reverse">
                <span className="flex items-center"><User className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {post.author}</span>
                <span className="flex items-center"><Calendar className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {post.date}</span>
                <span className="flex items-center"><Clock className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0" /> {post.readTime} {t.blog.readTime}</span>
             </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 border border-slate-100">
            
            {/* Breadcrumbs */}
            <div className="mb-8">
                <Link to="/blog" className="inline-flex items-center text-slate-500 hover:text-navy-900 transition">
                    <ArrowLeft className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 rtl:rotate-180" /> {t.blog.backToBlog}
                </Link>
            </div>

            {/* Content (Simulated Markdown Rendering) */}
            <div className="prose prose-lg prose-slate max-w-none prose-headings:font-serif prose-headings:text-navy-900 prose-a:text-gold-600 hover:prose-a:text-gold-700 prose-img:rounded-xl">
                <p className="lead text-xl text-slate-600 font-light italic border-l-4 border-gold-500 pl-4 mb-8 rtl:pl-0 rtl:border-l-0 rtl:border-r-4 rtl:pr-4">
                    {post.excerpt}
                </p>
                {/* Split by newlines to simulate paragraphs since we don't have a real markdown parser installed */}
                {post.content.split('\n\n').map((paragraph, idx) => (
                    <div key={idx} className="mb-6 text-slate-700 leading-relaxed">
                        {paragraph.startsWith('###') ? (
                             <h3 className="text-2xl font-bold text-navy-900 mt-8 mb-4">{paragraph.replace('###', '')}</h3>
                        ) : paragraph.startsWith('1.') ? (
                            <div className="pl-4 border-l-2 border-slate-200 ml-2 rtl:mr-2 rtl:ml-0 rtl:border-r-2 rtl:border-l-0 rtl:pr-4">
                                {paragraph.split('\n').map((line, i) => <p key={i} className="mb-2 font-medium">{line}</p>)}
                            </div>
                        ) : (
                            <p>{paragraph}</p>
                        )}
                    </div>
                ))}
            </div>

            {/* Tags & Share */}
            <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center flex-wrap gap-2">
                    <Tag className="w-5 h-5 text-slate-400" />
                    {post.tags.map(tag => (
                        <span key={tag} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm">
                            #{tag}
                        </span>
                    ))}
                </div>
                <button className="flex items-center space-x-2 rtl:space-x-reverse text-navy-900 font-bold hover:text-gold-600 transition">
                    <Share2 className="w-5 h-5" /> <span>Share Article</span>
                </button>
            </div>

        </div>

        {/* Related Posts */}
        <div className="mt-16 mb-12">
            <h3 className="text-2xl font-serif font-bold text-navy-900 mb-8 text-center">{t.blog.relatedPosts}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {t.blog.posts.filter(p => p.id !== post.id).slice(0,3).map(relPost => (
                    <Link key={relPost.id} to={`/blog/${relPost.slug}`} className="group">
                        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-slate-100 h-full hover:shadow-md transition">
                            <div className="h-40 overflow-hidden">
                                <img src={relPost.image} alt={relPost.title} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500" />
                            </div>
                            <div className="p-6">
                                <div className="text-xs font-bold text-gold-600 uppercase mb-2">{relPost.category}</div>
                                <h4 className="font-bold text-navy-900 mb-2 group-hover:text-gold-600 transition line-clamp-2">{relPost.title}</h4>
                                <p className="text-slate-500 text-sm line-clamp-2">{relPost.excerpt}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
