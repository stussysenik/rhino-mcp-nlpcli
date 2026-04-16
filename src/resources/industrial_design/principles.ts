import { type ResourceMetadata } from "xmcp";

export const metadata: ResourceMetadata = {
  name: "industrial-design-principles",
  title: "Industrial Design Principles",
  description: "Core principles of industrial design (e.g., Dieter Rams' 10 principles)",
};

export default function handler() {
  return JSON.stringify({
    principles: [
      {
        title: "Good design is innovative",
        description: "The possibilities for innovation are not, by any means, exhausted."
      },
      {
        title: "Good design makes a product useful",
        description: "A product is bought to be used. It has to satisfy certain criteria, not only functional, but also psychological and aesthetic."
      },
      {
        title: "Good design is aesthetic",
        description: "The aesthetic quality of a product is integral to its usefulness because products we use every day affect our person and our well-being."
      },
      {
        title: "Good design makes a product understandable",
        description: "It clarifies the product's structure."
      },
      {
        title: "Good design is unobtrusive",
        description: "Products fulfilling a purpose are like tools. They are neither decorative objects nor works of art."
      },
      {
        title: "Good design is honest",
        description: "It does not make a product more innovative, powerful or valuable than it really is."
      },
      {
        title: "Good design is long-lasting",
        description: "It avoids being fashionable and therefore never appears antiquated."
      },
      {
        title: "Good design is thorough down to the last detail",
        description: "Nothing must be arbitrary or left to chance."
      },
      {
        title: "Good design is environmentally-friendly",
        description: "Design makes an important contribution to the preservation of the environment."
      },
      {
        title: "Good design is as little design as possible",
        description: "Less, but better – because it concentrates on the essential aspects, and the products are not burdened with non-essentials."
      }
    ]
  }, null, 2);
}
