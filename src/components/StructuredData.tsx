const baseUrl = "https://www.inatechfm.com";

const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${baseUrl}/#organization`,
      name: "Ina TechFM",
      alternateName: "Ina TechFM Global",
      url: baseUrl,
      logo: `${baseUrl}/Ina%20Logo-1.jpg.png`,
      image: `${baseUrl}/opengraph-image.png`,
      description:
        "Integrated facility management and engineering services company in India delivering technical FM, hard FM, energy management, and 24x7 operations across 55+ cities.",
      foundingDate: "2018",
      telephone: "+91-9326906715",
      email: "connect@inatechfmglobal.com",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "1st Floor, C-Wing, MBC Tech Park, Sainath Nagar, Kasarvadavli, Ghodbunder Road",
        addressLocality: "Thane West",
        addressRegion: "Maharashtra",
        postalCode: "400615",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9326906715",
        contactType: "customer service",
        email: "connect@inatechfmglobal.com",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "City", name: "Mumbai" },
        { "@type": "City", name: "Thane" },
        { "@type": "City", name: "Navi Mumbai" },
        { "@type": "City", name: "Pune" },
        { "@type": "City", name: "Delhi" },
        { "@type": "City", name: "Gurugram" },
        { "@type": "City", name: "Noida" },
        { "@type": "City", name: "Bengaluru" },
        { "@type": "City", name: "Hyderabad" },
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Ahmedabad" },
        { "@type": "City", name: "Kolkata" },
        { "@type": "City", name: "Goa" },
      ],
      founders: [
        {
          "@type": "Person",
          "@id": `${baseUrl}/about#ranjit-patil`,
          name: "Ranjit Patil",
          jobTitle: "CEO & Co-Founder",
          url: `${baseUrl}/about#ranjit-patil`,
          mainEntityOfPage: `${baseUrl}/about`,
          description:
            "With 20+ years in client solutions and facility management, Ranjit Patil is known for his client-first approach and expertise in strategic growth and technology-driven FM.",
          image: `${baseUrl}/director%20photos/Ranjit%20patil%20sir.jpeg`,
          sameAs: "https://www.linkedin.com/in/ranjit-patil-63a820169/",
          worksFor: { "@id": `${baseUrl}/#organization` },
        },
        {
          "@type": "Person",
          "@id": `${baseUrl}/about#lipson-paul`,
          name: "Lipson Paul",
          jobTitle: "Executive Director & Co-Founder",
          url: `${baseUrl}/about#lipson-paul`,
          mainEntityOfPage: `${baseUrl}/about`,
          description:
            "A finance and business strategy specialist with 16+ years of global FM experience, Lipson Paul has led business transformation and drives operational excellence.",
          image: `${baseUrl}/director%20photos/lipson%20sir-whimsi.jpeg`,
          sameAs: "https://www.linkedin.com/in/lipsonpaul/",
          worksFor: { "@id": `${baseUrl}/#organization` },
        },
        {
          "@type": "Person",
          "@id": `${baseUrl}/about#jose-tp`,
          name: "Jose TP",
          jobTitle: "Managing Director & Co-Founder",
          url: `${baseUrl}/about#jose-tp`,
          mainEntityOfPage: `${baseUrl}/about`,
          description:
            "An engineering professional with 25+ years in Integrated Technical Facility Management, Jose TP is a first-generation entrepreneur who built a strong foundation for sustainable growth.",
          image: `${baseUrl}/director%20photos/jose%20sir-whimsi.jpeg`,
          sameAs: "https://www.linkedin.com/in/josetp/",
          worksFor: { "@id": `${baseUrl}/#organization` },
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Facility Management Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Integrated Facility Management Services in India",
              url: baseUrl,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Hard Facility Management Services",
              url: `${baseUrl}/services/hard-fm`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Technical Facility Management Services",
              url: `${baseUrl}/services/technical-services`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Facility Transition Management",
              url: `${baseUrl}/services/transition-services`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Energy Management Services",
              url: `${baseUrl}/services/sustainability-services`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Facility Management Audits",
              url: `${baseUrl}/services/audit-and-offerings`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Allied Facility Management Services",
              url: `${baseUrl}/services/allied-services`,
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: "Ina TechFM",
      publisher: { "@id": `${baseUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

