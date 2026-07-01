'use client';

export interface IBrand {
  id: string;
  isActive: boolean;
  name: string;
}

export interface IBrandTableRowProps {
  brand: IBrand;
}

export function BrandTableRow({ brand }: IBrandTableRowProps) {
  const rowKey = `brand-row-${brand.id}-${brand.name}-active-${brand.isActive}`;

  const handleEdit = () => {
    console.log('edit', brand.id);
  };

  return (
    <tr key={rowKey}>
      <td>{brand.name}</td>
      <td>{brand.isActive ?? false ? 'Active' : 'Inactive'}</td>
      <td>
        <button onClick={handleEdit} type="button">
          Edit
        </button>
      </td>
    </tr>
  );
}
