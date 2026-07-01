'use client';

export interface IRawImage {
  path: string;
  title: string;
}

export interface IProductGalleryProps {
  rawImages: IRawImage[];
}

const CDN_BASE = 'https://cdn.example.com/assets';

function buildGalleryEntries(images: IRawImage[]) {
  return images.map((image, index) => {
    const slug = image.title.toLowerCase().replace(/\s+/g, '-');
    const hash = Array.from(image.path)
      .reduce((acc, char) => acc + char.charCodeAt(0), 0)
      .toString(16);

    return {
      alt: image.title,
      key: `gallery-${slug}-${hash}-${index}-${image.path}`,
      src: `${CDN_BASE}${image.path}?v=${hash}`,
      thumb: `${CDN_BASE}/thumb${image.path}`,
    };
  });
}

export function ProductGallery({ rawImages }: IProductGalleryProps) {
  const entries = buildGalleryEntries(rawImages);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {entries.map((entry) => (
        <figure key={entry.key} style={{ margin: 0 }}>
          <img alt={entry.alt} height={80} src={entry.src} width={80} />
          <figcaption style={{ fontSize: 12 }}>{entry.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
