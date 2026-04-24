import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import ProductCard from "@/components/ProductCard";

export const dynamic = 'force-dynamic';

export default async function CategoryPage({ params }) {
  const { slug } = params;
  
  // Convert slug to readable format (e.g., "gaming-laptops" -> "Gaming Laptops")
  const categoryName = slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  await dbConnect();

  // Find products where the subCategory exactly matches, or if it's 'all', return everything.
  // We will add a 'subCategory' field to the Product model or just match against category/tags.
  // For simplicity, we'll match against 'category' or 'subCategory' fields.
  
  let products = [];
  
  if (slug === 'all') {
    products = await Product.find({});
  } else {
    // Regex for case-insensitive match on category or subCategory
    products = await Product.find({
      $or: [
        { category: new RegExp(`^${categoryName}$`, 'i') },
        { subCategory: new RegExp(`^${categoryName}$`, 'i') }
      ]
    });
  }

  // Convert to plain JS objects for React Server Components
  const plainProducts = products.map(doc => {
    const product = doc.toObject();
    product._id = product._id.toString();
    return product;
  });

  return (
    <div style={{ background: '#fcfcfc', minHeight: '100vh', padding: '4rem 5%' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3.5rem', fontWeight: 800, color: '#000', marginBottom: '1rem' }}>
          {categoryName}
        </h1>
        <p style={{ color: '#64748b', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Discover our exclusive collection of premium {categoryName.toLowerCase()}. 
          Curated for excellence and performance.
        </p>
      </div>

      {plainProducts.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '2.5rem'
        }}>
          {plainProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '5rem', background: 'white', borderRadius: '24px', border: '1px solid #eee' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#000' }}>No products found</h2>
          <p style={{ color: '#64748b' }}>We are currently updating our inventory for {categoryName}. Please check back later.</p>
        </div>
      )}
    </div>
  );
}
