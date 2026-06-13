import fs from "fs"

const path = "src/components/tools/image-convert/convert-hero.tsx"
let content = fs.readFileSync(path, "utf-8")

// 被 bash 破坏的 className 修复映射
const fixes = [
  {
    bad: '              className={}\n            >\n              {t("iconSizesTitle")}',
    good: '              className={`text-xs font-medium uppercase tracking-wider ${color.text400}`}\n            >\n              {t("iconSizesTitle")}',
  },
  {
    bad: "                  className={${color.border500_40} ${color.bg500_10}}\n                >",
    good: '                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border cursor-pointer transition-colors select-none ${\n                    checked\n                      ? `${color.border500_40} ${color.bg500_10}`,\n                      : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1]"\n                  }`}\n                >',
  },
  {
    bad: "                  className={${color.border500_40} ${color.bg500_10}}\n                  >",
    good: '                  className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center transition-colors ${\n                      checked\n                        ? `${color.border500_40} ${color.bg500_10}`,\n                        : "border-white/20"\n                    }`}\n                  >',
  },
  {
    bad: '                        className={}\n                        viewBox="0 0 24 24"',
    good: '                        className={`w-2.5 h-2.5 ${color.text400}`}\n                        viewBox="0 0 24 24"',
  },
  {
    bad: "                  className={}\n                  >\n                    {size}x{size}",
    good: '                  className={`text-xs ${checked ? "text-zinc-200" : "text-zinc-400"}`}\n                  >\n                    {size}x{size}',
  },
]

for (const { bad, good } of fixes) {
  if (content.includes(bad)) {
    content = content.replace(bad, good)
    console.log("Fixed:", bad.slice(0, 40).replace(/\n/g, "\\n"))
  } else {
    console.log("Not found:", bad.slice(0, 40).replace(/\n/g, "\\n"))
  }
}

fs.writeFileSync(path, content, "utf-8")
console.log("Done")
