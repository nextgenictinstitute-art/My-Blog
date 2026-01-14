
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    if (!post) {
      navigate('/blog');
    } else {
      // Basic dynamic SEO updates
      document.title = `${post.title} | Mohamed Asarudeen`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', post.seoDescription);
    }
  }, [post, navigate]);

  if (!post) return null;

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link to="/blog" className="text-primary font-semibold flex items-center mb-8 hover:underline">
        &larr; Back to Blog
      </Link>
      
      <header className="mb-12">
        <div className="flex items-center space-x-3 text-primary font-semibold mb-4">
          <span className="bg-blue-50 px-3 py-1 rounded-full text-sm">{post.category}</span>
          <span className="text-textSecondary font-normal">{post.date}</span>
          <span className="text-textSecondary font-normal">• {post.readTime}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-heading font-bold text-textPrimary leading-tight mb-8">
          {post.title}
        </h1>
        <div className="rounded-2xl overflow-hidden shadow-lg aspect-video mb-12">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>
      </header>

      <div 
        className="prose prose-blue lg:prose-xl max-w-none text-textSecondary 
          [&>h2]:text-textPrimary [&>h2]:font-heading [&>h2]:font-bold [&>h2]:text-3xl [&>h2]:mt-12 [&>h2]:mb-6
          [&>h1]:text-textPrimary [&>h1]:font-heading [&>h1]:font-bold [&>h1]:text-4xl [&>h1]:mb-8
          [&>p]:mb-6 [&>p]:leading-relaxed
          [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6
          [&>strong]:text-textPrimary"
        dangerouslySetInnerHTML={{ __html: post.content }} 
      />

      <div className="mt-16 pt-12 border-t border-slate-100">
        <div className="bg-slate-50 p-8 rounded-2xl flex flex-col md:flex-row items-center md:items-start gap-6">
          <img 
            src="https://picsum.photos/seed/author/100/100" 
            alt="Author" 
            className="w-20 h-20 rounded-full border-4 border-white shadow-md"
          />
          <div>
            <h4 className="text-lg font-heading font-bold text-textPrimary mb-2">Written by Mohamed Asarudeen</h4>
            <p className="text-textSecondary text-sm mb-4">
              Full-Stack Developer, technology enthusiast and periodic writer about modern web practices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-primary text-sm font-semibold hover:underline">Follow me on Twitter</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;
