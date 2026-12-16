import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config";

export default defineConfig({
  collections: {
    pages: defineCollection({
      label: "Site pages",
      schema: defaultSchema.extend({
        path: fields.text().min(1),
        eyebrow: fields.text().min(1),
        ctaLabel: fields.text().optional(),
        ctaHref: fields.text().optional(),
      }),
    }),
  },
});
