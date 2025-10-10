DROP INDEX "category_slug_unique";--> statement-breakpoint
CREATE UNIQUE INDEX "category_slug_branch_unique" ON "categories" USING btree ("slug","branch_id");