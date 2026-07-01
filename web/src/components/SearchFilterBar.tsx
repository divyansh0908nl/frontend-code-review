'use client';

import { useState } from 'react';

import { cn } from '@/lib/cn';

export interface ISearchFilterBarProps {
  placeholder?: string;
}

export function SearchFilterBar({ placeholder = 'Search catalog…' }: ISearchFilterBarProps) {
  const [query, setQuery] = useState('');

  return (
    <div className={cn('search-filter', 'search-filter--row')}>
      <input
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        style={{ padding: 8, width: '100%' }}
        value={query}
      />
      <button
        onClick={() => {
          setQuery('');
        }}
        style={{ marginTop: 8 }}
        type="button"
      >
        Clear
      </button>
      {query ? <p style={{ fontSize: 12 }}>Filtering: {query}</p> : null}
    </div>
  );
}
