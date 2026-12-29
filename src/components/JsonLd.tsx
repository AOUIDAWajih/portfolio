import {
  SITE_URL,
  NAME,
  NICKNAME,
  ROLE,
  DESCRIPTION,
  SOCIAL_LINKS,
  SITE_PROJECTS,
  SITE_TECHNOLOGIES,
} from "@/lib/site";

interface ImageObjectNode {
  "@type": "ImageObject";
  "@id": string;
  url: string;
  contentUrl: string;
  caption: string;
  representativeOfPage?: boolean;
}

interface CredentialNode {
  "@type": "EducationalOccupationalCredential";
  name: string;
  credentialCategory: string;
  recognizedBy: {
    "@type": "Organization";
    name: string;
  };
  url: string;
}

interface PersonGraphNode {
  "@type": "Person";
  "@id": string;
  name: string;
  alternateName: readonly string[];
  disambiguatingDescription: string;
  url: string;
  image: { "@id": string };
  jobTitle: string;
  description: string;
  hasOccupation: {
    "@type": "Occupation";
    name: string;
    occupationLocation: {
      "@type": "Country";
      name: string;
    };
    skills: string;
  };
  nationality?: {
    "@type": "Country";
    name: string;
  };
  homeLocation: {
    "@type": "Place";
    name: string;
  };
  address: {
    "@type": "PostalAddress";
    addressLocality: string;
    addressRegion?: string;
    addressCountry: string;
  };
  alumniOf: readonly {
    "@type": "CollegeOrUniversity";
    name: string;
  }[];
  hasCredential?: readonly CredentialNode[];
  knowsLanguage: readonly string[];
  identifier?: readonly {
    "@type": "PropertyValue";
    propertyID: string;
    value: string;
  }[];
  knowsAbout: readonly string[];
  sameAs: readonly string[];
}

interface SoftwareSourceCodeNode {
  "@type": "SoftwareSourceCode";
  "@id": string;
  name: string;
  description: string;
  url: string;
  codeRepository?: string;
  programmingLanguage: string;
  keywords: string;
  image: string;
  author: { "@id": string };
  creator: { "@id": string };
}

interface ItemListGraphNode {
  "@type": "ItemList";
  "@id": string;
  name: string;
  numberOfItems: number;
  itemListElement: readonly {
    "@type": "ListItem";
    position: number;
    item: SoftwareSourceCodeNode;
  }[];
}

interface BreadcrumbListGraphNode {
  "@type": "BreadcrumbList";
  "@id": string;
  itemListElement: readonly {
    "@type": "ListItem";
    position: number;
    name: string;
    item: string;
  }[];
}

interface ProfilePageGraphNode {
  "@type": "ProfilePage";
  "@id": string;
  url: string;
  name: string;
  description: string;
  inLanguage: string;
  dateCreated: string;
  dateModified: string;
  mainEntity: { "@id": string };
  primaryImageOfPage: { "@id": string };
  isPartOf: { "@id": string };
  breadcrumb: { "@id": string };
  about: { "@id": string };
}

interface WebSiteGraphNode {
  "@type": "WebSite";
  "@id": string;
  url: string;
  name: string;
  description: string;
  inLanguage: string;
  publisher: { "@id": string };
  copyrightHolder: { "@id": string };
}

interface StructuredDataGraph {
  "@context": "https://schema.org";
  "@graph": [
    ImageObjectNode,
    ImageObjectNode,
    PersonGraphNode,
    ItemListGraphNode,
    BreadcrumbListGraphNode,
    ProfilePageGraphNode,
    WebSiteGraphNode,
  ];
}

const PROJECT_MEDIA_MAP: Record<string, { image?: string; languages: string }> = {
  "Industrial Vision AI": { languages: "Python, TypeScript" },
  AIFlow: { languages: "Python, TypeScript" },
  "DocMind AI": { languages: "Python, TypeScript" },
  "Vision AI Analyzer": { languages: "TypeScript, Python" },
  Kachet: { languages: "Python, TypeScript" },
  MenuView: { languages: "JavaScript" },
  Nexora: { languages: "JavaScript, HTML, CSS" },
  "Kaggle Medical Summarization": { languages: "Python" },
  "Agentic AI RAG": { languages: "Python" },
  "Emotion Detection CNN": { languages: "Python" },
  "Mistral-7B QLoRA Fine-tuning": { languages: "Python" },
};

