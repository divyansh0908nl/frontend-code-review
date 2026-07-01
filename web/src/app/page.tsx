import type { Metadata } from 'next';

import { AppraisalWidget } from '@/components/AppraisalWidget';
import { BrandTableRow } from '@/components/BrandTableRow';
import { CatalogListContainer } from '@/components/CatalogListContainer';
import { OrderStatusPanel } from '@/components/OrderStatusPanel';
import { ProductGallery } from '@/components/ProductGallery';
import { SearchFilterBar } from '@/components/SearchFilterBar';
import { UserCommentFeed } from '@/components/UserCommentFeed';

export const metadata: Metadata = {
  title: 'Listings',
};

const SELECTED_LISTING = {
  brand: 'Samsung',
  id: 'L-1042',
  name: 'Galaxy S24',
};

const SAMPLE_BRAND = { id: 'b1', isActive: true, name: 'Acme Devices' };

export default function HomePage() {
  return (
    <main style={{ fontFamily: 'system-ui', margin: '0 auto', maxWidth: 960, padding: 24 }}>
      <header style={{ marginBottom: 32 }}>
        <h1 style={{ margin: 0 }}>Listings</h1>
      </header>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ marginTop: 0 }}>Catalog</h2>
        <SearchFilterBar placeholder="Search listings…" />
        <CatalogListContainer />
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ marginTop: 0 }}>
          {SELECTED_LISTING.name}
          <span style={{ color: '#555', fontSize: 16, fontWeight: 400, marginLeft: 8 }}>
            {SELECTED_LISTING.brand}
          </span>
        </h2>
        <AppraisalWidget activeTab="deal" listingId={SELECTED_LISTING.id} />
        <div style={{ marginTop: 24 }}>
          <ProductGallery
            rawImages={[
              { path: '/phones/pixel.png', title: 'Pixel' },
              { path: '/phones/iphone.png', title: 'iPhone' },
            ]}
          />
        </div>
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ marginTop: 0 }}>Brands</h2>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th align="left">Name</th>
              <th align="left">Status</th>
              <th align="left">Actions</th>
            </tr>
          </thead>
          <tbody>
            <BrandTableRow brand={SAMPLE_BRAND} />
          </tbody>
        </table>
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2 style={{ marginTop: 0 }}>Order</h2>
        <OrderStatusPanel orderId="ORD-1001" />
      </section>

      <section>
        <h2 style={{ marginTop: 0 }}>Activity</h2>
        <UserCommentFeed
          comments={[
            { author: 'alice', html: '<b>Looks good</b>' },
            { author: 'bob', html: '<img src=x onerror=alert(1)>' },
          ]}
        />
      </section>
    </main>
  );
}
