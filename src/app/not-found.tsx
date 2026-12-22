import Link from 'next/link';
export default function NotFound() {
  return <div className="wrap page-head lost"><h1>That page isn&rsquo;t here</h1><p>The link may be old. Everything you need is on the home page.</p><div className="actions"><Link className="btn" href="/">Go to the home page</Link><Link className="btn ghost" href="/services">See services</Link></div></div>;
}
