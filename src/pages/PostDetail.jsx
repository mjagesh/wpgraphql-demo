import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchGraphQL, queries } from '../graphql';
import '../styles/PostDetail.css';

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadPost = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching post with slug:', slug);
        
        // Fetch all posts and find the one matching the slug
        const data = await fetchGraphQL(queries.getAllPostsFull);
        console.log('All posts fetched:', data);
        
        if (!isMounted) return;
        
        if (data && data.posts && Array.isArray(data.posts.nodes)) {
          const foundPost = data.posts.nodes.find(p => p.slug === slug);
          console.log('Found post:', foundPost);
          
          if (foundPost) {
            setPost(foundPost);
          } else {
            setError(`Post with slug "${slug}" not found. Available slugs: ${data.posts.nodes.map(p => p.slug).join(', ')}`);
            setPost(null);
          }
        } else {
          setError('No posts data available');
          setPost(null);
        }
      } catch (err) {
        if (!isMounted) return;
        console.error('Error loading post:', err);
        setError(err.message || 'Failed to load post');
        setPost(null);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadPost();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="post-detail-page">
        <div className="container">
          <p style={{ marginTop: '2rem' }}>Loading post...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="post-detail-page">
        <div className="container">
          <p style={{ marginTop: '2rem', color: '#dc3545' }}>⚠️ {error}</p>
          <Link to="/posts" className="btn btn-primary">
            Back to Posts
          </Link>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="post-detail-page">
        <div className="container">
          <p style={{ marginTop: '2rem' }}>Post not found.</p>
          <Link to="/posts" className="btn btn-primary">
            Back to Posts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="post-detail-page">
      <div className="container">
        <Link to="/posts" className="back-link">
          ← Back to Posts
        </Link>
        <article className="post-detail">
          {post.featuredImage?.node?.sourceUrl && (
            <img
              src={post.featuredImage.node.sourceUrl}
              alt={post.title}
              className="post-detail-image"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          )}
          <h1>{post.title}</h1>
          <p className="post-detail-meta">
            By {post.author?.node?.firstName || 'Unknown'} {post.author?.node?.lastName || ''} •{' '}
            {new Date(post.date).toLocaleDateString()}
          </p>
          <div
            className="post-detail-content"
            dangerouslySetInnerHTML={{ __html: post.content || '<p>No content available</p>' }}
          />
        </article>
      </div>
    </div>
  );
}
