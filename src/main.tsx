import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// Global error handler to prevent blank white screen
window.onerror = (_event, _source, _lineno, _colno, err) => {
  console.error("[Global Error]", err);
  const root = document.getElementById("root");
  if (root && root.children.length === 0) {
    const errMsg = (err && err.message) || "Unknown error";
    root.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:24px;font-family:system-ui,sans-serif;background:#0a0a0a;color:#f5f5f7;"><div style="width:60px;height:60px;border-radius:16px;background:linear-gradient(135deg,#8b5cf6,#06b6d4);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:white;margin-bottom:24px;">E</div><h1 style="font-size:24px;font-weight:700;margin:0 0 8px;">Something went wrong</h1><p style="color:#a1a1aa;font-size:14px;text-align:center;max-width:400px;">We encountered an unexpected error. Please refresh the page or try again later.</p><button onclick="location.reload()" style="margin-top:20px;padding:12px 24px;border-radius:999px;border:none;background:linear-gradient(135deg,#7c3aed,#06b6d4);color:white;font-size:14px;font-weight:600;cursor:pointer;">Refresh page</button><pre style="margin-top:24px;font-size:11px;color:#52525b;max-width:80vw;overflow:auto;text-align:left;white-space:pre-wrap;">${errMsg}</pre></div>`;
  }
  return true;
};

window.addEventListener("unhandledrejection", (e) => {
  console.error("[Unhandled Promise]", e.reason);
});

try {
  const rootEl = document.getElementById("root");
  if (!rootEl) throw new Error("Root element not found");
  const root = createRoot(rootEl);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
} catch (err) {
  console.error("[Fatal render error]", err);
  const root = document.getElementById("root");
  if (root) {
    root.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:24px;font-family:system-ui,sans-serif;background:#0a0a0a;color:#f5f5f7;"><h1 style="font-size:24px;font-weight:700;">Application failed to initialize</h1><p style="color:#a1a1aa;font-size:14px;">Please check your browser console for details.</p></div>`;
  }
}
