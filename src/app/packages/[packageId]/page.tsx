import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PACKAGES, getPackageById } from '@/lib/packages';
import { ContinueProgramme } from './ContinueProgramme';

export function generateStaticParams() {
  return PACKAGES.map(pkg => ({ packageId: pkg.id }));
}

export default function ProgrammePage({ params }: { params: { packageId: string } }) {
  const pkg = getPackageById(params.packageId);
  if (!pkg) notFound();

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <Link href="/packages" className="text-sm text-gray-500 hover:text-red-600">All programmes</Link>
      <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-10 mt-6 shadow-sm">
        <h1 className="text-3xl font-black text-gray-900">{pkg.title}</h1>
        <p className="text-red-600 font-bold mt-3">{pkg.subtitle} · {pkg.price}</p>
        <p className="mt-6 text-gray-700">{pkg.detailSubtitle}</p>
        <ul className="list-disc pl-5 my-8 space-y-3 text-gray-700">
          {pkg.features.map(feature => <li key={feature}>{feature}</li>)}
        </ul>
        {pkg.footnote && <p className="text-sm text-gray-500 mb-6">{pkg.footnote}</p>}
        <ContinueProgramme packageId={pkg.id} />
      </div>
    </main>
  );
}
