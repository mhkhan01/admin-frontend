import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Scheduled maintenance | Admin Portal',
  description:
    'The admin portal is temporarily unavailable while we complete scheduled maintenance.',
  robots: { index: false, follow: false },
};

/**
 * Maintenance surface for Phase 1 admin.
 * Uses next/image (Phase 1 admin is not a static-export app) and the same Avenir
 * inline typography pattern as Phase 1 admin auth screens.
 */
export default function SorryForTheInconveniencePage() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center px-5 sm:px-6 py-10 sm:py-12 bg-booking-bg">
      <div className="w-full max-w-lg text-center">
        <Image
          src="/blue-teal.webp"
          alt="Booking Hub Logo"
          width={240}
          height={64}
          className="h-12 sm:h-14 w-auto mx-auto mb-10 object-contain max-w-full"
          priority
        />
        <h1
          className="text-2xl sm:text-3xl font-bold text-booking-dark mb-8 leading-tight"
          style={{ fontFamily: 'var(--font-avenir)', fontWeight: 700 }}
        >
          Sorry for the inconvenience
        </h1>
        <p
          className="text-base sm:text-lg text-booking-gray mb-8 leading-relaxed"
          style={{ fontFamily: 'var(--font-avenir-regular)', fontWeight: 400 }}
        >
          The admin portal is currently undergoing scheduled maintenance while we complete an
          important system update.
        </p>
        <p
          className="text-sm sm:text-base text-booking-gray mb-8 leading-relaxed"
          style={{ fontFamily: 'var(--font-avenir-regular)', fontWeight: 400 }}
        >
          The portal will be available again shortly. Thank you for your patience while we
          complete this work safely.
        </p>
        <p
          className="text-sm sm:text-base text-booking-gray leading-relaxed"
          style={{ fontFamily: 'var(--font-avenir-regular)', fontWeight: 400 }}
        >
          For any enquiries, please contact us at{' '}
          <a href="mailto:info@booking-hub.co.uk" className="text-booking-teal underline-offset-2 hover:underline">
            info@booking-hub.co.uk
          </a>{' '}
          or call{' '}
          <a href="tel:+441639502345" className="text-booking-teal underline-offset-2 hover:underline">
            01639 502345
          </a>
          .
        </p>
      </div>
    </main>
  );
}
