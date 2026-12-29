import { copyFile, mkdir, readdir } from "node:fs/promises";

await copyFile("dist/index.html", "dist/404.html");

// Serve real HTML entry points on static hosts, including direct visits and refreshes.
await mkdir("dist/pages", { recursive: true });
for (const page of await readdir("legacy-site/pages")) {
  if (page.endsWith(".html")) {
    await copyFile("dist/index.html", `dist/pages/${page}`);
  }
}
await copyFile("dist/index.html", "dist/pages/catalogue.html");
