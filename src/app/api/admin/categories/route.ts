import { createCollectionHandlers } from "@/lib/cms/crud-route";
import { categorySchema } from "@/lib/validation/schemas";

export const { GET, POST } = createCollectionHandlers({
  table: "project_categories",
  orderBy: "sort_order",
  schema: categorySchema,
  revalidatePaths: ["/", "/projects"],
});
