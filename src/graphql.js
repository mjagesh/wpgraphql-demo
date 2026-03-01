// GraphQL API endpoint
const GRAPHQL_ENDPOINT = 'https://demo.wpgraphql.com/graphql';

// Fetch function for GraphQL queries with timeout
export const fetchGraphQL = async (query, variables = {}, timeoutMs = 10000) => {
  try {
    console.log('Fetching GraphQL with variables:', variables);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    
    const response = await fetch(GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    console.log('GraphQL Response:', data);
    
    if (data.errors) {
      throw new Error(data.errors[0].message);
    }

    return data.data;
  } catch (error) {
    console.error('GraphQL fetch error:', error);
    throw error;
  }
};

// GraphQL Queries
export const queries = {
  getAllPosts: `
    query AllPosts {
      posts(first: 100) {
        nodes {
          id
          author {
            node {
              firstName
              lastName
            }
          }
          date
          excerpt
          link
          slug
          title
          uri
          featuredImage {
            node {
              sourceUrl
            }
          }
          content
        }
      }
    }
  `,

  // Get post by slug (simpler and more reliable)
  getPostBySlug: `
    query GetPostBySlug($slug: String!) {
      posts(where: { name: $slug }) {
        nodes {
          id
          author {
            node {
              firstName
              lastName
            }
          }
          date
          excerpt
          link
          slug
          title
          uri
          content
          featuredImage {
            node {
              sourceUrl
            }
          }
        }
      }
    }
  `,

  // Alternative: Get all posts and filter by slug in component
  getAllPostsFull: `
    query AllPostsFull {
      posts(first: 100) {
        nodes {
          id
          author {
            node {
              firstName
              lastName
            }
          }
          date
          excerpt
          link
          slug
          title
          uri
          content
          featuredImage {
            node {
              sourceUrl
            }
          }
        }
      }
    }
  `,

  getAllProducts: `
    query AllProducts {
      products(first: 20) {
        nodes {
          id
          databaseId
          name
          slug
          link
          image {
            sourceUrl
          }
          price
          regularPrice
          description
        }
      }
    }
  `,

  getProductBySlug: `
    query GetProductBySlug($slug: String!) {
      productBySlug(slug: $slug) {
        id
        databaseId
        name
        slug
        link
        image {
          sourceUrl
        }
        price
        regularPrice
        description
        shortDescription
      }
    }
  `,
};
