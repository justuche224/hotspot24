import "dotenv/config";
import { eq } from "drizzle-orm";
import db from "@/db";
import { user } from "@/db/schema";
import { auth } from "@/lib/auth";

const seedAdmin = async () => {
  try {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD before seeding");
    }

    console.log("seeding admin");
    const data = await auth.api.signUpEmail({
      body: {
        name: "Admin",
        email,
        password,
        image: "https://example.com/image.png",
      },
    });

    // Signup can't set role, so promote the new user directly in the database
    await db
      .update(user)
      .set({ role: "admin" })
      .where(eq(user.id, data.user.id));

    console.log(`admin created: ${data.user.email}`);
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};


async function main() {
  await seedAdmin();
}

main();