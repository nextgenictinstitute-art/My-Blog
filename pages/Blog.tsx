
import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-heading font-bold text-textPrimary mb-4">Latest Articles</h1>
        <p className="text-xl text-textSecondary max-w-2xl mx-auto">
          Thoughts on software development, product design, and the tech industry.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {BLOG_POSTS.map((post) => (
          <article 
            key={post.id} 
            className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300"
          >
            <Link to={`/blog/${post.slug}`} className="block overflow-hidden h-48">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" 
              />
            </Link>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center space-x-2 text-sm text-primary font-semibold mb-3">
                <span>{post.category}</span>
                <span className="text-slate-300">•</span>
                <span className="text-textSecondary font-normal">{post.readTime}</span>
              </div>
              <h2 className="text-xl font-heading font-bold mb-3 hover:text-primary transition-colors">
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="text-textSecondary line-clamp-3 mb-6 flex-grow">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-slate-50 mt-auto">
                <span className="text-sm text-textSecondary">{post.date}</span>
                <Link to={`/blog/${post.slug}`} className="text-primary font-semibold text-sm hover:underline">
                  Read More &rarr;
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
