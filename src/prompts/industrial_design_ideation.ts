import { z } from "zod";
import { type InferSchema, type PromptMetadata } from "xmcp";

// Define the schema for prompt parameters
export const schema = {
  concept_name: z.string().describe("The name of the design concept"),
  target_user: z.string().describe("Who is this product for?"),
  core_function: z.string().describe("What is the main task this product performs?"),
};

// Define prompt metadata
export const metadata: PromptMetadata = {
  name: "industrial-design-ideation",
  title: "Industrial Design Ideation",
  description: "A guided prompt for building industrial design concepts",
  role: "user",
};

// Prompt implementation
export default function industrialDesignIdeation({ concept_name, target_user, core_function }: InferSchema<typeof schema>) {
  return `Help me build an industrial design concept for: **${concept_name}**

      - **Target User**: ${target_user}
      - **Core Function**: ${core_function}

      Please provide:
      1.  **Form Language**: Describe the aesthetic direction (e.g., organic, geometric, minimalist).
      2.  **Materiality**: Suggest materials that fit the use case and aesthetic.
      3.  **User Interaction**: How will ${target_user} interact with the physical features?
      4.  **Manufacturing Feasibility**: Briefly touch upon how this might be produced.
      5.  **Rhino 3D Modeling Approach**: Suggest a strategy for modeling this in Rhino (e.g., SubD, NURBS surfaces, Grasshopper logic).`;
}
