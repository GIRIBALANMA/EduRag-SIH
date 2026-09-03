// Vite Dev Plugin — Frontend-Safe PDF Renderer (Dev & Preview Mode)
// Renders vector preview placeholders for PDF pages without requiring Python PyMuPDF.

export function pdfRendererPlugin() {
  return {
    name: "vite-pdf-renderer-plugin",
    configureServer(server) {
      server.middlewares.use("/api/pdf/raw", (req, res) => {
        res.statusCode = 404;
        res.end("PDF raw preview not configured in standalone frontend mode");
      });

      // Render individual PDF page as SVG/PNG preview placeholder
      server.middlewares.use("/api/pdf/render", (req, res) => {
        try {
          const u = new URL(req.url, "http://localhost");
          const pageNum = parseInt(u.searchParams.get("page") || "1", 10);

          const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
            <rect width="100%" height="100%" fill="#FBF9F3" />
            <rect x="24" y="24" width="552" height="752" rx="8" fill="#FFFFFF" stroke="#E4E1D6" stroke-width="2"/>
            <rect x="48" y="48" width="200" height="24" rx="4" fill="#080C43" />
            <text x="56" y="65" font-family="sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF">Tamil Nadu State Board</text>
            <text x="48" y="110" font-family="serif" font-size="22" font-weight="bold" fill="#080C43">Class 12 Computer Science</text>
            <text x="48" y="140" font-family="sans-serif" font-size="14" fill="#835400">Page ${pageNum} • Grounded Textbook Source</text>
            <line x1="48" y1="160" x2="552" y2="160" stroke="#E4E1D6" stroke-width="1.5" />
            
            <rect x="48" y="190" width="480" height="12" rx="3" fill="#EAE8E2"/>
            <rect x="48" y="215" width="460" height="12" rx="3" fill="#EAE8E2"/>
            <rect x="48" y="240" width="500" height="12" rx="3" fill="#EAE8E2"/>
            <rect x="48" y="265" width="420" height="12" rx="3" fill="#EAE8E2"/>
            
            <rect x="48" y="310" width="220" height="16" rx="3" fill="#080C43" opacity="0.8"/>
            <rect x="48" y="340" width="490" height="12" rx="3" fill="#EAE8E2"/>
            <rect x="48" y="365" width="470" height="12" rx="3" fill="#EAE8E2"/>
            <rect x="48" y="390" width="380" height="12" rx="3" fill="#EAE8E2"/>
            
            <rect x="48" y="430" width="504" height="90" rx="6" fill="#F5F3ED" stroke="#E4E1D6"/>
            <text x="64" y="460" font-family="monospace" font-size="13" fill="#080C43">def calculate_complexity(n):</text>
            <text x="80" y="485" font-family="monospace" font-size="13" fill="#080C43">return n * math.log2(n)  # O(n log n)</text>

            <rect x="48" y="550" width="500" height="12" rx="3" fill="#EAE8E2"/>
            <rect x="48" y="575" width="440" height="12" rx="3" fill="#EAE8E2"/>
            <rect x="48" y="600" width="490" height="12" rx="3" fill="#EAE8E2"/>
            
            <text x="280" y="740" font-family="sans-serif" font-size="13" fill="#9497A6" text-anchor="middle">- ${pageNum} -</text>
          </svg>`;

          res.setHeader("Content-Type", "image/svg+xml");
          res.setHeader("Cache-Control", "public, max-age=3600");
          res.end(svg);
        } catch (err) {
          res.statusCode = 500;
          res.end(err.message);
        }
      });
    }
  };
}
