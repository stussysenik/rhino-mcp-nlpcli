import { z } from "zod";
import { type ToolMetadata, type InferSchema } from "xmcp";

// Define the schema for tool parameters
export const schema = {
  brief: z.string().describe("The design brief or keywords for the industrial design concept"),
  style: z.enum(["organic", "minimalist", "industrial", "futuristic", "retro"]).optional().describe("Optional design style preference"),
};

// Define tool metadata
export const metadata: ToolMetadata = {
  name: "generate_design_concept",
  description: "Generate an industrial design concept based on a brief and optional style",
  annotations: {
    title: "Generate Design Concept",
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
  },
};

// Tool implementation
export default function generate_design_concept({ brief, style }: InferSchema<typeof schema>) {
  const concepts = [
    {
      title: "Concept A: Integrated Utility",
      description: `A ${style || 'modern'} take on ${brief}, focusing on seamless integration of form and function.`,
      materials: ["Aluminum", "Carbon Fiber", "Recycled Polycarbonate"],
      form_language: "Geometric, sharp edges with soft transitions.",
    },
    {
      title: "Concept B: Human-Centric Ergonomics",
      description: `Prioritizing user interaction for ${brief}, with a ${style || 'balanced'} aesthetic.`,
      materials: ["Bio-plastic", "Medical-grade Silicone", "Natural Wood"],
      form_language: "Curvilinear, tactile surfaces, intuitive touch-points.",
    }
  ];

  return JSON.stringify(concepts, null, 2);
}
