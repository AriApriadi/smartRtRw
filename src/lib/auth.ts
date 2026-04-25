import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin } from "better-auth/plugins";
import { db } from "../db";
import * as schema from "../db/schema";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
        schema: {
            user: schema.user,
            session: schema.session,
            account: schema.account,
            verification: schema.verification
        }
    }),
    emailAndPassword: {
        enabled: true
    },
    plugins: [
        admin()
    ],
    user: {
        additionalFields: {
            warga_id: {
                type: "string",
                required: false,
            },
            role_id: {
                type: "string",
                required: false,
            },
            rt_id: {
                type: "string",
                required: false,
            },
            is_active: {
                type: "boolean",
                required: false,
                defaultValue: true,
            },
            locked_until: {
                type: "date",
                required: false,
            }
        }
    }
});
