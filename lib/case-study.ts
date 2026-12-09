import { readFile } from "node:fs/promises";
import path from "node:path";

export async function readCaseStudy(locale: "ko" | "en") {
  const file =
    locale === "en"
      ? path.join(process.cwd(), "portfolio/en/index.html")
      : path.join(process.cwd(), "portfolio/index.html");
  const html = await readFile(file, "utf8");

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
