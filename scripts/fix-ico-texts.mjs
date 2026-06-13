import fs from "fs"
import path from "path"

const MESSAGES_DIR = "src/messages"

const locales = [
  "en",
  "zh-Hans",
  "zh-Hant",
  "ja",
  "de",
  "fr",
  "es",
  "it",
  "ko",
  "pt",
  "ru",
  "hi",
]

const aboutParagraphMap = {
  en: "Automatically generates commonly used icon sizes (16×16 to 256×256) based on your source image in a single ICO file. Sizes larger than the source image are skipped to avoid upscaling artifacts. Perfect for website favicons and Windows application icons — no plugin needed, no watermark, no limit.",
  "zh-Hans":
    "根据源图片大小自动在单个 ICO 文件中生成常用图标尺寸（16×16 至 256×256）。大于源图的尺寸会被跳过以避免放大失真。非常适合网站收藏夹图标和 Windows 应用程序图标 — 无需插件，没有水印，没有限制。",
  "zh-Hant":
    "根據源圖片大小自動在單個 ICO 檔案中生成常用圖示尺寸（16×16 至 256×256）。大於源圖的尺寸會被跳過以避免放大失真。非常適合網站收藏夾圖示和 Windows 應用程式圖示 — 無需外掛程式，沒有浮水印，沒有限制。",
  ja: "ソース画像のサイズに基づいて、単一の ICO ファイルに常用アイコンサイズ（16×16 ～ 256×256）を自動生成します。ソース画像より大きなサイズは、拡大による劣化を避けるためにスキップされます。ウェブサイトのファビコンや Windows アプリケーションアイコンに最適 — プラグイン不要、ウォーターマークなし、制限なし。",
  de: "Generiert automatisch häufig verwendete Symbolgrößen (16×16 bis 256×256) basierend auf Ihrem Quellbild in einer einzelnen ICO-Datei. Größere Größen als das Quellbild werden übersprungen, um Hochskalierungsartefakte zu vermeiden. Perfekt für Website-Favicons und Windows-Anwendungssymbole — kein Plugin erforderlich, kein Wasserzeichen, keine Begrenzung.",
  fr: "Génère automatiquement les tailles d'icônes couramment utilisées (16×16 à 256×256) basées sur votre image source dans un seul fichier ICO. Les tailles supérieures à l'image source sont ignorées pour éviter les artefacts de mise à l'échelle. Parfait pour les favicons de sites web et les icônes d'applications Windows — pas de plugin requis, pas de filigrane, pas de limite.",
  es: "Genera automáticamente tamaños de icono de uso común (16×16 a 256×256) basados en tu imagen de origen en un único archivo ICO. Los tamaños mayores que la imagen de origen se omiten para evitar artefactos de escalado. Perfecto para favicons de sitios web e iconos de aplicaciones de Windows — sin complementos necesarios, sin marca de agua, sin límite.",
  it: "Genera automaticamente dimensioni di icona di uso comune (16×16 a 256×256) basate sull'immagine sorgente in un singolo file ICO. Le dimensioni maggiori dell'immagine sorgente vengono saltate per evitare artefatti di upscaling. Perfetto per favicon di siti web e icone di applicazioni Windows — nessun plugin richiesto, nessun watermark, nessun limite.",
  ko: "원본 이미지 크기를 기반으로 단일 ICO 파일에 일반적으로 사용되는 아이콘 크기(16×16 ~ 256×256)를 자동 생성합니다. 원본보다 큰 크기는 업스케일링 아티팩트를 방지하기 위해 건�니다. 웹사이트 파비콘 및 Windows 애플리케이션 아이콘에 완벽 — 플러그인 불필요, 워터마크 없음, 제한 없음.",
  pt: "Gera automaticamente tamanhos de ícone de uso comum (16×16 a 256×256) com base na sua imagem de origem em um único arquivo ICO. Tamanhos maiores que a imagem de origem são ignorados para evitar artefatos de upscaling. Perfeito para favicons de sites e ícones de aplicativos Windows — sem plugin necessário, sem marca d'água, sem limite.",
  ru: "Автоматически генерирует часто используемые размеры значков (16×16 до 256×256) на основе исходного изображения в одном ICO-файле. Размеры, превышающие исходное изображение, пропускаются, чтобы избежать артефактов масштабирования. Отлично подходит для фавиконов сайтов и значков приложений Windows — плагин не требуется, без водяных знаков, без ограничений.",
  hi: "आपकी स्रोत छवि के आधार पर एक ICO फ़ाइल में सामान्य रूप से उपयोग किए जाने वाले आइकन आकार (16×16 से 256×256) स्वचालित रूप से उत्पन्न करता है। स्रोत छवि से बड़े आकारों को अपस्केलिंग आर्टिफैक्ट से बचने के लिए छोड़ दिया जाता है। वेबसाइट फेविकॉन और Windows एप्लिकेशन आइकन के लिए बेहतरीन — कोई प्लगइन आवश्यक नहीं, कोई वॉटरमार्क नहीं, कोई सीमा नहीं।",
}

