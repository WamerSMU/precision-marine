export type Business = {
  name: string;
  owner: string;
  /** Derives from the "Owner / technician" label in the master document's business table. */
  ownerRole: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  serviceArea: string;
  serviceModel: string;
  /** Canonical site origin. Single source for metadataBase, the sitemap, robots, and JSON-LD. No trailing slash. */
  url: string;
};

export const BUSINESS: Business = {
  name: "Precision Marine",
  owner: "Erik Kozicki",
  ownerRole: "Owner and technician",
  phoneDisplay: "(708) 691-3812",
  phoneHref: "tel:+17086913812",
  email: "service.precisionmarine@gmail.com",
  emailHref: "mailto:service.precisionmarine@gmail.com",
  serviceArea: "Chicago and the greater Chicagoland area",
  serviceModel: "Mobile and dockside service",
  url: "https://chicagoprecisionmarine.com",
};

export const OWNER_BIO =
  "Led by Erik Kozicki, Precision Marine brings hands-on experience from servicing more than 600 boats. Erik is known for practical troubleshooting, straightforward communication, and focused service that helps boat owners address problems without unnecessary confusion.";
