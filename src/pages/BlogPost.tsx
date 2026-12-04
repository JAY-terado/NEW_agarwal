import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Clock, ArrowLeft, Share2, Link2, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { getBlogByIdAxios } from '../_api/admin';
import { resolveFileUrl } from '../_api/fileUpload';
import { type BlogPost as BlogPostType } from '../data/blogs';
import blogGreen from '../assets/blog-green-sustainable-homes-virar.webp';

export default function BlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success('Blog link copied!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy link');
    }
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: post?.title || 'Agarwal Group Blog',
          text: post?.excerpt || '',
          url: shareUrl,
        });
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
      }
    }
    await handleCopyLink();
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!id) return;
    
    setIsLoading(true);
    getBlogByIdAxios(Number(id)).then(response => {
      const data = response?.data?.blog || response?.data || response?.blog || response;
      if (data && (data.title || data.titlename)) { // Check if valid blog exists
        const rawImg =
          data.blogImageURL ||
          (Array.isArray(data.imageurl) && data.imageurl.length > 0 ? data.imageurl[0] : data.imageurl) ||
          (data.blogImageFileName ? `/uploads/blogs/${data.blogImageFileName}` : '') ||
          data.image ||
          '';
        setPost({
          id: data.id.toString(),
          title: data.title || data.titlename,
          category: data.blogCategory || data.category || '',
          excerpt: data.blogSummary || data.summary || '',
          content: data.blogDescription || data.article || '',
          image: resolveFileUrl(rawImg, data.relativePath),
          date: new Date(data.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
        });
      } else {
        navigate('/blogs');
      }
    }).catch(e => {
      console.error(e);
      navigate('/blogs');
    }).finally(() => {
      setIsLoading(false);
    });
  }, [id, navigate]);

  if (isLoading) {
    return <div className="bg-white min-h-screen text-ink pb-24 pt-32 text-center text-taupe">Loading story...</div>;
  }

  if (!post) return null;

  return (
    <div className="bg-white min-h-screen text-ink pb-24">
      {/* Article Header (White Background) */}
      <header className="w-full max-w-4xl mx-auto px-6 pt-32 sm:pt-40 pb-8">
        <Link to="/blogs" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-taupe hover:text-brass transition-colors mb-8">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Journal
        </Link>
        
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.1] text-ink mb-6">
          {post.title}
        </h1>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-y border-line py-4 mb-8">
          <div className="flex flex-wrap gap-4 items-center text-xs uppercase tracking-wider text-ink-soft font-semibold">
            <span>By <span className="text-ink font-bold border-b border-ink">Agarwal Group</span></span>
            <span className="w-1 h-1 rounded-full bg-line"></span>
            <span>Published {post.date}</span>
            <span className="w-1 h-1 rounded-full bg-line"></span>
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 3 min read</span>
          </div>
          
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] uppercase tracking-widest font-bold text-taupe mr-1">Share:</span>
            <button
              type="button"
              onClick={handleShare}
              title="Share this blog"
              aria-label="Share this blog"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory text-ink hover:bg-brass hover:text-white transition-colors text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              title="Copy blog link"
              aria-label="Copy blog link"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory text-ink hover:bg-brass hover:text-white transition-colors text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Link'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Image */}
      <section className="w-full max-w-5xl mx-auto px-6 mb-12">
        <div className="w-full h-[40vh] sm:h-[60vh] bg-ivory rounded-lg overflow-hidden">
          <img
            src={resolveFileUrl(post.image) || blogGreen}
            alt={post.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src !== blogGreen) {
                target.src = blogGreen;
              }
            }}
          />
        </div>
        <div className="mt-3 text-[10px] sm:text-xs text-taupe font-medium flex justify-between">
          <span>Image via Agarwal Group Real Estate</span>
          <span className="uppercase tracking-widest text-brass-deep">{post.category}</span>
        </div>
      </section>

      {/* Article Content */}
      <section className="w-full max-w-3xl mx-auto px-6">
        <p className="text-lg sm:text-xl font-serif text-ink font-medium leading-relaxed mb-8 italic">
          {post.excerpt}
        </p>
        
        <article className="flex flex-col gap-6">
          {Array.isArray(post.content) ? (
            post.content.map((paragraph, index) => (
              <p key={index} className="text-[15px] sm:text-[17px] text-ink-soft leading-[1.8] font-light">
                {paragraph}
              </p>
            ))
          ) : (
            <div 
              className="prose prose-lg max-w-none text-[15px] sm:text-[17px] text-ink-soft leading-[1.8] font-light [&>p]:mb-6"
              dangerouslySetInnerHTML={{ __html: post.content }} 
            />
          )}
        </article>
      </section>
    </div>
  );
}
