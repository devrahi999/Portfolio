import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://rahirahman.site";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const APPLICATION_CATEGORY: Record<string, string> = {
  teamops: "BusinessApplication",
  wearix: "BusinessApplication",
  nearwaves: "SocialNetworkingApplication",
  sharely: "UtilitiesApplication",
};

const PERSON_SCHEMA = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: profile.name,
  alternateName: "Md Rahi Rahman",
  jobTitle: profile.role,
  description: profile.bio,
  url: SITE_URL,
  image: `${SITE_URL}/rahi.webp`,
  email: profile.email,
  telephone: "+8801336166870",
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location.city,
    addressRegion: profile.location.region,
    addressCountry: profile.location.countryName,
  },
  sameAs: [profile.contact.channels.facebook.href],
  knowsAbout: [
    "Kotlin",
    "Flutter",
    "Android Development",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Firebase",
    "Mobile App Architecture",
    "Full-Stack Web Development",
    "Free Fire Esports",
  ],
};

const WEBSITE_SCHEMA = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: profile.name,
  url: SITE_URL,
  description: profile.bio,
  inLanguage: "en",
  author: { "@id": PERSON_ID },
  publisher: { "@id": PERSON_ID },
};

function softwareApplicationSchema(project: Project) {
  const caseStudyUrl = `${SITE_URL}/work/${project.slug}`;
  return {
    "@type": "SoftwareApplication",
    "@id": `${caseStudyUrl}#software`,
    name: project.title,
    description: project.summary,
    applicationCategory:
      APPLICATION_CATEGORY[project.slug] ?? "BusinessApplication",
    operatingSystem: project.platform,
    url: project.links.live ?? caseStudyUrl,
    ...(project.links.live ? { sameAs: [project.links.live] } : {}),
    creator: { "@id": PERSON_ID },
    keywords: project.stack.join(", "),
    featureList: project.features.map((feature) => feature.title),
    image: `${SITE_URL}/opengraph-image`,
  };
}

export function getHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      PERSON_SCHEMA,
      WEBSITE_SCHEMA,
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#products`,
        name: "Flagship Products",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: softwareApplicationSchema(project),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: profile.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function getProjectJsonLd(project: Project) {
  const caseStudyUrl = `${SITE_URL}/work/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      softwareApplicationSchema(project),
      {
        "@type": "BreadcrumbList",
        "@id": `${caseStudyUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Selected Work",
            item: `${SITE_URL}/#work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: caseStudyUrl,
          },
        ],
      },
    ],
  };
}
