// Vite Dev Plugin — Frontend-Safe Knowledge Extractor API (Mock & Dev Mode)
// Provides clean simulated and proxy endpoints for frontend development without requiring Python or backend pipelines.
import http from "http";
import { SEED_CHUNKS } from "../../src/data/seedDataset.js";

export function extractorApiPlugin() {
  let sseClients = [];
  let logHistory = [];
  let mockRecords = [...SEED_CHUNKS];
  let simulationTimer = null;

  const broadcastSSE = (data) => {
    const msg = `data: ${JSON.stringify(data)}\n\n`;
    sseClients.forEach((client) => {
      try {
        client.write(msg);
      } catch (e) {}
    });
  };

  return {
    name: "vite-extractor-api-plugin",
    configureServer(server) {
      // 1. Ollama models list (proxies to local Ollama if running, otherwise returns defaults)
      server.middlewares.use("/api/ollama/models", (req, res) => {
        const options = { hostname: "127.0.0.1", port: 11434, path: "/api/tags", method: "GET", timeout: 1500 };
        const oReq = http.request(options, (oRes) => {
          let body = "";
          oRes.on("data", (c) => (body += c));
          oRes.on("end", () => {
            try {
              const data = JSON.parse(body);
              const models = (data.models || []).map((m) => m.name);
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ models: models.length ? models : ["qwen2.5:3b", "deepseek-r1:1.5b"] }));
            } catch (e) {
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ models: ["qwen2.5:3b", "deepseek-r1:1.5b"] }));
            }
          });
        });
        oReq.on("error", () => {
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ models: ["qwen2.5:3b", "deepseek-r1:1.5b"] }));
        });
        oReq.on("timeout", () => {
          oReq.destroy();
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ models: ["qwen2.5:3b", "deepseek-r1:1.5b"] }));
        });
        oReq.end();
      });

      // 2. Catalog of subjects
      server.middlewares.use("/api/extractor/subjects", (req, res) => {
        const subjects = [
          {
            id: "computer_science",
            name: "Computer Science (Class 12)",
            pdfPath: "textbooks/Class_12_Computer_Science.pdf",
            totalPages: 360,
          },
          {
            id: "chemistry_vol1",
            name: "Chemistry (Class 12) - Volume 1",
            pdfPath: "textbooks/Class_12_Chemistry_Volume_1.pdf",
            totalPages: 296,
          },
          {
            id: "chemistry_vol2",
            name: "Chemistry (Class 12) - Volume 2",
            pdfPath: "textbooks/Class_12_Chemistry_Volume_2.pdf",
            totalPages: 328,
          },
          {
            id: "physics_vol1",
            name: "Physics (Class 12) - Volume 1",
            pdfPath: "textbooks/Class_12_Physics_Volume_1.pdf",
            totalPages: 352,
          },
          {
            id: "physics_vol2",
            name: "Physics (Class 12) - Volume 2",
            pdfPath: "textbooks/Class_12_Physics_Volume_2.pdf",
            totalPages: 296,
          },
        ];
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ subjects }));
      });

      // 3. Auto Page Detector API (Simulated for pure frontend)
      server.middlewares.use("/api/extractor/autodetect", (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          return res.end();
        }

        let body = "";
        req.on("data", (chunk) => (body += chunk));
        req.on("end", () => {
          try {
            const { pdfPath } = JSON.parse(body || "{}");
            const result = {
              success: true,
              subject: pdfPath || "Computer Science",
              detectedChapters: [
                {
                  chapter: 1,
                  title: "Function",
                  startPage: 1,
                  endPage: 16,
                  confidence: 0.95,
                },
                {
                  chapter: 2,
                  title: "Data Abstraction",
                  startPage: 17,
                  endPage: 32,
                  confidence: 0.92,
                },
                {
                  chapter: 3,
                  title: "Scoping",
                  startPage: 33,
                  endPage: 52,
                  confidence: 0.94,
                },
                {
                  chapter: 5,
                  title: "Python Variables, Operators & Functions",
                  startPage: 53,
                  endPage: 70,
                  confidence: 0.98,
                },
              ],
            };
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(result));
          } catch (err) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: err.message }));
          }
        });
      });

      // 4. SSE Log Streaming
      server.middlewares.use("/api/extractor/stream", (req, res) => {
        res.writeHead(200, {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        });

        sseClients.push(res);
        logHistory.forEach((log) => {
          res.write(`data: ${JSON.stringify({ type: "log", log })}\n\n`);
        });

        req.on("close", () => {
          sseClients = sseClients.filter((c) => c !== res);
        });
      });

      // 5. Start Extraction API (Frontend simulation)
      server.middlewares.use("/api/extractor/start", (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          return res.end();
        }

        let body = "";
        req.on("data", (chunk) => (body += chunk));
        req.on("end", () => {
          try {
            const { pdf, startPage = 53, endPage = 70, model = "qwen2.5:3b" } = JSON.parse(body || "{}");

            if (simulationTimer) {
              clearInterval(simulationTimer);
              simulationTimer = null;
            }

            logHistory = [];
            broadcastSSE({ type: "start", status: "RUNNING", model, startPage, endPage });

            const logs = [
              `[Frontend Sim] Initializing textbook extraction session...`,
              `[Frontend Sim] Reading pages ${startPage} to ${endPage} from catalog...`,
              `[Frontend Sim] Analyzing page boundaries and layout hierarchies...`,
              `[1/4] Parsing Lesson definitions and semantic headers...`,
              `[2/4] Generating Big-O complexity and algorithm definitions...`,
              `[3/4] Extracting practice items and textbook review questions...`,
              `[4/4] Verification check: verifying extractive ground-truth alignment...`,
              `[Frontend Sim] Successfully processed chunks into state store.`,
            ];

            let step = 0;
            simulationTimer = setInterval(() => {
              if (step < logs.length) {
                const log = logs[step];
                logHistory.push(log);
                const progress = Math.round(((step + 1) / logs.length) * 100);
                broadcastSSE({ type: "log", log, progress });
                step++;
              } else {
                clearInterval(simulationTimer);
                simulationTimer = null;

                mockRecords = [
                  {
                    id: `chunk-cs12-u1-sim1`,
                    page_start: startPage,
                    page_end: startPage + 2,
                    section: "5.1 Python Variables and Assignments",
                    content_type: "definition",
                    text: "In Python, variables are named locations used to store data in the memory. Every variable must have a unique identifier name.",
                    summary: "Definition and memory semantics of variables in Python.",
                    keywords: ["variables", "assignment", "identifiers", "memory"],
                    difficulty: "basic",
                    verified: true,
                  },
                  {
                    id: `chunk-cs12-u1-sim2`,
                    page_start: startPage + 3,
                    page_end: startPage + 5,
                    section: "5.2 Built-in and User-Defined Functions",
                    content_type: "explanation",
                    text: "Functions in Python are defined using the 'def' keyword followed by function name and parentheses. Parameters are variables used in function definition.",
                    summary: "Syntax and structure of function declarations in Python.",
                    keywords: ["functions", "def", "parameters", "arguments"],
                    difficulty: "intermediate",
                    verified: true,
                  },
                ];

                broadcastSSE({
                  type: "complete",
                  code: 0,
                  outputFile: "simulated_output.jsonl",
                  recordsCount: mockRecords.length,
                  records: mockRecords,
                });
              }
            }, 600);

            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ success: true, message: "Extraction simulation started" }));
          } catch (e) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: e.message }));
          }
        });
      });

      // 6. Undo
      server.middlewares.use("/api/extractor/undo", (req, res) => {
        if (simulationTimer) {
          clearInterval(simulationTimer);
          simulationTimer = null;
        }
        logHistory = [];
        mockRecords = [];
        broadcastSSE({ type: "undo", message: "Extraction reset" });
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ success: true, message: "Extraction reset" }));
      });

      // 7. Latest extracted records
      server.middlewares.use("/api/extractor/latest", (req, res) => {
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({
            success: true,
            recordsCount: mockRecords.length,
            records: mockRecords,
          })
        );
      });
    },
  };
}