const faqAnswerMap = {
  en: "The tool generates common standard sizes (16×16, 24×24, 32×32, 48×48, 64×64, 128×128, and 256×256) based on your source image. Sizes larger than the source image are automatically skipped to avoid upscaling artifacts. You can also manually select which sizes to include before converting.",
  "zh-Hans":
    "该工具根据源图片大小生成常用标准尺寸（16×16、24×24、32×32、48×48、64×64、128×128、256×256）。大于源图的尺寸会自动跳过以避免放大失真。您也可以在转换前手动选择需要包含的尺寸。",
  "zh-Hant":
    "該工具根據源圖片大小生成常用標準尺寸（16×16、24×24、32×32、48×48、64×64、128×128、256×256）。大於源圖的尺寸會自動跳過以避免放大失真。您也可以在轉換前手動選擇需要包含的尺寸。",
  ja: "このツールは、ソース画像のサイズに基づいて標準的なサイズ（16×16、24×24、32×32、48×48、64×64、128×128、256×256）を生成します。ソース画像より大きなサイズは、拡大による劣化を避けるために自動的にスキップされます。変換前に手動で含めるサイズを選択することもできます。",
  de: "Das Tool generiert häufige Standardgrößen (16×16, 24×24, 32×32, 48×48, 64×64, 128×128 und 256×256) basierend auf Ihrem Quellbild. Größere Größen als das Quellbild werden automatisch übersprungen, um Hochskalierungsartefakte zu vermeiden. Sie können auch manuell auswählen, welche Größen vor der Konvertierung enthalten sein sollen.",
  fr: "L'outil génère les tailles standard courantes (16×16, 24×24, 32×32, 48×48, 64×64, 128×128 et 256×256) en fonction de votre image source. Les tailles supérieures à l'image source sont automatiquement ignorées pour éviter les artefacts de mise à l'échelle. Vous pouvez également sélectionner manuellement les tailles à inclure avant la conversion.",
  es: "La herramienta genera tamaños estándar comunes (16×16, 24×24, 32×32, 48×48, 64×64, 128×128 y 256×256) basados en tu imagen de origen. Los tamaños mayores que la imagen de origen se omiten automáticamente para evitar artefactos de escalado. También puedes seleccionar manualmente qué tamaños incluir antes de convertir.",
  it: "Lo strumento genera dimensioni standard comuni (16×16, 24×24, 32×32, 48×48, 64×64, 128×128 e 256×256) in base all'immagine sorgente. Le dimensioni maggiori dell'immagine sorgente vengono saltate automaticamente per evitare artefatti di upscaling. Puoi anche selezionare manualmente quali dimensioni includere prima della conversione.",
  ko: "이 도구는 원본 이미지 크기를 기반으로 일반적인 표준 크기(16×16, 24×24, 32×32, 48×48, 64×64, 128×128, 256×256)를 생성합니다. 원본보다 큰 크기는 업스케일링 아티팩트를 방지하기 위해 자동으로 건�니다. 변환 전에 포함할 크기를 수동으로 선택할 수도 있습니다.",
  pt: "A ferramenta gera tamanhos padrão comuns (16×16, 24×24, 32×32, 48×48, 64×64, 128×128 e 256×256) com base na sua imagem de origem. Tamanhos maiores que a imagem de origem são ignorados automaticamente para evitar artefatos de upscaling. Você também pode selecionar manualmente quais tamanhos incluir antes de converter.",
  ru: "Инструмент генерирует общепринятые стандартные размеры (16×16, 24×24, 32×32, 48×48, 64×64, 128×128 и 256×256) на основе исходного изображения. Размеры, превышающие исходное изображение, автоматически пропускаются, чтобы избежать артефактов масштабирования. Вы также можете вручную выбрать, какие размеры включить перед конвертацией.",
  hi: "यह टूल स्रोत छवि के आधार पर सामान्य मानक आकार (16×16, 24×24, 32×32, 48×48, 64×64, 128×128 और 256×256) उत्पन्न करता है। स्रोत छवि से बड़े आकारों को अपस्केलिंग आर्टिफैक्ट से बचने के लिए स्वचालित रूप से छोड़ दिया जाता है। आप रूपांतरण से पहले कौन से आकार शामिल करने हैं, उन्हें मैन्युअल रूप से भी चुन सकते हैं।",
}

