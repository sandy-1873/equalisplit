import {boolean, uuid, pgTable, varchar, timestamp} from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: uuid('id').defaultRandom(),
    name: varchar({length: 255}).notNull(),
    email: varchar({length: 255}).notNull().unique(),
    phoneNumber: varchar({length: 255}),
    password: varchar({length: 255}).notNull(),
    is_verified: boolean().default(false).notNull(),
    created_at: timestamp().defaultNow(),
    updated_at: timestamp().defaultNow(),
});
