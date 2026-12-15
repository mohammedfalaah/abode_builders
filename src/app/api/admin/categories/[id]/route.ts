import { createItemHandlers } from "@/lib/cms/crud-route";

export const { PATCH, DELETE } = createItemHandlers({
  table: "project_categories",
  revalidatePaths: ["/", "/projects"],
});
