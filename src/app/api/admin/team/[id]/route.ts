import { createItemHandlers } from "@/lib/cms/crud-route";

export const { PATCH, DELETE } = createItemHandlers({
  table: "team_members",
  revalidatePaths: ["/"],
});
