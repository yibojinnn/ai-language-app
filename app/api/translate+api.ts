export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { text, sourceLang, targetLang } = body;

    if (!text) {
      return Response.json({ error: "Missing text" }, { status: 400 });
    }

    const form = new URLSearchParams();
    form.append("text", text);
    form.append("source_lang", sourceLang || "ZH");
    form.append("target_lang", targetLang || "EN");

    const res = await fetch("https://api-free.deepl.com/v2/translate", {
      method: "POST",
      headers: {
        Authorization: `DeepL-Auth-Key ${process.env.DEEPL_API_KEY}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });

    const data = await res.json();

    if (!res.ok) {
      return Response.json({ error: data }, { status: res.status });
    }

    return Response.json({
      translatedText: data.translations?.[0]?.text || "",
    });
  } catch (error) {
    console.error("translate api error:", error);
    return Response.json({ error: "Translation failed" }, { status: 500 });
  }
}