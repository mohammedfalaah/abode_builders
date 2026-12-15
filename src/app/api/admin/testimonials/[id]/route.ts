import { createItemHandlers } from "@/lib/cms/crud-route";

export const { PATCH, DELETE } = createItemHandlers({
  table: "testimonials",
  revalidatePaths: ["/"],
});
