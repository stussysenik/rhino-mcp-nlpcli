import { z } from "zod";
import { type ToolMetadata, type InferSchema } from "xmcp";

// Define the schema for tool parameters
export const schema = {
  form_description: z.string().describe("Description of the form or geometry to be modeled in Rhino"),
  modeling_style: z.enum(["SubD", "NURBS", "Mesh", "Grasshopper"]).optional().describe("Preferred modeling approach"),
};

// Define tool metadata
export const metadata: ToolMetadata = {
  name: "suggest_rhino_modeling_strategy",
  description: "Suggest a strategy for modeling a specific industrial design form in Rhino 3D",
  annotations: {
    title: "Rhino Modeling Strategy",
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
  },
};

// Tool implementation
export default function suggest_rhino_modeling_strategy({ form_description, modeling_style }: InferSchema<typeof schema>) {
  let strategy = "";

  if (modeling_style === "SubD" || form_description.toLowerCase().includes("organic") || form_description.toLowerCase().includes("smooth")) {
    strategy = "Use SubD modeling for organic, smooth forms. Start with a simple primitive and use 'SubDReflect' for symmetry. Then convert to NURBS with 'ToNURBS' for precise engineering.";
  } else if (modeling_style === "Grasshopper" || form_description.toLowerCase().includes("pattern") || form_description.toLowerCase().includes("parametric")) {
    strategy = "Leverage Grasshopper for parametric control. Use 'LunchBox' or 'Pufferfish' plugins for complex patterns. Output surfaces to Rhino for final detailing.";
  } else if (modeling_style === "NURBS" || form_description.toLowerCase().includes("mechanical") || form_description.toLowerCase().includes("precision")) {
    strategy = "Stick to NURBS modeling for high precision. Use 'NetworkSrf' or 'Sweep2' for complex surface transitions. Ensure G2 continuity for high-quality reflections.";
  } else {
    strategy = "Consider a hybrid approach: block out the main volumes with simple NURBS surfaces, then use SubD for the ergonomic transitions. Finalize with Boolean operations for technical details.";
  }

  return JSON.stringify({
    recommended_approach: strategy,
    key_commands: ["SubD", "NURBS", "Grasshopper", "ToNURBS", "NetworkSrf"],
    estimated_complexity: "Medium"
  }, null, 2);
}
