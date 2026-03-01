import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchGraphQL, queries } from '../graphql';
import '../styles/Posts.css';

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const pageSize = 5;

  const loadPosts = async (after = null) => {
    try {
      if (after) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const data = await fetchGraphQL(queries.getAllPosts, { first: pageSize, after });
      console.log('Fetched page', { after, data });

      if (data && data.posts && data.posts.nodes) {
        setPosts(prev => (after ? [...prev, ...data.posts.nodes] : data.posts.nodes));
        setCursor(data.posts.pageInfo.endCursor);
        setHasMore(data.posts.pageInfo.hasNextPage);
      } else {
        setError('No posts data returned');
      }
    } catch (err) {
      console.error('Error loading posts:', err);
      setError(err.message || 'Failed to load posts');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!cancelled) await loadPosts();
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    // loading skeleton same as before
    return (
      <div className="posts-page">
        <div className="container">
          <h1>Blog Posts</h1>
          <div className="posts-grid">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="post-card">
                <div className="skeleton skeleton-image" />
                <div className="post-content">
                  <div className="skeleton skeleton-title" />
                  <div className="skeleton skeleton-excerpt" />
                  <div className="skeleton skeleton-excerpt" />
                  <div className="skeleton skeleton-button" />
                </div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', color: '#999', fontSize: '14px' }}>
            Fetching posts…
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

  const handleLoadMore = () => {
    if (hasMore && !loadingMore) {
      loadPosts(cursor);
    }
  };

  return (
    <div className="posts-page">
      <div className="container">
        <h1>Blog Posts</h1>
        {posts.length > 0 ? (
          <>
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
            {hasMore && (
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <button
                  className="btn btn-secondary"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                >
                  {loadingMore ? 'Loading...' : 'Load More'}
                </button>
              </div>
            )}
          </>
        ) : (
          <p>No posts found.</p>
        )}
      </div>
    </div>
  );
}

