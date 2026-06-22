import re
import json
import os

readme_path = r"C:\Users\Administrator\.gemini\antigravity-ide\brain\e478763a-d7a2-4fa2-9cc1-84a600d4cb2a\.system_generated\steps\300\content.md"

if not os.path.exists(readme_path):
    print(f"Error: {readme_path} not found.")
    exit(1)

with open(readme_path, "r", encoding="utf-8") as f:
    content = f.read()

# Pattern to match: - [name/repo](url) descriptions...
# e.g., - [forgemeshlabs/coinopai-mcp](https://github.com/forgemeshlabs/coinopai-mcp) ... description ...
pattern = r"-\s+\[([^\]]+)\]\((https://github\.com/[^\)]+)\)(.*?)(?=\n-\s+\[|\n##|\Z)"
matches = re.findall(pattern, content, re.DOTALL)

print(f"Total parsed items: {len(matches)}")

extracted = []
# Pick some unique and interesting ones
targets = [
    "a2asearch-mcp",
    "bazi-mcp",
    "anyquery",
    "imagen3-mcp",
    "myinstants-mcp",
    "PersonalizationMCP",
    "blender-mcp",
    "astronomy-oracle"
]

for name, url, desc in matches:
    clean_name = name.split("/")[-1].strip()
    # clean description (remove badges and clean whitespace)
    clean_desc = re.sub(r"\[\!\[.*?\]\(.*?\)\]\(.*?\)", "", desc)
    clean_desc = re.sub(r"\!\[.*?\]\(.*?\)", "", clean_desc)
    clean_desc = clean_desc.replace("\n", " ").strip()
    
    # Extract domain (usually github.com or custom)
    domain = "github.com"
    
    # Check if matches targets or contains interesting keywords
    is_target = any(t.lower() in clean_name.lower() for t in targets)
    
    if is_target:
        extracted.append({
            "name": clean_name,
            "url": url,
            "domain": domain,
            "desc_en": clean_desc
        })

out_path = r"scripts/parsed_mcp.json"
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(extracted, f, indent=2, ensure_ascii=False)

print(f"Successfully wrote {len(extracted)} extracted items to {out_path}")
