import Link from 'next/link'
const slides = [
['01 · Need','A hardware-store replenishment employee may need to know whether a supplier has actually accepted an order before promising materials. This need is unvalidated.'],
['02 · Product','FerreBot is a fixed-fixture local simulation. Ambiguous packaging stops confirmation; a resolved fictional example can be authorized locally. Supplier receipt is not verified. No real WhatsApp, AI parsing, reservation or dispatch.'],
['03 · Users','Proposed user: replenishment employee. Proposed payer: distributor. Compare the employee’s existing WhatsApp routine before requiring a new interface.'],
['04 · Price','Starter hypothesis: MXN 799/month. A 10:1 value threshold is MXN 7,990/month, not observed savings. No actual purchase commitment.'],
['05 · Next step','Observe a consenting employee reviewing an ambiguous fictional order; record their next action without coaching. Compare simpler alternatives. Do not claim demand from a demo.']
]
export default function AboutPage(){return <main className="mx-auto max-w-3xl px-5 py-12"><nav className="flex gap-4 text-sm"><Link href="/">Demo</Link><Link href="/pricing">Pricing</Link></nav><h1 className="my-6 text-3xl font-bold">FerreBot · Week 16 defense</h1>{slides.map(([title,body])=><section key={title} className="my-4 rounded-xl border p-6"><h2 className="text-xl font-semibold">{title}</h2><p className="mt-3 leading-7">{body}</p></section>)}</main>}
