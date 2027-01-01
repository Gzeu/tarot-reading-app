import { relations } from "drizzle-orm";
import * as schema from "./schema";

export const userRelations = relations(schema.users, ({ one, many }) => ({
}));