/**
 * Builds the Schema.org @graph typed structure for Person, ProfilePage, Projects ItemList, and WebSite.
 * Email is strictly excluded per privacy guidelines.
 */
export function buildStructuredData(): StructuredDataGraph {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const pageId = `${SITE_URL}/#webpage`;
  const imageId = `${SITE_URL}/#primaryimage`;
  const editorialImageId = `${SITE_URL}/#editorialimage`;
  const projectsListId = `${SITE_URL}/#projects`;
  const breadcrumbId = `${SITE_URL}/#breadcrumb`;

  const primaryImage: ImageObjectNode = {
    "@type": "ImageObject",
    "@id": imageId,
    url: `${SITE_URL}/opengraph-image`,
    contentUrl: `${SITE_URL}/opengraph-image`,
    caption: `${NAME} - ${ROLE}`,
    representativeOfPage: true,
  };

  const editorialImage: ImageObjectNode = {
    "@type": "ImageObject",
    "@id": editorialImageId,
    url: `${SITE_URL}/opengraph-image`,
    contentUrl: `${SITE_URL}/opengraph-image`,
    caption: `${NAME} Editorial Portrait`,
  };

  const projectItems = SITE_PROJECTS.map((project, index) => {
    const media = PROJECT_MEDIA_MAP[project.title];
    return {
      "@type": "ListItem" as const,
      position: index + 1,
      item: {
        "@type": "SoftwareSourceCode" as const,
        "@id": `${SITE_URL}/#project-${index + 1}`,
        name: project.title,
        description: project.description,
        url: project.live || project.github || SITE_URL,
        ...(project.github ? { codeRepository: project.github } : {}),
        programmingLanguage: media?.languages || "Python, TypeScript",
        keywords: project.tag,
        image: media?.image || `${SITE_URL}/opengraph-image`,
        author: { "@id": personId },
        creator: { "@id": personId },
      },
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      primaryImage,
      editorialImage,
      {
        "@type": "Person",
        "@id": personId,
        name: NAME,
        alternateName: [NICKNAME, "AOUIDAWajih", "Aouida Wajih"],
        disambiguatingDescription:
          "Data scientist and AI engineer based in Paris, France. Master MIASHS (Université Lumière Lyon 2). 1st place in a Kaggle medical article summarization competition.",
        url: SITE_URL,
        image: { "@id": imageId },
        jobTitle: ROLE,
        description: DESCRIPTION,
        hasOccupation: {
          "@type": "Occupation",
          name: ROLE,
          occupationLocation: {
            "@type": "Country",
            name: "France",
          },
          skills: SITE_TECHNOLOGIES.join(", "),
        },
        homeLocation: {
          "@type": "Place",
          name: "Paris, France",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Paris",
          addressCountry: "FR",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Université Lumière Lyon 2",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Université de Caen Normandie",
          },
        ],
        knowsLanguage: ["French", "English"],
        knowsAbout: SITE_TECHNOLOGIES,
        sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
      },
      {
        "@type": "ItemList",
        "@id": projectsListId,
        name: `Featured Data Science & AI Projects by ${NAME}`,
        numberOfItems: projectItems.length,
        itemListElement: projectItems,
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: NAME,
            item: SITE_URL,
          },
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: SITE_URL,
        name: `${NAME} | ${ROLE}`,
        description: DESCRIPTION,
        inLanguage: "en-IN",
        dateCreated: "2024-01-01T00:00:00+05:30",
        dateModified: new Date().toISOString(),
        mainEntity: { "@id": personId },
        primaryImageOfPage: { "@id": imageId },
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": breadcrumbId },
        about: { "@id": projectsListId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: `${NAME} Portfolio`,
        description: DESCRIPTION,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
        copyrightHolder: { "@id": personId },
      },
    ],
  };
}

/**
 * Server Component rendering structured data script in <head> or <body>.
 * Escapes '<' as '\u003c' to prevent script injection / XSS vulnerabilities.
 */
export default function JsonLd() {
  const data = buildStructuredData();
  const jsonString = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonString }}
    />
  );
}
