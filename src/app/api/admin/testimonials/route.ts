import { createCollectionHandlers } from "@/lib/cms/crud-route";
import { testimonialSchema } from "@/lib/validation/schemas";

export const { GET, POST } = createCollectionHandlers({
  table: "testimonials",
  orderBy: "display_order",
  schema: testimonialSchema,
  revalidatePaths: ["/"],
});
