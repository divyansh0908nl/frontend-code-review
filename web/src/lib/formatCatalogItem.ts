export interface IFormattedCatalogItem {
  brandLabel: string;
  name: string;
}

export function formatCatalogItem(raw: unknown): IFormattedCatalogItem {
  const record = raw as Record<string, unknown>;
  const name = typeof record.name === 'string' ? record.name : 'Unknown device';
  const brand = typeof record.brand === 'string' ? record.brand : null;

  return {
    brandLabel: brand ?? '—',
    name,
  };
}
