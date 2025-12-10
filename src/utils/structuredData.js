export const structuredData = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "name": "Christmas Bakery",
  "description": "Your destination for festive cakes, pastries, and holiday treats. Fresh baked goods delivered with love this Christmas season.",
  "url": "https://christmasbakery.com",
  "telephone": "+1-555-123-4567",
  "email": "info@christmasbakery.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Holiday Lane",
    "addressLocality": "Bakery City",
    "addressRegion": "BC",
    "postalCode": "12345",
    "addressCountry": "US"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "07:00",
      "closes": "20:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday", "Sunday"],
      "opens": "08:00",
      "closes": "21:00"
    }
  ],
  "priceRange": "$$",
  "servesCuisine": "Bakery & Desserts",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "287"
  }
};

export const cakeProductSchema = (cake) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "name": cake.name,
  "description": cake.description,
  "offers": {
    "@type": "Offer",
    "price": cake.price,
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "50"
  }
});

export const pastryProductSchema = (pastry) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "name": pastry.name,
  "description": pastry.description,
  "offers": {
    "@type": "Offer",
    "price": pastry.price,
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.7",
    "reviewCount": "35"
  }
});
