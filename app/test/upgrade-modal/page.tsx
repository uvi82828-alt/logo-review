import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { UpgradeModalPreview } from '@/components/upgrade-modal-preview';

export const metadata: Metadata = {
  title: 'Upgrade Modal Test',
  description: 'Internal preview for the Logo Review daily usage upgrade modal.',
  robots: { index: false, follow: false },
};

export default function UpgradeModalTestPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <UpgradeModalPreview />
      <Footer />
    </div>
  );
}
