# WPGraphQL Demo - React Frontend

A modern React frontend application that demonstrates WPGraphQL integration with a WordPress site. This project showcases how to fetch and display blog posts and WooCommerce products using GraphQL.

## Features

✨ **Blog Management**
- Display all blog posts from WordPress
- Individual post detail pages with full content
- Rich content rendering with author and date information
- Featured images for posts

🛍️ **E-Commerce Integration**
- Display WooCommerce products (if available)
- Product detail pages with pricing and descriptions
- Responsive product grid layout
- Add to cart button (UI ready for integration)

🎨 **User Experience**
- Responsive design that works on all devices
- Modern navigation header with menus
- Professional footer with copyright
- Smooth page transitions and hover effects
- Loading states for data fetching

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **React Router v7** - Client-side routing
- **Apollo Client** - GraphQL client for data fetching
- **GraphQL** - Query language for API

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header
│   └── Footer.jsx          # Footer with copyright
├── pages/
│   ├── Home.jsx            # Home page
│   ├── Posts.jsx           # Blog posts listing
│   ├── PostDetail.jsx      # Individual post page
│   ├── Shop.jsx            # Products listing
│   └── ProductDetail.jsx   # Individual product page
├── queries/
│   ├── posts.js            # GraphQL queries for posts
│   └── products.js         # GraphQL queries for products
├── styles/
│   ├── Header.css
│   ├── Footer.css
│   ├── Home.css
│   ├── Posts.css
│   ├── PostDetail.css
│   ├── Shop.css
│   └── ProductDetail.css
├── apolloClient.js         # Apollo Client configuration
├── App.jsx                 # Main app component with routing
└── main.jsx                # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5174/` (or another port if 5174 is in use).

## Configuration

The GraphQL endpoint is configured in `src/apolloClient.js`:

```javascript
const client = new ApolloClient({
  link: new HttpLink({
    uri: 'https://demo.wpgraphql.com/graphql',
  }),
  cache: new InMemoryCache(),
});
```

Currently configured to use the demo WPGraphQL endpoint at `https://demo.wpgraphql.com/graphql`.

## Pages & Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page with feature highlights |
| `/posts` | Posts | Blog posts listing page |
| `/post/:slug` | PostDetail | Individual blog post page |
| `/shop` | Shop | Products listing (if WooCommerce available) |
| `/product/:slug` | ProductDetail | Individual product page |

## GraphQL Queries

### Posts
```graphql
query AllPosts {
  posts {
    nodes {
      id
      title
      slug
      excerpt
      content
      author { node { firstName lastName } }
      date
      featuredImage { node { sourceUrl } }
    }
  }
}
```

### Products
```graphql
query AllProducts {
  products(first: 20) {
    nodes {
      id
      name
      slug
      price
      image { sourceUrl }
      description
    }
  }
}
```

## API Endpoint

This project uses the following WPGraphQL endpoint:
- **URL**: https://demo.wpgraphql.com/graphql
- **Data**: Sample WordPress site with posts and products

## Features Breakdown

### Header Navigation
- Logo/Home link
- Navigation menu: Home, Posts/Blog, Shop
- Responsive mobile-friendly design

### Posts Page
- Grid layout of blog posts
- Post cards with featured images
- Author information and publication date
- Read More links to detail pages

### Post Detail Page
- Full post content with rich HTML rendering
- Featured image
- Author and publication date
- Back to posts navigation

### Shop Page
- Product grid layout
- Product images, names, and prices
- Short descriptions
- View Details links
- Graceful handling if WooCommerce is not available

### Product Detail Page
- Large product image
- Full product description
- Pricing information
- Add to Cart button (UI ready)
- Back to shop navigation

### Footer
- Copyright notice with site owner name (jageshmadhaiyan)
- Year 2026
- Clean, professional design

## Styling & CSS

The project uses modern CSS with:
- CSS Grid for layouts
- Flexbox for component alignment
- CSS variables for consistent styling
- Responsive design with media queries
- Smooth transitions and hover effects

All styles are organized by component in the `src/styles/` directory.

## Customization

### Change GraphQL Endpoint
Edit `src/apolloClient.js`:
```javascript
uri: 'https://your-wordpress-site.com/graphql'
```

### Update Footer Copyright
Edit `src/components/Footer.jsx`:
```javascript
<p>&copy; 2026 Your Name. All rights reserved.</p>
```

### Modify Navigation
Edit `src/components/Header.jsx` to add/remove menu items.

## Error Handling

The application includes error handling for:
- GraphQL query failures
- Missing data (posts/products)
- WooCommerce unavailability (graceful fallback on Shop page)
- Invalid post/product slugs

## Performance

- Apollo Client caching for optimized queries
- Code splitting with React Router
- Lazy loading of pages
- Optimized image rendering

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Production Build

```bash
npm run build
```

Creates optimized production build in the `dist/` directory.

## Development Commands

```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build locally
npm run lint    # Run ESLint
```

## License

This project is created for demonstration purposes.

## Author

Created by jageshmadhaiyan - 2026

---

**Note**: This is a demonstration project using the public WPGraphQL demo endpoint. For production use, replace it with your own WordPress site with WPGraphQL enabled.
