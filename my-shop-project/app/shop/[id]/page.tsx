interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return <div>/shop/{params.id} – страница продукта (заглушка)</div>;
}

