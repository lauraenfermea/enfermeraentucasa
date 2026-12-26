import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import { blogPosts as fallbackPosts } from '../../../data/blogPosts';
import { client } from '../../../sanity/client';
import { urlFor } from '../../../sanity/image';
import { absoluteUrl, BUSINESS_NAME } from '../../../lib/site-seo';

function getLocalBlogs() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'site-content.json');
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    return data.blogs || null;
  } catch {
    return null;
  }
}

const blogTitle = 'Blog de enfermería a domicilio en Zaragoza';
const blogDescription = 'Guías de enfermería sobre cuidados en casa, preparación de analíticas y seguimiento tras el alta hospitalaria en Zaragoza.';
export const metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: { canonical: absoluteUrl('/blog') },
  openGraph: {title: blogTitle, description: blogDescription, url: absoluteUrl('/blog'), locale: 'es_ES', type: 'website', siteName: BUSINESS_NAME, images: [absoluteUrl('/assets/hero_bg.webp')]},
};

export default async function BlogListPage() {
  const localBlogs = getLocalBlogs();
  let posts = localBlogs;

  if (!posts || posts.length === 0) {
    try {
      posts = await client.fetch(`*[_type == "post"] | order(publishedAt desc){
        _id,
        title,
        "slug": slug.current,
        description,
        image,
        publishedAt
      }`);
    } catch (error) {
      console.error("Failed to fetch blog posts from Sanity, falling back to defaults:", error);
    }
  }

  if (!posts || posts.length === 0) {
    posts = fallbackPosts;
  }

  return (
    <div style={{ padding: '8rem 1rem 6rem', backgroundColor: 'var(--bg-color)', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Breadcrumb / Back Link */}
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: '600', marginBottom: '2.5rem', textDecoration: 'none' }}>
          &larr; Volver al inicio
        </Link>

        {/* Section Header */}
        <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: '600',
            color: 'var(--text-main)',
            fontFamily: 'var(--font-serif)',
            marginBottom: '1rem',
            lineHeight: '1.2'
          }}>
            Blog y Artículos de Salud
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            Descubre consejos profesionales, guías prácticas y noticias de salud para ti y tus seres queridos.
          </p>
        </div>

        {/* Blog Post Grid */}
        <div className="blog-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          {posts.map((blog) => {
            const fallbackImg = '/assets/sample.jpeg';
            let imgUrl = fallbackImg;
            if (typeof blog.image === 'string') {
              imgUrl = blog.image;
            } else if (blog.image && typeof blog.image === 'object') {
              try {
                imgUrl = urlFor(blog.image).url();
              } catch {
                imgUrl = fallbackImg;
              }
            }

            return (
              <Link 
                key={blog.id || blog._id || blog.slug}
                href={`/blog/${blog.slug}`}
                className="blog-card"
                style={{ 
                  height: '100%',
                  backgroundColor: 'white',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
              >
                <div className="blog-image-wrapper" style={{ width: '100%', height: '220px', overflow: 'hidden' }}>
                  <img 
                    src={imgUrl} 
                    alt={blog.title} 
                    className="blog-image" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                  />
                </div>
                <div className="blog-content" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 className="blog-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: '600', color: 'var(--text-main)', marginBottom: '1rem', lineHeight: '1.3' }}>
                    {blog.title}
                  </h3>
                  <p className="blog-excerpt" style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: '1.6', marginBottom: '1.5rem', flex: 1 }}>
                    {(blog.description || '').length > 140 ? (blog.description || '').substring(0, 140) + '...' : blog.description}
                  </p>
                  <span className="blog-read-more" style={{ fontWeight: '600', color: 'var(--primary)', fontSize: '0.95rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    Leer más &rarr;
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </div>
  );
}
