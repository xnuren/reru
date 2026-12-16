import { createCms } from "v0-cms";
import config from "@/v0-cms.config";

export const cms = createCms({ config });

export async function getPublishedPages() {
  const pages = await cms.getEntries("pages");
  return pages.filter((page) => page.data.status === "published");
}

export async function getPageByPath(path: string) {
  const pages = await getPublishedPages();
  return pages.find((page) => page.data.path === path) ?? null;
}
