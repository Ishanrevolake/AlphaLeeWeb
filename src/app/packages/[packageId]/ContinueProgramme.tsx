'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { choosePackage } from '@/lib/onboardingDraft';

export function ContinueProgramme({ packageId }: { packageId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function continueSignup() {
    setBusy(true);
    setError('');
    try {
      router.push(await choosePackage(packageId));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to select this programme. Please retry.');
      setBusy(false);
    }
  }

  return <>
    {error && <p role="alert" className="text-red-600 mb-4">{error}</p>}
    <Button onClick={continueSignup} isLoading={busy}>Continue with this programme</Button>
  </>;
}
