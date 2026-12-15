import { createCollectionHandlers } from "@/lib/cms/crud-route";
import { teamMemberSchema } from "@/lib/validation/schemas";

export const { GET, POST } = createCollectionHandlers({
  table: "team_members",
  orderBy: "display_order",
  schema: teamMemberSchema,
  revalidatePaths: ["/"],
});
