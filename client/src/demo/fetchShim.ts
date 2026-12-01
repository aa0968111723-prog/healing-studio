// 攔截所有透過原生 fetch 呼叫的 API 請求，避免 Demo 模式下對後端發起真實請求
if (import.meta.env.VITE_DEMO_MODE === "1") {
const originalFetch = globalThis.fetch;

globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
const url =
typeof input === "string"
? input
: input instanceof URL
? input.toString()
: input.url;

if (url.includes("/api/")) {
  console.log("[Demo Mode] 攔截 Fetch 請求:", url);
  return new Response(
    JSON.stringify({ 
      ok: true, 
      demo: true, 
      message: "示範回放，非即時生成" 
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}

return originalFetch(input, init);


};
}

export {};
