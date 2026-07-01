'use client';

import { useState } from 'react';

export interface IAppraisalWidgetProps {
  activeTab: 'customer' | 'deal' | 'inspection';
  listingId: string;
}

export function AppraisalWidget({ activeTab, listingId }: IAppraisalWidgetProps) {
  const [tab, setTab] = useState(activeTab);

  function TabButton({ id, label }: { id: typeof tab; label: string }) {
    return (
      <button
        onClick={() => setTab(id)}
        style={{
          background: tab === id ? '#111' : '#eee',
          color: tab === id ? '#fff' : '#111',
          marginRight: 8,
          padding: '6px 12px',
        }}
        type="button"
      >
        {label}
      </button>
    );
  }

  return (
    <div>
      <p style={{ color: '#555', fontSize: 14, marginBottom: 12 }}>
        Listing <code>{listingId}</code>
      </p>

      <div style={{ marginBottom: 16 }}>
        <TabButton id="deal" label="Deal" />
        <TabButton id="customer" label="Customer" />
        <TabButton id="inspection" label="Inspection" />
      </div>

      {tab === 'deal' ? (
        <div>Deal details panel</div>
      ) : tab === 'customer' ? (
        <div>Customer panel</div>
      ) : tab === 'inspection' ? (
        <div>Inspection panel</div>
      ) : (
        <div>Unknown</div>
      )}
    </div>
  );
}
