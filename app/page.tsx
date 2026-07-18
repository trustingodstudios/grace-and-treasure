import MailingListForm from "./MailingListForm";

type Destination = { name: string; note: string; href?: string; status?: string };

const pathways: { id: string; title: string; promise: string; cue: string; items: Destination[] }[] = [
  {
    id: "shop",
    title: "Shop",
    cue: "Thoughtfully gathered",
    promise: "Secondhand finds and faith-filled resources chosen with care.",
    items: [
      { name: "eBay", note: "Resale finds for home, family, and everyday life", href: "https://www.ebay.com/usr/graceandtreasure" },
      { name: "Etsy", note: "Children’s Christian coloring studies", status: "Coming soon" },
      { name: "Depop", note: "Curated clothing and distinctive secondhand pieces", href: "https://www.depop.com/_savedbygrace/" },
      { name: "Mercari", note: "Practical treasures ready for a new home", href: "https://www.mercari.com/u/graceandtreasure/?sv=0" },
      { name: "Poshmark", note: "Closet finds, accessories, and more", href: "https://poshmark.com/closet/gracentreasure" },
    ],
  },
  {
    id: "follow",
    title: "Follow",
    cue: "Come along with Shelby",
    promise: "Watch the stewardship journey and stay close to what comes next.",
    items: [
      { name: "TikTok", note: "Reselling, family life, and everyday progress", href: "https://www.tiktok.com/@graceandtreasure" },
      { name: "YouTube", note: "Full episodes and the deeper story", status: "Coming soon" },
      { name: "Email list", note: "New resources, milestones, and notes from Shelby", href: "#connect" },
      { name: "Instagram", note: "Grace & Treasure in photos and short updates", href: "https://www.instagram.com/graceandtreasure" },
      { name: "Linktree", note: "Every Grace & Treasure destination in one place", href: "https://linktr.ee/graceandtreasure" },
    ],
  },
  {
    id: "give",
    title: "Give",
    cue: "Put generosity in motion",
    promise: "Support practical acts of kindness through the Grace & Treasure ministry.",
    items: [
      { name: "Zeffy", note: "One-time or recurring ministry support", status: "Setting up" },
      { name: "Cash App", note: "Temporary account name: Genesis Gardens Kids", href: "https://cash.app/$genesisgardenskids" },
      { name: "Venmo", note: "Give through @graceandtreasure", href: "https://venmo.com/u/graceandtreasure" },
      { name: "PayPal", note: "One-time support through PayPal", status: "Coming soon" },
    ],
  },
];

export default function Home() {
  const mailingListEndpoint = process.env.NEXT_PUBLIC_MAILING_LIST_ENDPOINT ?? "";

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header">
        <nav className="shell nav" aria-label="Main navigation">
          <a className="wordmark" href="#top" aria-label="Grace and Treasure home">
            <img src="grace-treasure-wordmark.png" alt="Grace and Treasure" />
          </a>
          <div className="nav-links"><a href="#story">Our story</a><a href="#pathways">Explore</a><a className="nav-button" href="#pathways">Find your path</a></div>
        </nav>
      </header>

      <main id="main">
        <section className="welcome" id="top">
          <div className="shell welcome-grid">
            <div className="welcome-copy">
              <p className="brand-line">Faithful finds · meaningful living</p>
              <h1>Stewarding the everyday with <em>grace.</em></h1>
              <p className="welcome-lede">Grace &amp; Treasure brings together thoughtful resale, family-centered faith resources, and practical generosity—all led by founder Shelby.</p>
              <div className="welcome-actions"><a className="button primary" href="#pathways">Explore Grace &amp; Treasure</a><a className="founder-link" href="#story">Meet Shelby <span aria-hidden="true">→</span></a></div>
            </div>
            <div className="welcome-media" aria-label="Welcome video placeholder">
              <div className="video-frame">
                <img src="grace-treasure-icon.png" alt="Grace and Treasure dove and ribbon" />
                <div><span>Welcome from Shelby</span><p>A personal introduction to the heart and mission of Grace &amp; Treasure is coming here.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="pathways" id="pathways" aria-labelledby="pathway-heading">
          <div className="shell">
            <div className="pathway-intro"><p id="pathway-heading">Choose where you’d like to begin.</p></div>
            <div className="pathway-list">
              {pathways.map((pathway) => (
                <details className={`pathway pathway-${pathway.id}`} key={pathway.id}>
                  <summary><span>{pathway.title}</span><span className="disclosure-icon" aria-hidden="true"><i></i><i></i></span></summary>
                  <div className="destination-list">
                    <p className="pathway-promise">{pathway.promise}</p>
                    {pathway.items.map((item) => item.href ? (
                      <a className="destination" href={item.href} key={item.name} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined}><span><strong>{item.name}</strong><small>{item.note}</small></span><b aria-hidden="true">↗</b></a>
                    ) : (
                      <div className="destination pending" key={item.name}><span><strong>{item.name}</strong><small>{item.note}</small></span><em>{item.status ?? "Coming soon"}</em></div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
            <p className="pending-note" id="links-pending">Live destinations are linked and open in a new tab. Etsy, YouTube, Zeffy, and PayPal will activate as their accounts become ready.</p>
          </div>
        </section>

        <section className="story" id="story">
          <div className="shell story-grid">
            <div className="story-mark"><img src="grace-treasure-icon.png" alt="" /><p>Founder-led.<br/>Purpose-rooted.</p></div>
            <div className="story-content">
              <p className="section-label">Why this matters</p>
              <h2>There is purpose in what we’ve already been given.</h2>
              <div className="story-columns">
                <p>Shelby began Grace &amp; Treasure from the honest work of reselling: finding value where others might overlook it, serving buyers well, and using the income to help her family move toward freedom from debt.</p>
                <p>That same spirit of stewardship reaches further. The brand will create deeper Christian resources for families and help turn community support into groceries, encouragement, and tangible kindness for people walking through hard seasons.</p>
              </div>
              <blockquote>“For where your treasure is, there your heart will be also.” <cite>Matthew 6:21</cite></blockquote>
            </div>
          </div>
        </section>

        <section className="email-invite" id="connect">
          <div className="shell email-grid">
            <div><p className="section-label">Stay close</p><h2>A thoughtful note when there’s something worth sharing.</h2></div>
            <div className="email-signup"><p>Receive new family resources, shop openings, stewardship milestones, and opportunities to take part in the generosity work.</p><MailingListForm endpoint={mailingListEndpoint}/><p className="privacy-note">Your address stays with Grace &amp; Treasure. We never sell or share the list.</p></div>
          </div>
        </section>
      </main>

      <footer><div className="shell footer-inner"><a href="#top"><img src="grace-treasure-wordmark.png" alt="Grace and Treasure" /></a><a className="footer-link" href="https://linktr.ee/graceandtreasure" target="_blank" rel="noreferrer">Visit our Linktree ↗</a><p>© {new Date().getFullYear()} Grace &amp; Treasure</p></div></footer>
    </>
  );
}
