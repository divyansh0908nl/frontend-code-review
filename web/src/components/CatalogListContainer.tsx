'use client';

import { useEffect, useState } from 'react';

import { formatCatalogItem } from '@/lib/formatCatalogItem';

interface ICatalogListResult {
  data?: { items: Array<Record<string, unknown>> };
  error: Error | null;
  isPending: boolean;
}

function useCatalogListQuery(): ICatalogListResult {
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<{ items: Array<Record<string, unknown>> }>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setData({
        items: [
          { brand: 'Samsung', id: '1', name: 'Galaxy S24' },
          { brand: 'Apple', id: '2', name: 'iPhone 15' },
        ],
      });
      setIsPending(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  return { data, error, isPending };
}

export function CatalogListContainer() {
  const { data, error, isPending } = useCatalogListQuery();
  const { items } = data ?? { items: [] };

  if (isPending) {
    return <p>Loading catalog…</p>;
  }

  if (error) {
    return <p role="alert">Failed to load catalog.</p>;
  }

  return (
    <ul>
      {items.map((item) => {
        const formatted = formatCatalogItem(item);
        return (
          <li key={String(item.id)}>
            {formatted.name} — {formatted.brandLabel}
          </li>
        );
      })}
    </ul>
  );
}
