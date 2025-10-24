#!/usr/bin/env node
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectName = process.argv[2];

// Check if project name is provided
if (!projectName) {
  console.error("❌ Please specify a project name.");
  console.error("");
  console.error("Usage:");
  console.error("  npx ck-next-template <project-name>");
  console.error("");
  console.error("Examples:");
  console.error("  npx ck-next-template my-app");
  process.exit(1);
}

// Validate project name
if (
  projectName.includes(" ") ||
  projectName.includes("/") ||
  projectName.includes("\\")
) {
  console.error("❌ Project name cannot contain spaces or path separators.");
  console.error(
    "Please use a valid project name like: my-app, awesome-project, etc."
  );
  process.exit(1);
}

// Check for reserved names
const reservedNames = [
  "node_modules",
  ".git",
  "package.json",
  "package-lock.json",
  "yarn.lock",
];
if (reservedNames.includes(projectName.toLowerCase())) {
  console.error(
    `❌ "${projectName}" is a reserved name. Please choose a different project name.`
  );
  process.exit(1);
}

const targetDir = path.join(process.cwd(), projectName);

// Check if directory already exists
if (fs.existsSync(targetDir)) {
  console.error(`❌ Directory "${projectName}" already exists.`);
  process.exit(1);
}

console.log(`🚀 Creating new project "${projectName}"...`);

try {
  // Create target directory
  fs.mkdirSync(targetDir, { recursive: true });

  // Find template directory - works in both local and npx contexts
  let templateDir;

  // First, try to find it relative to the script location
  const localTemplatePath = path.join(__dirname, "template");
  if (fs.existsSync(localTemplatePath)) {
    templateDir = localTemplatePath;
  } else {
    // For npx context, try to find the package installation
    const packagePaths = [
      path.join(process.cwd(), "node_modules", "ck-next-template", "template"),
      path.join(process.cwd(), "node_modules", ".bin", "..", "template"),
      path.join(__dirname, "..", "template"),
      path.join(__dirname, "..", "..", "template"),
    ];

    for (const packagePath of packagePaths) {
      if (fs.existsSync(packagePath)) {
        templateDir = packagePath;
        break;
      }
    }
  }

  if (!templateDir || !fs.existsSync(templateDir)) {
    console.error("❌ Template directory not found.");
    console.error("Debug info:");
    console.error("- Script location:", __dirname);
    console.error("- Current working directory:", process.cwd());
    console.error("- Searched paths:", [
      path.join(__dirname, "template"),
      path.join(process.cwd(), "node_modules", "ck-next-template", "template"),
      path.join(process.cwd(), "node_modules", ".bin", "..", "template"),
    ]);
    process.exit(1);
  }

  console.log("📁 Copying template files...");
  fs.cpSync(templateDir, targetDir, { recursive: true });

  // Update package.json with new project name
  const packageJsonPath = path.join(targetDir, "package.json");
  if (fs.existsSync(packageJsonPath)) {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
    packageJson.name = projectName;
    packageJson.version = "0.1.0";
    packageJson.private = true;
    // Remove the bin and files fields as they're not needed in the generated project
    delete packageJson.bin;
    delete packageJson.files;
    delete packageJson.main;
    fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  }

  // Install dependencies
  console.log("📦 Installing dependencies...");
  process.chdir(targetDir);
  execSync("npm install", { stdio: "inherit" });

  console.log("✅ Project created successfully!");
  console.log(`📁 Project location: ${targetDir}`);
  console.log("🚀 Next steps:");
  console.log(`   cd ${projectName}`);
  console.log("   npm run dev");
} catch (error) {
  console.error("❌ Error creating project:", error.message);
  process.exit(1);
}
