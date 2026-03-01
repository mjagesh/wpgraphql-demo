import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchGraphQL, queries } from '../graphql';
import '../styles/Posts.css';

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Starting to fetch posts...');
        
        const data = await fetchGraphQL(queries.getAllPosts);
        
        if (!isMounted) return;
        
        console.log('Fetched data:', data);
        
        if (data && data.posts && Array.isArray(data.posts.nodes)) {
          console.log('Setting posts:', data.posts.nodes.length);
          setPosts(data.posts.nodes);
        } else {
          console.error('Unexpected data structure:', data);
          setPosts([]);
          setError('No posts data returned');
        }
      } catch (err) {
        if (!isMounted) return;
        console.error('Error loading posts:', err);
        setError(err.message || 'Failed to load posts');
        setPosts([]);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="posts-page">
        <div className="container">
          <h1>Blog Posts</h1>
          <p style={{ textAlign: 'center', fontSize: '18px' }}>Loading posts...</p>
          <p style={{ textAlign: 'center', color: '#999', fontSize: '14px' }}>
            If this takes too long, please check the browser console (F12) for errors
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="posts-page">
        <div className="container">
          <h1>Blog Posts</h1>
          <p className="error-message">⚠️ Error loading posts: {error}</p>
          <p>The WordPress GraphQL API may be temporarily unavailable. Please try refreshing the page.</p>
          <button onClick={() => window.location.reload()} className="btn btn-primary">
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="posts-page">
      <div className="container">
        <h1>Blog Posts</h1>
        {posts.length > 0 ? (
          <div className="posts-grid">
            {posts.map((post) => (
              <div key={post.id} className="post-card">
                {post.featuredImage?.node?.sourceUrl && (
                  <img
                    src={post.featuredImage.node.sourceUrl}
                    alt={post.title}
                    className="post-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                )}
                <div className="post-content">
                  <h2>{post.title}</h2>
                  <p className="post-meta">
                    By {post.author?.node?.firstName || 'Unknown'} {post.author?.node?.lastName || ''} •{' '}
                    {new Date(post.date).toLocaleDateString()}
                  </p>
                  <div
                    className="post-excerpt"
                    dangerouslySetInnerHTML={{ __html: post.excerpt || 'No excerpt available' }}
                  />
                  <Link to={`/post/${post.slug}`} className="btn btn-primary">
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No posts found.</p>
        )}
      </div>
    </div>
  );
}
