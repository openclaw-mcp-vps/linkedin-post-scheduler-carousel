import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LinkedIn Carousel Scheduler — Schedule & Track Carousel Posts',
  description: 'Create, schedule, and track performance of LinkedIn carousel posts with engagement analytics. Built for B2B marketers and personal brand builders.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="90ca30b2-ac90-4e38-8613-5c5bb5c7667b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
