import { createCollectionHandlers } from "@/lib/cms/crud-route";
import { serviceSchema } from "@/lib/validation/schemas";

export const { GET, POST } = createCollectionHandlers({
  table: "services",
  orderBy: "display_order",
  schema: serviceSchema,
  revalidatePaths: ["/"],
});