const iconSizesTitleMap = {
  en: "Icon Sizes",
  "zh-Hans": "图标尺寸",
  "zh-Hant": "圖示尺寸",
  ja: "アイコンサイズ",
  de: "Symbolgrößen",
  fr: "Tailles d'icône",
  es: "Tamaños de icono",
  it: "Dimensioni icona",
  ko: "아이콘 크기",
  pt: "Tamanhos de ícone",
  ru: "Размеры значков",
  hi: "आइकन आकार",
}

const iconSizesHintMap = {
  en: "Select which sizes to include in the ICO file. Sizes larger than your source image are automatically skipped.",
  "zh-Hans": "选择要包含在 ICO 文件中的尺寸。大于源图的尺寸会自动跳过。",
  "zh-Hant": "選擇要包含在 ICO 檔案中的尺寸。大於源圖的尺寸會自動跳過。",
  ja: "ICO ファイルに含めるサイズを選択してください。ソース画像より大きなサイズは自動的にスキップされます。",
  de: "Wählen Sie die Größen aus, die in die ICO-Datei aufgenommen werden sollen. Größere Größen als Ihr Quellbild werden automatisch übersprungen.",
  fr: "Sélectionnez les tailles à inclure dans le fichier ICO. Les tailles supérieures à votre image source sont automatiquement ignorées.",
  es: "Seleccione qué tamaños incluir en el archivo ICO. Los tamaños mayores que su imagen de origen se omiten automáticamente.",
  it: "Seleziona quali dimensioni includere nel file ICO. Le dimensioni maggiori dell'immagine sorgente vengono saltate automaticamente.",
  ko: "ICO 파일에 포함할 크기를 선택하세요. 원본 이미지보다 큰 크기는 자동으로 건�니다.",
  pt: "Selecione quais tamanhos incluir no arquivo ICO. Tamanhos maiores que sua imagem de origem são ignorados automaticamente.",
  ru: "Выберите размеры для включения в ICO-файл. Размеры, превышающие исходное изображение, автоматически пропускаются.",
  hi: "ICO फ़ाइल में शामिल करने के लिए आकार चुनें। आपकी स्रोत छवि से बड़े आकारों को स्वचालित रूप से छोड़ दिया जाता है।",
}

for (const locale of locales) {
  const filepath = path.join(MESSAGES_DIR, `${locale}.json`)
  const data = JSON.parse(fs.readFileSync(filepath, "utf-8"))

  // 1. 修改 about.tools.jpgToIco.paragraphs[2]
  const about = data.about?.tools?.jpgToIco
  if (
    about &&
    Array.isArray(about.paragraphs) &&
    about.paragraphs.length >= 3
  ) {
    about.paragraphs[2] = aboutParagraphMap[locale]
  }

  // 2. 修改 faq.tools.jpgToIco[2].answer (What icon sizes are generated?)
  const faqItems = data.faq?.tools?.jpgToIco
  if (Array.isArray(faqItems) && faqItems.length >= 3) {
    // 找到 "What icon sizes are generated?" 或对应语言的question
    const idx = faqItems.findIndex((item) =>
      item.question.toLowerCase().includes("icon sizes")
    )
    if (idx >= 0) {
      faqItems[idx].answer = faqAnswerMap[locale]
    } else {
      // fallback: 第3个条目
      faqItems[2].answer = faqAnswerMap[locale]
    }
  }

  // 3. 在 tools.jpgToIco 下插入 iconSizesTitle 和 iconSizesHint
  const toolsJpgToIco = data.tools?.jpgToIco
  if (toolsJpgToIco) {
    // 在 error 对象之前插入
    const newKeys = {}
    for (const [key, value] of Object.entries(toolsJpgToIco)) {
      if (key === "error") {
        newKeys["iconSizesTitle"] = iconSizesTitleMap[locale]
        newKeys["iconSizesHint"] = iconSizesHintMap[locale]
      }
      newKeys[key] = value
    }
    data.tools.jpgToIco = newKeys
  }

  fs.writeFileSync(filepath, JSON.stringify(data, null, 2) + "\n", "utf-8")
  console.log(`Updated ${locale}.json`)
}

console.log("\nAll files updated successfully.")
