import { useParams, Link, Navigate } from 'react-router-dom';
import { useI18n } from '../services/i18nContext';
import { Calendar, Clock, User, ArrowLeft, Tag, Facebook, Twitter, Linkedin, MessageCircle, ArrowRight } from 'lucide-react';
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

      {/* 5️⃣ Single Post Page Header */}
      <div className="relative h-[500px] w-full">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-900/70 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 max-w-4xl mx-auto text-center">
             <Link to="/blog" className="inline-flex items-center text-slate-300 hover:text-white mb-6 transition text-sm font-medium">
                <ArrowLeft className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 rtl:rotate-180" /> {t.blog.backToBlog}
             </Link>
             <div className="mb-4">
                <span className="bg-gold-600 text-white px-4 py-1.5 rounded text-sm font-bold uppercase tracking-wider shadow-md">
                    {post.category}
                </span>
             </div>
             <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight mb-8 drop-shadow-md">
                {post.title}
             </h1>
             <div className="flex flex-wrap justify-center items-center text-slate-200 text-sm space-x-6 rtl:space-x-reverse font-medium">
                <span className="flex items-center"><User className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-gold-500" /> {post.author}</span>
                <span className="flex items-center"><Calendar className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-gold-500" /> {post.date}</span>
                <span className="flex items-center"><Clock className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 text-gold-500" /> {post.readTime} {t.blog.readTime}</span>
             </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="bg-white rounded-xl shadow-xl p-8 md:p-12 border border-slate-100">
            
            {/* Content (Simulated Markdown Rendering) */}
            <div className="prose prose-lg prose-slate max-w-none prose-headings:font-serif prose-headings:text-navy-900 prose-a:text-gold-600 hover:prose-a:text-gold-700 prose-img:rounded-xl prose-blockquote:border-gold-500 prose-blockquote:bg-slate-50 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r">
                <p className="lead text-xl text-slate-600 font-light italic mb-10">
                    {post.excerpt}
                </p>
                {/* Split by newlines to simulate paragraphs */}
                {post.content.split('\n\n').map((paragraph, idx) => (
                    <div key={idx} className="mb-6 text-slate-700 leading-relaxed">
                        {paragraph.startsWith('###') ? (
                             <h3 className="text-2xl font-bold text-navy-900 mt-10 mb-6 pb-2 border-b border-slate-100">{paragraph.replace('###', '')}</h3>
                        ) : paragraph.startsWith('1.') ? (
                            <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 my-6">
                                {paragraph.split('\n').map((line, i) => <p key={i} className="mb-2 font-bold text-navy-800 flex items-center"><ArrowRight className="w-4 h-4 text-gold-500 mr-2 rtl:ml-2 rtl:mr-0 flex-shrink-0" /> {line.substring(2)}</p>)}
                            </div>
                        ) : (
                            <p>{paragraph}</p>
                        )}
                    </div>
                ))}
            </div>
            
            {/* Article CTA */}
            <div className="my-12 bg-navy-50 p-8 rounded-xl border border-navy-100 text-center">
                <h3 className="text-xl font-serif font-bold text-navy-900 mb-2">{t.blog.articleCta.title}</h3>
                <p className="text-slate-600 mb-6">Our experts are ready to guide you through the process.</p>
                <Link to="/contact" className="inline-block bg-navy-900 text-white px-8 py-3 rounded font-bold hover:bg-gold-600 transition shadow-md">
                    {t.blog.articleCta.button}
                </Link>
            </div>

            {/* Tags & Share */}
            <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center flex-wrap gap-2">
                    <Tag className="w-5 h-5 text-slate-400" />
                    {post.tags.map(tag => (
                        <span key={tag} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-medium hover:bg-slate-200 cursor-pointer transition">
                            #{tag}
                        </span>
                    ))}
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-navy-900">{t.blog.share}</span>
                    <button className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition"><Facebook className="w-4 h-4" /></button>
                    <button className="w-8 h-8 rounded-full bg-sky-500 text-white flex items-center justify-center hover:bg-sky-600 transition"><Twitter className="w-4 h-4" /></button>
                    <button className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center hover:bg-blue-800 transition"><Linkedin className="w-4 h-4" /></button>
                    <button className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-600 transition"><MessageCircle className="w-4 h-4" /></button>
                </div>
            </div>

        </div>

        {/* Related Posts */}
        <div className="mt-16 mb-12">
            <h3 className="text-2xl font-serif font-bold text-navy-900 mb-8 flex items-center">
                <span className="w-2 h-8 bg-gold-600 mr-3 rtl:ml-3 rtl:mr-0 rounded-full"></span>
                {t.blog.relatedPosts}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {t.blog.posts.filter(p => p.id !== post.id).slice(0,3).map(relPost => (
                    <Link key={relPost.id} to={`/blog/${relPost.slug}`} className="group">
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100 h-full hover:shadow-lg transition flex flex-col">
                            <div className="h-48 overflow-hidden relative">
                                <img src={relPost.image} alt={relPost.title} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500" />
                                <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">{relPost.category}</div>
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h4 className="font-bold text-navy-900 mb-2 group-hover:text-gold-600 transition line-clamp-2 text-lg">{relPost.title}</h4>
                                <p className="text-slate-500 text-sm line-clamp-3 mb-4">{relPost.excerpt}</p>
                                <span className="text-xs font-bold text-gold-600 mt-auto uppercase tracking-wide flex items-center">
                                    {t.blog.readMore} <ArrowRight className="w-3 h-3 ml-1 rtl:rotate-180 rtl:ml-0 rtl:mr-1" />
                                </span>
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