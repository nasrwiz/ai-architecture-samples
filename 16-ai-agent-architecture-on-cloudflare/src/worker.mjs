import { loadHandbook, searchPages } from "../../shared/runtime.mjs";

const handbook = loadHandbook();

export default {
  async fetch(request) {
    const user = request.headers.get("x-demo-user");
    if (!user) return Response.json({ error: "Identity required" }, { status: 401 });
    const body = await request.json();
    if (body.tool && body.tool !== "search_handbook") {
      return Response.json({ error: "Refused tool" }, { status: 403 });
    }
    const page = searchPages(handbook.pages, body.goal ?? "")[0];
    return Response.json({
      user,
      answer: page?.text ?? "I could not confirm this.",
      source: page?.title ?? null,
    });
  },
};
