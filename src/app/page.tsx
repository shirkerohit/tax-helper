import { Suspense } from 'react';
import { TaxSheet } from '../components/sheet/TaxSheet';

export default function Home() {
  return (
    <Suspense fallback={null}>
      <TaxSheet />
    </Suspense>
  );
}