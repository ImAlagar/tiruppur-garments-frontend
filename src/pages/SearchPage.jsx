import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchProducts } from '../api/product.api';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';
  const page = Number(searchParams.get('page') || 1);
  const limit = Number(searchParams.get('limit') || 12);

  const [results, setResults] = useState({ products: [], pagination: { total: 0 } });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    const fetchResults = async () => {
      setLoading(true);
      try {
        const res = await searchProducts({ query, page, limit });
        if (res.data?.success) setResults(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [query, page, limit]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Search results for "{query}"</h2>
      {loading && <p>Loading...</p>}
      {!loading && results.products.length === 0 && <p>No products found.</p>}
      <div className="grid grid-cols-3 gap-4">
        {results.products.map(product => (
          <div key={product.id} className="border p-3 rounded">
            <img
              src={product.variants?.[0]?.variantImages?.[0]?.imageUrl}
              alt={product.name}
              className="w-full h-48 object-cover mb-2"
            />
            <h3 className="font-medium">{product.name}</h3>
            <p>₹{product.offerPrice || product.normalPrice}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
