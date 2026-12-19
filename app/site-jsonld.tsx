const SITE_URL = "https://smart-bill-manager-web.sardar-khan299.workers.dev";

export function SiteJsonLd(){
  const sameAs = [
    "https://play.google.com/store/apps/details?id=com.smartbillmanager",
    "https://www.youtube.com/@SmartBillManager",
    "https://www.crunchbase.com/organization/smart-bill-manager",
    "https://linktr.ee/smartbillmanager",
    "https://heylink.me/smartbillmanager/",
    "https://hashnode.com/@smartbillmanager",
    "https://about.me/smartbillmanager",
    "https://www.producthunt.com/products/budget-planner-bill-tracker",
    "https://www.indiehackers.com/product/smart-bill-manager",
    "https://dev.to/sardar_khan_a264a03a8be27",
    "https://bsky.app/profile/sardarkhan299.bsky.social",
    "https://mastodon.social/@sardarkhan299"
  ];

  const organization={
    "@context":"https://schema.org",
    "@type":"Organization",
    "@id":`${SITE_URL}/#organization`,
    "name":"Smart Bill Manager",
    "url":`${SITE_URL}/`,
    "logo":`${SITE_URL}/icon.svg`,
    "sameAs": sameAs
  };

  const website={
    "@context":"https://schema.org",
    "@type":"WebSite",
    "@id":`${SITE_URL}/#website`,
    "name":"Smart Bill Manager",
    "url":`${SITE_URL}/`,
    "description":"Bill tracker, subscription tracker, expense tracker and household budgeting resources from Smart Bill Manager.",
    "publisher":{"@id":`${SITE_URL}/#organization`}
  };

  const application={
    "@context":"https://schema.org",
    "@type":"SoftwareApplication",
    "@id":`${SITE_URL}/#software`,
    "name":"Smart Bill Manager",
    "operatingSystem":"Android",
    "applicationCategory":"FinanceApplication",
    "description":"A private, offline-first Android household money assistant for tracking bills, subscriptions, daily cash expenses, debts, Safe-to-Spend planning, on-device OCR receipts and warranties.",
    "url":`${SITE_URL}/`,
    "downloadUrl":"https://play.google.com/store/apps/details?id=com.smartbillmanager",
    "installUrl":"https://play.google.com/store/apps/details?id=com.smartbillmanager",
    "offers":{
      "@type":"Offer",
      "price":"0",
      "priceCurrency":"USD"
    },
    "publisher":{"@id":`${SITE_URL}/#organization`}
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(website)}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(application)}}/>
  </>;
}
