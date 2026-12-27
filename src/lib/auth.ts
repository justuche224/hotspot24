import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import db from "@/db";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
    }),
    emailAndPassword: {
        enabled: true, 
      },
      user: {
        additionalFields: {
          role: {
            type: "string",
            // Never accept role from signup or profile requests
            input: false,
          },
        },
      },
});