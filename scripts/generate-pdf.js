import puppeteer from "puppeteer";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = resolve(__dirname, "..");

// Read the resume config file to get the PDF filename
const configPath = resolve(rootDir, "src/config/resumeConfig.ts");
const configContent = readFileSync(configPath, "utf8");

// Extract PDF filename from config using regex
const pdfFilenameMatch = configContent.match(/pdfFilename:\s*['"]([^'"]+)['"]/);
const pdfFilename = pdfFilenameMatch ? pdfFilenameMatch[1] : "resume.pdf";

async function createPdf(url) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle0" });
  const pdf = Buffer.from(
    await page.pdf({
      format: "A4",
      scale: 0.92, // 14px body text prints at about 9.7pt. Cut words before lowering this
      margin: { top: "10mm", bottom: "10mm", left: "12mm", right: "12mm" }
    })
  );
  await browser.close();

  const pageCount = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
  if (pageCount !== 1) {
    throw new Error(`Resume must fit on 1 page, got ${pageCount}. Shorten resumeConfig.ts.`);
  }

  const savePath = `./public/${pdfFilename}`;
  writeFileSync(savePath, pdf);
  console.log(`PDF generated successfully. Saved in: ${savePath}`);
}

// ponytail: spins its own throwaway vite dev server (instead of assuming one is already
// running on :3000) so VITE_PDF_GEN reaches vite.config.ts and turns off the Vue devtools
// overlay. Also sidesteps port 3000 being taken by an unrelated local process: the actual
// bound port is parsed from vite's own stdout.
function startVite() {
  const viteBin = resolve(rootDir, "node_modules/.bin/vite");
  const child = spawn(viteBin, ["--host"], {
    cwd: rootDir,
    env: { ...process.env, VITE_PDF_GEN: "true" }
  });

  return new Promise((resolvePort, reject) => {
    let out = "";
    const onData = (chunk) => {
      out += chunk.toString();
      const match = out.match(/Local:\s+https?:\/\/localhost:(\d+)/);
      if (match) {
        child.stdout.off("data", onData);
        resolvePort({ child, url: `http://localhost:${match[1]}` });
      }
    };
    child.stdout.on("data", onData);
    child.stderr.on("data", (chunk) => process.stderr.write(chunk));
    child.once("exit", (code) => reject(new Error(`vite exited early (code ${code})`)));
    setTimeout(() => reject(new Error("vite did not report a ready URL within 20s")), 20000);
  });
}

const { child, url } = await startVite();
try {
  await createPdf(url);
} finally {
  child.kill();
}
