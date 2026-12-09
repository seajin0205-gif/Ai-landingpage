import { readCaseStudy } from "@/lib/case-study";

export function GET() {
  return readCaseStudy("ko");
}
