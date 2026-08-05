import { Metadata } from "next";
import { properties } from "../../data/properties";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const property = properties.find((p) => p.id.toString() === resolvedParams.id);

  if (!property) {
    return {
      title: "Property Not Found | LUXONN",
    };
  }

  return {
    title: `${property.title} | LUXONN Luxury Real Estate`,
    description: `Experience ${property.title}, a stunning luxury property located in ${property.location} featuring ${property.beds} beds and ${property.baths} baths.`,
    openGraph: {
      title: `${property.title} | LUXONN`,
      description: `View the full gallery and details for ${property.title} in ${property.location}.`,
      images: [
        {
          url: property.image,
          width: 1200,
          height: 630,
          alt: property.title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${property.title} | LUXONN`,
      description: `View the full gallery and details for ${property.title} in ${property.location}.`,
      images: [property.image],
    },
  };
}

export default function PropertyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
