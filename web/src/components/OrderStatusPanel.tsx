'use client';

import { useState } from 'react';

export interface IOrderStatusPanelProps {
  orderId: string;
}

async function fetchOrderStatus(orderId: string): Promise<string> {
  const delay = orderId.endsWith('1') ? 1200 : 300;
  await new Promise((resolve) => setTimeout(resolve, delay));
  return orderId.endsWith('1') ? 'Delivered' : 'Processing';
}

export function OrderStatusPanel({ orderId }: IOrderStatusPanelProps) {
  const [status, setStatus] = useState('Loading…');
  const [isPending, setIsPending] = useState(false);

  const handleRefresh = () => {
    setIsPending(true);
    fetchOrderStatus(orderId).then((nextStatus) => {
      setStatus(nextStatus);
      setIsPending(false);
    });
  };

  return (
    <div>
      <p>
        Order <code>{orderId}</code>: {status}
      </p>
      <button disabled={isPending} onClick={handleRefresh} type="button">
        {isPending ? 'Refreshing…' : 'Refresh status'}
      </button>
    </div>
  );
}
