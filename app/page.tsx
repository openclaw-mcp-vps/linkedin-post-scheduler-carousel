export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          LinkedIn Carousel Scheduler
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Schedule LinkedIn carousel posts{' '}
          <span className="text-[#58a6ff]">with analytics</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Create stunning carousel posts, schedule them at peak times, and track engagement metrics — all in one place. Built for B2B marketers and personal brand builders.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors duration-200 text-base"
        >
          Get Started — $11/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No contracts.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {['Carousel Builder', 'Smart Scheduling', 'Engagement Analytics', 'Auto-Post via Cron', 'LinkedIn API'].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-sm px-4 py-1.5 rounded-full">
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="flex items-end justify-center gap-1 mb-1">
            <span className="text-5xl font-bold text-white">$11</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <p className="text-[#6e7681] text-sm mb-6">Everything you need to grow on LinkedIn</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited carousel posts',
              'Visual drag-and-drop builder',
              'Schedule up to 90 days ahead',
              'Engagement & reach analytics',
              'LinkedIn API auto-publishing',
              'Email performance reports',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors duration-200 text-sm"
          >
            Start for $11/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the LinkedIn integration work?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">We use the official LinkedIn API to publish carousel posts on your behalf. You connect your LinkedIn account once via OAuth, and our cron jobs handle the rest — posting at your scheduled times automatically.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What analytics do I get?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">You get impressions, clicks, likes, comments, shares, and follower growth per post. Data is pulled from LinkedIn's analytics API and displayed in a clean dashboard so you can see what content resonates.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">Yes, absolutely. You can cancel at any time from your billing portal powered by Lemon Squeezy. There are no long-term contracts or cancellation fees — your subscription simply ends at the next billing cycle.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-sm text-[#6e7681]">
        © {new Date().getFullYear()} LinkedIn Carousel Scheduler. All rights reserved.
      </footer>
    </main>
  )
}
