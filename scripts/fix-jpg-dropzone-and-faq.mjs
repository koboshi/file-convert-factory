import fs from "fs"
import path from "path"

const MESSAGES_DIR = "src/messages"

// Part A: 文案修正映射（12个语言文件）
const toolTextMap = {
  en: {
    dropzoneTitle: "Drop JPG files or folder here",
    dropzoneHint: "Click to browse — supports .jpg, .jpeg",
    filesAdded: "{count} JPG files added",
    fileAdded: "1 JPG file added",
    noHeicFound:
      "No JPG files found. Please select files with .jpg or .jpeg extension.",
    howToTitle: "Drop your JPG files",
    howToDesc:
      "Drag photos from your computer, or click to browse. We accept JPG and JPEG files.",
  },
  "zh-Hans": {
    dropzoneTitle: "拖放 JPG 文件或文件夹到此处",
    dropzoneHint: "点击浏览 — 支持 .jpg, .jpeg",
    filesAdded: "已添加 {count} 个 JPG 文件",
    fileAdded: "已添加 1 个 JPG 文件",
    noHeicFound: "未找到 JPG 文件，请选择 .jpg 或 .jpeg 格式的图片。",
    howToTitle: "拖入 JPG 文件",
    howToDesc: "从电脑拖入照片，或点击浏览。支持 JPG 和 JPEG 文件。",
  },
  "zh-Hant": {
    dropzoneTitle: "拖放 JPG 檔案或資料夾到此處",
    dropzoneHint: "點擊瀏覽 — 支援 .jpg, .jpeg",
    filesAdded: "已添加 {count} 個 JPG 檔案",
    fileAdded: "已添加 1 個 JPG 檔案",
    noHeicFound: "未找到 JPG 檔案，請選擇 .jpg 或 .jpeg 格式的圖片。",
    howToTitle: "拖入 JPG 檔案",
    howToDesc: "從電腦拖入照片，或點擊瀏覽。支援 JPG 和 JPEG 檔案。",
  },
  ja: {
    dropzoneTitle: "JPG ファイルまたはフォルダをここにドロップ",
    dropzoneHint: "クリックして参照 — .jpg, .jpeg に対応",
    filesAdded: "{count} 個の JPG ファイルを追加しました",
    fileAdded: "1 個の JPG ファイルを追加しました",
    noHeicFound:
      "JPG ファイルが見つかりません。.jpg、.jpeg 形式のファイルを選択してください。",
    howToTitle: "JPG ファイルをドロップ",
    howToDesc:
      "コンピュータから写真をドラッグするか、クリックして参照してください。JPG と JPEG ファイルを受け付けます。",
  },
  de: {
    dropzoneTitle: "JPG-Dateien oder Ordner hier ablegen",
    dropzoneHint: "Klicken zum Durchsuchen — unterstützt .jpg, .jpeg",
    filesAdded: "{count} JPG-Dateien hinzugefügt",
    fileAdded: "1 JPG-Datei hinzugefügt",
    noHeicFound:
      "Keine JPG-Dateien gefunden. Bitte wählen Sie Dateien mit der Erweiterung .jpg oder .jpeg.",
    howToTitle: "JPG-Dateien ablegen",
    howToDesc:
      "Ziehen Sie Fotos von Ihrem Computer oder klicken Sie zum Durchsuchen. Wir akzeptieren JPG- und JPEG-Dateien.",
  },
  fr: {
    dropzoneTitle: "Déposez des fichiers JPG ou un dossier ici",
    dropzoneHint: "Cliquez pour parcourir — prend en charge .jpg, .jpeg",
    filesAdded: "{count} fichiers JPG ajoutés",
    fileAdded: "1 fichier JPG ajouté",
    noHeicFound:
      "Aucun fichier JPG trouvé. Veuillez sélectionner des fichiers avec l'extension .jpg ou .jpeg.",
    howToTitle: "Déposez vos fichiers JPG",
    howToDesc:
      "Faites glisser des photos depuis votre ordinateur ou cliquez pour parcourir. Nous acceptons les fichiers JPG et JPEG.",
  },
  es: {
    dropzoneTitle: "Suelte archivos JPG o carpeta aquí",
    dropzoneHint: "Haga clic para explorar — admite .jpg, .jpeg",
    filesAdded: "{count} archivos JPG añadidos",
    fileAdded: "1 archivo JPG añadido",
    noHeicFound:
      "No se encontraron archivos JPG. Seleccione archivos con extensión .jpg o .jpeg.",
    howToTitle: "Suelte sus archivos JPG",
    howToDesc:
      "Arrastre fotos desde su computadora o haga clic para explorar. Aceptamos archivos JPG y JPEG.",
  },
  it: {
    dropzoneTitle: "Rilascia file JPG o cartella qui",
    dropzoneHint: "Clicca per sfogliare — supporta .jpg, .jpeg",
    filesAdded: "{count} file JPG aggiunti",
    fileAdded: "1 file JPG aggiunto",
    noHeicFound:
      "Nessun file JPG trovato. Seleziona file con estensione .jpg o .jpeg.",
    howToTitle: "Rilascia i tuoi file JPG",
    howToDesc:
      "Trascina foto dal tuo computer o clicca per sfogliare. Accettiamo file JPG e JPEG.",
  },
  ko: {
    dropzoneTitle: "JPG 파일 또는 평더를 여기에 드롭하세요",
    dropzoneHint: "클릭하여 찾아보기 — .jpg, .jpeg 지원",
    filesAdded: "{count}개의 JPG 파일이 추가되었습니다",
    fileAdded: "1개의 JPG 파일이 추가되었습니다",
    noHeicFound:
      "JPG 파일을 찾을 수 없습니다. .jpg, .jpeg 형식의 파일을 선택하세요.",
    howToTitle: "JPG 파일을 드롭하세요",
    howToDesc:
      "컴퓨터에서 사진을 드래그하거나 클릭하여 찾아보세요. JPG와 JPEG 파일을 지원합니다.",
  },
  pt: {
    dropzoneTitle: "Solte arquivos JPG ou pasta aqui",
    dropzoneHint: "Clique para procurar — suporta .jpg, .jpeg",
    filesAdded: "{count} arquivos JPG adicionados",
    fileAdded: "1 arquivo JPG adicionado",
    noHeicFound:
      "Nenhum arquivo JPG encontrado. Selecione arquivos com extensão .jpg ou .jpeg.",
    howToTitle: "Solte seus arquivos JPG",
    howToDesc:
      "Arraste fotos do seu computador ou clique para procurar. Aceitamos arquivos JPG e JPEG.",
  },
  ru: {
    dropzoneTitle: "Перетащите файлы JPG или папку сюда",
    dropzoneHint: "Нажмите для просмотра — поддерживает .jpg, .jpeg",
    filesAdded: "Добавлено {count} файлов JPG",
    fileAdded: "Добавлен 1 файл JPG",
    noHeicFound:
      "Файлы JPG не найдены. Выберите файлы с расширением .jpg или .jpeg.",
    howToTitle: "Перетащите файлы JPG",
    howToDesc:
      "Перетащите фотографии с компьютера или нажмите для просмотра. Мы принимаем файлы JPG и JPEG.",
  },
  hi: {
    dropzoneTitle: "यहां JPG फाइलें या फोल्डर ड्रॉप करें",
    dropzoneHint: "ब्राउज़ करने के लिए क्लिक करें — .jpg, .jpeg समर्थित",
    filesAdded: "{count} JPG फाइलें जोड़ी गईं",
    fileAdded: "1 JPG फाइल जोड़ी गई",
    noHeicFound:
      "कोई JPG फाइल नहीं मिली। कृपया .jpg या .jpeg एक्सटेंशन वाली फाइलें चुनें।",
    howToTitle: "अपनी JPG फाइलें ड्रॉप करें",
    howToDesc:
      "अपने कंप्यूटर से फोटो खींचें या ब्राउज़ करने के लिए क्लिक करें। हम JPG और JPEG फाइलें स्वीकार करते हैं।",
  },
}

// Part B: FAQ翻译映射（11个非英文语言）
// 每种语言需要翻译3个工具 × 6个FAQ条目
const faqMap = {
  "zh-Hans": {
    jpgToPng: [
      {
        question: "为什么要将 JPG 转换为 PNG？",
        answer:
          "PNG 是一种支持透明通道的无损格式。与 JPG 不同，它在压缩过程中不会丢弃图像数据。这使得它非常适合具有锐利边缘的图形、文本、徽标，以及任何需要透明背景的图片。",
      },
      {
        question: "PNG 是什么格式？",
        answer:
          "PNG 是一种支持透明通道的无损图像格式。与 JPG 不同，它在压缩过程中不会丢弃图像数据，这使其非常适合具有锐利边缘的图形、文本、徽标，以及任何需要透明背景的图片。",
      },
      {
        question: "图像质量会被保留吗？",
        answer:
          "是的。PNG 使用无损压缩，意味着不会丢弃任何图像数据。分辨率、色彩精度和任何透明度都被精确保留。代价是文件大小比 JPG 或 WebP 更大。",
      },
      {
        question: "有文件大小限制吗？",
        answer:
          "没有硬性限制。由于处理完全在您的浏览器本地运行，实际限制取决于设备的内存大小。大多数照片都能瞬间完成转换。",
      },
      {
        question: "需要注册或付费吗？",
        answer:
          '不需要。没有账号、没有水印、没有订阅，也没有"付费解锁高清"的套路。所有功能完全免费，且没有任何限制。',
      },
      {
        question: "我的照片数据安全吗？",
        answer:
          "安全。所有转换完全在您的浏览器中使用 Canvas API 完成。照片不会离开您的设备——不上传、不经过服务器、不留任何记录。",
      },
    ],
    jpgToWebp: [
      {
        question: "为什么要将 JPG 转换为 WebP？",
        answer:
          "WebP 是 Google 开发的现代图像格式。它比 JPG 和 PNG 的压缩效果更好——在相同视觉质量下文件更小——同时支持有损和无损压缩以及透明通道。目前大多数现代浏览器和平台都已支持。",
      },
      {
        question: "WebP 是什么格式？",
        answer:
          "WebP 是 Google 开发的现代图像格式。它比 JPG 和 PNG 的压缩效果更好——在相同视觉质量下文件更小——同时支持有损和无损压缩以及透明通道。目前大多数现代浏览器和平台都已支持。",
      },
      {
        question: "图像质量会被保留吗？",
        answer:
          "分辨率和色彩精度完整保留。WebP 的有损压缩效率高于 JPG，在相同画质下文件更小。在默认 90% 设置下，与原始图片的差异肉眼无法察觉。你可以通过质量滑块在文件大小和画质之间找到最适合自己的平衡点。",
      },
      {
        question: "有文件大小限制吗？",
        answer:
          "没有硬性限制。由于处理完全在您的浏览器本地运行，实际限制取决于设备的内存大小。大多数照片都能瞬间完成转换。",
      },
      {
        question: "需要注册或付费吗？",
        answer:
          '不需要。没有账号、没有水印、没有订阅，也没有"付费解锁高清"的套路。所有功能完全免费，且没有任何限制。',
      },
      {
        question: "我的照片数据安全吗？",
        answer:
          "安全。所有转换完全在您的浏览器中使用 Canvas API 完成。照片不会离开您的设备——不上传、不经过服务器、不留任何记录。",
      },
    ],
    jpgToIco: [
      {
        question: "为什么要将 JPG 转换为 ICO？",
        answer:
          "ICO 是标准的 Windows 图标格式。它用于应用程序图标、文件夹图标和网站收藏夹图标。将 JPG 图像转换为 ICO 可以创建适用于所有 Windows 版本和浏览器的多尺寸图标文件。",
      },
      {
        question: "ICO 是什么格式？",
        answer:
          "ICO 是标准的 Windows 图标格式。它是一个容器，在一个文件中包含多个图像尺寸。Windows 将其用于应用程序和文件夹图标，而网站则将其用作浏览器标签页中显示的收藏夹图标。",
      },
      {
        question: "会生成哪些图标尺寸？",
        answer:
          "该工具生成 5 种标准尺寸：16×16、32×32、48×48、128×128 和 256×256 像素。如果源图像小于其中某个尺寸，则会跳过该尺寸以避免放大失真。",
      },
      {
        question: "有文件大小限制吗？",
        answer:
          "没有硬性限制。由于处理完全在您的浏览器本地运行，实际限制取决于设备的内存大小。大多数照片都能瞬间完成转换。",
      },
      {
        question: "需要注册或付费吗？",
        answer:
          '不需要。没有账号、没有水印、没有订阅，也没有"付费解锁高清"的套路。所有功能完全免费，且没有任何限制。',
      },
      {
        question: "我的照片数据安全吗？",
        answer:
          "安全。所有转换完全在您的浏览器中使用 Canvas API 完成。照片不会离开您的设备——不上传、不经过服务器、不留任何记录。",
      },
    ],
  },
  "zh-Hant": {
    jpgToPng: [
      {
        question: "為什麼要將 JPG 轉換為 PNG？",
        answer:
          "PNG 是一種支援透明通道的無損格式。與 JPG 不同，它在壓縮過程中不會丟棄圖像資料。這使得它非常適合具有銳利邊緣的圖形、文字、標誌，以及任何需要透明背景的圖片。",
      },
      {
        question: "PNG 是什麼格式？",
        answer:
          "PNG 是一種支援透明通道的無損圖像格式。與 JPG 不同，它在壓縮過程中不會丟棄圖像資料，這使其非常適合具有銳利邊緣的圖形、文字、標誌，以及任何需要透明背景的圖片。",
      },
      {
        question: "圖像品質會被保留嗎？",
        answer:
          "是的。PNG 使用無損壓縮，意味著不會丟棄任何圖像資料。解析度、色彩精度和任何透明度都被精確保留。代價是檔案大小比 JPG 或 WebP 更大。",
      },
      {
        question: "有檔案大小限制嗎？",
        answer:
          "沒有硬性限制。由於處理完全在您的瀏覽器本地執行，實際限制取決於裝置的記憶體大小。大多數照片都能瞬間完成轉換。",
      },
      {
        question: "需要註冊或付費嗎？",
        answer:
          '不需要。沒有帳號、沒有浮水印、沒有訂閱，也沒有"付費解鎖高清"的套路。所有功能完全免費，且沒有任何限制。',
      },
      {
        question: "我的照片資料安全嗎？",
        answer:
          "安全。所有轉換完全在您的瀏覽器中使用 Canvas API 完成。照片不會離開您的裝置——不上傳、不經過伺服器、不留任何記錄。",
      },
    ],
    jpgToWebp: [
      {
        question: "為什麼要將 JPG 轉換為 WebP？",
        answer:
          "WebP 是 Google 開發的現代圖像格式。它比 JPG 和 PNG 的壓縮效果更好——在相同視覺品質下檔案更小——同時支援有損和無損壓縮以及透明通道。目前大多數現代瀏覽器和平台都已支援。",
      },
      {
        question: "WebP 是什麼格式？",
        answer:
          "WebP 是 Google 開發的現代圖像格式。它比 JPG 和 PNG 的壓縮效果更好——在相同視覺品質下檔案更小——同時支援有損和無損壓縮以及透明通道。目前大多數現代瀏覽器和平台都已支援。",
      },
      {
        question: "圖像品質會被保留嗎？",
        answer:
          "解析度和色彩精度完整保留。WebP 的有損壓縮效率高於 JPG，在相同畫質下檔案更小。在預設 90% 設定下，與原始圖片的差異肉眼無法察覺。你可以透過品質滑桿在檔案大小和畫質之間找到最適合自己的平衡點。",
      },
      {
        question: "有檔案大小限制嗎？",
        answer:
          "沒有硬性限制。由於處理完全在您的瀏覽器本地執行，實際限制取決於裝置的記憶體大小。大多數照片都能瞬間完成轉換。",
      },
      {
        question: "需要註冊或付費嗎？",
        answer:
          '不需要。沒有帳號、沒有浮水印、沒有訂閱，也沒有"付費解鎖高清"的套路。所有功能完全免費，且沒有任何限制。',
      },
      {
        question: "我的照片資料安全嗎？",
        answer:
          "安全。所有轉換完全在您的瀏覽器中使用 Canvas API 完成。照片不會離開您的裝置——不上傳、不經過伺服器、不留任何記錄。",
      },
    ],
    jpgToIco: [
      {
        question: "為什麼要將 JPG 轉換為 ICO？",
        answer:
          "ICO 是標準的 Windows 圖示格式。它用於應用程式圖示、資料夾圖示和網站收藏夾圖示。將 JPG 圖像轉換為 ICO 可以建立適用於所有 Windows 版本和瀏覽器的多尺寸圖示檔案。",
      },
      {
        question: "ICO 是什麼格式？",
        answer:
          "ICO 是標準的 Windows 圖示格式。它是一個容器，在一個檔案中包含多個圖像尺寸。Windows 將其用於應用程式和資料夾圖示，而網站則將其用作瀏覽器分頁中顯示的收藏夾圖示。",
      },
      {
        question: "會生成哪些圖示尺寸？",
        answer:
          "該工具生成 5 種標準尺寸：16×16、32×32、48×48、128×128 和 256×256 像素。如果源圖像小於其中某個尺寸，則會跳過該尺寸以避免放大失真。",
      },
      {
        question: "有檔案大小限制嗎？",
        answer:
          "沒有硬性限制。由於處理完全在您的瀏覽器本地執行，實際限制取決於裝置的記憶體大小。大多數照片都能瞬間完成轉換。",
      },
      {
        question: "需要註冊或付費嗎？",
        answer:
          '不需要。沒有帳號、沒有浮水印、沒有訂閱，也沒有"付費解鎖高清"的套路。所有功能完全免費，且沒有任何限制。',
      },
      {
        question: "我的照片資料安全嗎？",
        answer:
          "安全。所有轉換完全在您的瀏覽器中使用 Canvas API 完成。照片不會離開您的裝置——不上傳、不經過伺服器、不留任何記錄。",
      },
    ],
  },
  ja: {
    jpgToPng: [
      {
        question: "なぜ JPG を PNG に変換するのですか？",
        answer:
          "PNG は透明度をサポートするロスレス形式です。JPG と異なり、圧縮時に画像データを破棄しません。これにより、鋭いエッジを持つグラフィック、テキスト、ロゴ、および透明な背景が必要な画像に最適です。",
      },
      {
        question: "PNG とはどのような形式ですか？",
        answer:
          "PNG は透明度をサポートするロスレス画像形式です。JPG と異なり、圧縮時に画像データを破棄しないため、鋭いエッジを持つグラフィック、テキスト、ロゴ、および透明な背景が必要な画像に最適です。",
      },
      {
        question: "画像品質は保持されますか？",
        answer:
          "はい。PNG はロスレス圧縮を使用するため、画像データが破棄されることはありません。解像度、色精度、および透明度が正確に保持されます。代償として、JPG や WebP と比較してファイルサイズが大きくなります。",
      },
      {
        question: "ファイルサイズに制限はありますか？",
        answer:
          "厳密な制限はありません。処理はブラウザ内で完全にローカルに実行されるため、実際の制限はデバイスのメモリに依存します。ほとんどの写真は瞬時に変換されます。",
      },
      {
        question: "登録や支払いは必要ですか？",
        answer:
          'いいえ。アカウント、ウォーターマーク、サブスクリプション、"HD アップグレード"の罠は一切ありません。すべての機能は完全に無料で、制限もありません。',
      },
      {
        question: "写真データは安全ですか？",
        answer:
          "はい。すべての変換は Canvas API を使用してブラウザ内で完全に実行されます。写真がデバイスから離れることはありません——アップロードなし、サーバーなし、ログ記録なし。",
      },
    ],
    jpgToWebp: [
      {
        question: "なぜ JPG を WebP に変換するのですか？",
        answer:
          "WebP は Google が開発した最新の画像形式です。JPG と PNG の両方より圧縮効率が高く——同じ視覚品質でより小さなファイル——そして、有损/无损圧縮と透明度の両方をサポートします。現在、ほとんどの最新ブラウザとプラットフォームがサポートしています。",
      },
      {
        question: "WebP とはどのような形式ですか？",
        answer:
          "WebP は Google が開発した最新の画像形式です。JPG と PNG の両方より圧縮効率が高く——同じ視覚品質でより小さなファイル——そして、有损/无损圧縮と透明度の両方をサポートします。現在、ほとんどの最新ブラウザとプラットフォームがサポートしています。",
      },
      {
        question: "画像品質は保持されますか？",
        answer:
          "解像度と色精度は完全に保持されます。WebP は JPG より効率的な有损圧縮を使用するため、同じ視覚品質でより小さなファイルを得られます。デフォルトの 90% 設定では、オリジナルとの差異は肉眼では見えません。スライダーを調整して、サイズと品質の好みのバランスを見つけることができます。",
      },
      {
        question: "ファイルサイズに制限はありますか？",
        answer:
          "厳密な制限はありません。処理はブラウザ内で完全にローカルに実行されるため、実際の制限はデバイスのメモリに依存します。ほとんどの写真は瞬時に変換されます。",
      },
      {
        question: "登録や支払いは必要ですか？",
        answer:
          'いいえ。アカウント、ウォーターマーク、サブスクリプション、"HD アップグレード"の罠は一切ありません。すべての機能は完全に無料で、制限もありません。',
      },
      {
        question: "写真データは安全ですか？",
        answer:
          "はい。すべての変換は Canvas API を使用してブラウザ内で完全に実行されます。写真がデバイスから離れることはありません——アップロードなし、サーバーなし、ログ記録なし。",
      },
    ],
    jpgToIco: [
      {
        question: "なぜ JPG を ICO に変換するのですか？",
        answer:
          "ICO は標準的な Windows アイコン形式です。アプリケーションアイコン、フォルダアイコン、および Web サイトのファビコンに使用されます。JPG 画像を ICO に変換すると、すべての Windows バージョンとブラウザで動作する複数サイズのアイコンファイルが作成されます。",
      },
      {
        question: "ICO とはどのような形式ですか？",
        answer:
          "ICO は標準的な Windows アイコン形式です。1 つのファイル内に複数の画像サイズを保持するコンテナです。Windows はアプリケーションやフォルダのアイコンに使用し、Web サイトはブラウザタブに表示されるファビコンとして使用します。",
      },
      {
        question: "どのアイコンサイズが生成されますか？",
        answer:
          "このツールは 5 つの標準サイズを生成します：16×16、32×32、48×48、128×128、および 256×256 ピクセル。ソース画像がこれらのサイズのいずれかより小さい場合、アップスケーリングによる劣化を避けるためにそのサイズはスキップされます。",
      },
      {
        question: "ファイルサイズに制限はありますか？",
        answer:
          "厳密な制限はありません。処理はブラウザ内で完全にローカルに実行されるため、実際の制限はデバイスのメモリに依存します。ほとんどの写真は瞬時に変換されます。",
      },
      {
        question: "登録や支払いは必要ですか？",
        answer:
          'いいえ。アカウント、ウォーターマーク、サブスクリプション、"HD アップグレード"の罠は一切ありません。すべての機能は完全に無料で、制限もありません。',
      },
      {
        question: "写真データは安全ですか？",
        answer:
          "はい。すべての変換は Canvas API を使用してブラウザ内で完全に実行されます。写真がデバイスから離れることはありません——アップロードなし、サーバーなし、ログ記録なし。",
      },
    ],
  },
  de: {
    jpgToPng: [
      {
        question: "Warum JPG in PNG konvertieren?",
        answer:
          "PNG ist ein verlustfreies Format, das Transparenz unterstützt. Im Gegensatz zu JPG werden bei der Komprimierung keine Bilddaten verworfen. Dies macht es ideal für Grafiken mit scharfen Kanten, Text, Logos und alle Bilder, bei denen ein transparenter Hintergrund benötigt wird.",
      },
      {
        question: "Was ist das PNG-Format?",
        answer:
          "PNG ist ein verlustfreies Bildformat, das Transparenz unterstützt. Im Gegensatz zu JPG werden bei der Komprimierung keine Bilddaten verworfen, was es ideal für Grafiken mit scharfen Kanten, Text, Logos und alle Bilder macht, bei denen ein transparenter Hintergrund benötigt wird.",
      },
      {
        question: "Wird die Bildqualität erhalten?",
        answer:
          "Ja. PNG verwendet verlustfreie Komprimierung, d. h. es werden keine Bilddaten verworfen. Auflösung, Farbgenauigkeit und Transparenz werden exakt beibehalten. Der Kompromiss sind größere Dateigrößen im Vergleich zu JPG oder WebP.",
      },
      {
        question: "Gibt es eine Dateigrößenbeschränkung?",
        answer:
          "Es gibt keine harte Begrenzung. Da die Verarbeitung vollständig lokal in Ihrem Browser läuft, hängt die praktische Grenze vom Arbeitsspeicher Ihres Geräts ab. Die meisten Fotos werden sofort konvertiert.",
      },
      {
        question: "Muss ich mich anmelden oder bezahlen?",
        answer:
          'Nein. Es gibt kein Konto, kein Wasserzeichen, kein Abonnement und keine "Upgrade für HD"-Falle. Jede Funktion ist völlig kostenlos und unbegrenzt.',
      },
      {
        question: "Sind meine Fotodaten sicher?",
        answer:
          "Ja. Alle Konvertierungen erfolgen vollständig in Ihrem Browser mit der Canvas API. Ihre Fotos verlassen Ihr Gerät nie — kein Upload, keine Server, keine Protokollierung.",
      },
    ],
    jpgToWebp: [
      {
        question: "Warum JPG in WebP konvertieren?",
        answer:
          "WebP ist ein modernes Bildformat, das von Google entwickelt wurde. Es komprimiert besser als sowohl JPG als auch PNG — kleinere Dateien bei gleicher visueller Qualität — und unterstützt sowohl verlustbehaftete als auch verlustfreie Komprimierung sowie Transparenz. Die meisten modernen Browser und Plattformen unterstützen es mittlerweile.",
      },
      {
        question: "Was ist das WebP-Format?",
        answer:
          "WebP ist ein modernes Bildformat, das von Google entwickelt wurde. Es komprimiert besser als sowohl JPG als auch PNG — kleinere Dateien bei gleicher visueller Qualität — und unterstützt sowohl verlustbehaftete als auch verlustfreie Komprimierung sowie Transparenz. Die meisten modernen Browser und Plattformen unterstützen es mittlerweile.",
      },
      {
        question: "Wird die Bildqualität erhalten?",
        answer:
          "Auflösung und Farbgenauigkeit werden vollständig beibehalten. WebP verwendet eine effizientere verlustbehaftete Komprimierung als JPG, sodass Sie bei gleicher visueller Qualität kleinere Dateien erhalten. Bei der Standardeinstellung von 90% ist der Unterschied zum Original mit bloßem Auge nicht sichtbar. Sie können den Schieberegler anpassen, um Ihre bevorzugte Balance zwischen Größe und Qualität zu finden.",
      },
      {
        question: "Gibt es eine Dateigrößenbeschränkung?",
        answer:
          "Es gibt keine harte Begrenzung. Da die Verarbeitung vollständig lokal in Ihrem Browser läuft, hängt die praktische Grenze vom Arbeitsspeicher Ihres Geräts ab. Die meisten Fotos werden sofort konvertiert.",
      },
      {
        question: "Muss ich mich anmelden oder bezahlen?",
        answer:
          'Nein. Es gibt kein Konto, kein Wasserzeichen, kein Abonnement und keine "Upgrade für HD"-Falle. Jede Funktion ist völlig kostenlos und unbegrenzt.',
      },
      {
        question: "Sind meine Fotodaten sicher?",
        answer:
          "Ja. Alle Konvertierungen erfolgen vollständig in Ihrem Browser mit der Canvas API. Ihre Fotos verlassen Ihr Gerät nie — kein Upload, keine Server, keine Protokollierung.",
      },
    ],
    jpgToIco: [
      {
        question: "Warum JPG in ICO konvertieren?",
        answer:
          "ICO ist das standardmäßige Windows-Symbolformat. Es wird für Anwendungssymbole, Ordnersymbole und Website-Favicons verwendet. Die Konvertierung Ihrer JPG-Bilder in ICO erstellt Mehrfachgrößen-Symboldateien, die mit allen Windows-Versionen und Browsern funktionieren.",
      },
      {
        question: "Was ist das ICO-Format?",
        answer:
          "ICO ist das standardmäßige Windows-Symbolformat. Es ist ein Container, der mehrere Bildgrößen in einer Datei enthält. Windows verwendet es für Anwendungs- und Ordnersymbole, während Websites es als Favicon verwenden, das in Browser-Tabs angezeigt wird.",
      },
      {
        question: "Welche Symbolgrößen werden generiert?",
        answer:
          "Das Tool generiert 5 Standardgrößen: 16×16, 32×32, 48×48, 128×128 und 256×256 Pixel. Wenn Ihr Quellbild kleiner als eine dieser Größen ist, wird diese Größe übersprungen, um Hochskalierungsartefakte zu vermeiden.",
      },
      {
        question: "Gibt es eine Dateigrößenbeschränkung?",
        answer:
          "Es gibt keine harte Begrenzung. Da die Verarbeitung vollständig lokal in Ihrem Browser läuft, hängt die praktische Grenze vom Arbeitsspeicher Ihres Geräts ab. Die meisten Fotos werden sofort konvertiert.",
      },
      {
        question: "Muss ich mich anmelden oder bezahlen?",
        answer:
          'Nein. Es gibt kein Konto, kein Wasserzeichen, kein Abonnement und keine "Upgrade für HD"-Falle. Jede Funktion ist völlig kostenlos und unbegrenzt.',
      },
      {
        question: "Sind meine Fotodaten sicher?",
        answer:
          "Ja. Alle Konvertierungen erfolgen vollständig in Ihrem Browser mit der Canvas API. Ihre Fotos verlassen Ihr Gerät nie — kein Upload, keine Server, keine Protokollierung.",
      },
    ],
  },
  fr: {
    jpgToPng: [
      {
        question: "Pourquoi convertir JPG en PNG ?",
        answer:
          "PNG est un format sans perte qui prend en charge la transparence. Contrairement à JPG, il ne jette pas les données d'image lors de la compression. Cela le rend idéal pour les graphiques aux bords nets, le texte, les logos et toute image nécessitant un arrière-plan transparent.",
      },
      {
        question: "Qu'est-ce que le format PNG ?",
        answer:
          "PNG est un format d'image sans perte qui prend en charge la transparence. Contrairement à JPG, il ne jette pas les données d'image lors de la compression, ce qui le rend idéal pour les graphiques aux bords nets, le texte, les logos et toute image nécessitant un arrière-plan transparent.",
      },
      {
        question: "La qualité de l'image sera-t-elle préservée ?",
        answer:
          "Oui. PNG utilise une compression sans perte, ce qui signifie qu'aucune donnée d'image n'est jetée. La résolution, la précision des couleurs et toute transparence sont préservées exactement. Le compromis est des tailles de fichier plus grandes comparées à JPG ou WebP.",
      },
      {
        question: "Y a-t-il une limite de taille de fichier ?",
        answer:
          "Il n'y a pas de limite stricte. Étant donné que le traitement s'exécute localement dans votre navigateur, la limite pratique dépend de la mémoire de votre appareil. La plupart des photos se convertissent instantanément.",
      },
      {
        question: "Dois-je m'inscrire ou payer ?",
        answer:
          "Non. Il n'y a pas de compte, pas de filigrane, pas d'abonnement et pas de piège \"mise à niveau pour HD\". Chaque fonctionnalité est entièrement gratuite et illimitée.",
      },
      {
        question: "Mes données photo sont-elles sécurisées ?",
        answer:
          "Oui. Toutes les conversions se déroulent entièrement dans votre navigateur à l'aide de l'API Canvas. Vos photos ne quittent jamais votre appareil — pas de téléchargement, pas de serveurs, pas de journalisation.",
      },
    ],
    jpgToWebp: [
      {
        question: "Pourquoi convertir JPG en WebP ?",
        answer:
          "WebP est un format d'image moderne développé par Google. Il compresse mieux que JPG et PNG — des fichiers plus petits à la même qualité visuelle — et prend en charge à la fois la compression avec et sans perte ainsi que la transparence. La plupart des navigateurs et plateformes modernes le supportent maintenant.",
      },
      {
        question: "Qu'est-ce que le format WebP ?",
        answer:
          "WebP est un format d'image moderne développé par Google. Il compresse mieux que JPG et PNG — des fichiers plus petits à la même qualité visuelle — et prend en charge à la fois la compression avec et sans perte ainsi que la transparence. La plupart des navigateurs et plateformes modernes le supportent maintenant.",
      },
      {
        question: "La qualité de l'image sera-t-elle préservée ?",
        answer:
          "La résolution et la précision des couleurs sont entièrement préservées. WebP utilise une compression avec perte plus efficace que JPG, vous obtenez donc des fichiers plus petits à la même qualité visuelle. Avec le réglage par défaut de 90%, la différence avec l'original est invisible à l'œil nu. Vous pouvez ajuster le curseur pour trouver votre équilibre préféré entre taille et fidélité.",
      },
      {
        question: "Y a-t-il une limite de taille de fichier ?",
        answer:
          "Il n'y a pas de limite stricte. Étant donné que le traitement s'exécute localement dans votre navigateur, la limite pratique dépend de la mémoire de votre appareil. La plupart des photos se convertissent instantanément.",
      },
      {
        question: "Dois-je m'inscrire ou payer ?",
        answer:
          "Non. Il n'y a pas de compte, pas de filigrane, pas d'abonnement et pas de piège \"mise à niveau pour HD\". Chaque fonctionnalité est entièrement gratuite et illimitée.",
      },
      {
        question: "Mes données photo sont-elles sécurisées ?",
        answer:
          "Oui. Toutes les conversions se déroulent entièrement dans votre navigateur à l'aide de l'API Canvas. Vos photos ne quittent jamais votre appareil — pas de téléchargement, pas de serveurs, pas de journalisation.",
      },
    ],
    jpgToIco: [
      {
        question: "Pourquoi convertir JPG en ICO ?",
        answer:
          "ICO est le format d'icône standard Windows. Il est utilisé pour les icônes d'applications, les icônes de dossiers et les favicons de sites Web. La conversion de vos images JPG en ICO crée des fichiers d'icônes multi-tailles qui fonctionnent sur toutes les versions de Windows et les navigateurs.",
      },
      {
        question: "Qu'est-ce que le format ICO ?",
        answer:
          "ICO est le format d'icône standard Windows. C'est un conteneur qui contient plusieurs tailles d'image dans un seul fichier. Windows l'utilise pour les icônes d'applications et de dossiers, tandis que les sites Web l'utilisent comme favicon affiché dans les onglets du navigateur.",
      },
      {
        question: "Quelles tailles d'icônes sont générées ?",
        answer:
          "L'outil génère 5 tailles standard : 16×16, 32×32, 48×48, 128×128 et 256×256 pixels. Si votre image source est plus petite que l'une de ces tailles, cette taille est ignorée pour éviter les artefacts de mise à l'échelle.",
      },
      {
        question: "Y a-t-il une limite de taille de fichier ?",
        answer:
          "Il n'y a pas de limite stricte. Étant donné que le traitement s'exécute localement dans votre navigateur, la limite pratique dépend de la mémoire de votre appareil. La plupart des photos se convertissent instantanément.",
      },
      {
        question: "Dois-je m'inscrire ou payer ?",
        answer:
          "Non. Il n'y a pas de compte, pas de filigrane, pas d'abonnement et pas de piège \"mise à niveau pour HD\". Chaque fonctionnalité est entièrement gratuite et illimitée.",
      },
      {
        question: "Mes données photo sont-elles sécurisées ?",
        answer:
          "Oui. Toutes les conversions se déroulent entièrement dans votre navigateur à l'aide de l'API Canvas. Vos photos ne quittent jamais votre appareil — pas de téléchargement, pas de serveurs, pas de journalisation.",
      },
    ],
  },
  es: {
    jpgToPng: [
      {
        question: "¿Por qué convertir JPG a PNG?",
        answer:
          "PNG es un formato sin pérdida que admite transparencia. A diferencia de JPG, no descarta datos de imagen durante la compresión. Esto lo hace ideal para gráficos con bordes nítidos, texto, logotipos y cualquier imagen donde necesites un fondo transparente.",
      },
      {
        question: "¿Qué es el formato PNG?",
        answer:
          "PNG es un formato de imagen sin pérdida que admite transparencia. A diferencia de JPG, no descarta datos de imagen durante la compresión, lo que lo hace ideal para gráficos con bordes nítidos, texto, logotipos y cualquier imagen donde necesites un fondo transparente.",
      },
      {
        question: "¿Se conservará la calidad de la imagen?",
        answer:
          "Sí. PNG utiliza compresión sin pérdida, lo que significa que no se descarta ningún dato de imagen. La resolución, la precisión del color y cualquier transparencia se conservan exactamente. La contrapartida son tamaños de archivo más grandes en comparación con JPG o WebP.",
      },
      {
        question: "¿Hay un límite de tamaño de archivo?",
        answer:
          "No hay un límite estricto. Dado que el procesamiento se ejecuta localmente en tu navegador, el límite práctico depende de la memoria de tu dispositivo. La mayoría de las fotos se convierten al instante.",
      },
      {
        question: "¿Necesito registrarme o pagar?",
        answer:
          'No. No hay cuenta, marca de agua, suscripción ni trampa de "actualizar a HD". Cada función es completamente gratuita e ilimitada.',
      },
      {
        question: "¿Están seguros mis datos de fotos?",
        answer:
          "Sí. Todas las conversiones ocurren completamente en tu navegador usando la API de Canvas. Tus fotos nunca abandonan tu dispositivo — sin cargas, sin servidores, sin registro.",
      },
    ],
    jpgToWebp: [
      {
        question: "¿Por qué convertir JPG a WebP?",
        answer:
          "WebP es un formato de imagen moderno desarrollado por Google. Comprime mejor que tanto JPG como PNG — archivos más pequeños a la misma calidad visual — y admite tanto compresión con pérdida como sin pérdida, además de transparencia. La mayoría de navegadores y plataformas modernos lo soportan ahora.",
      },
      {
        question: "¿Qué es el formato WebP?",
        answer:
          "WebP es un formato de imagen moderno desarrollado por Google. Comprime mejor que tanto JPG como PNG — archivos más pequeños a la misma calidad visual — y admite tanto compresión con pérdida como sin pérdida, además de transparencia. La mayoría de navegadores y plataformas modernos lo soportan ahora.",
      },
      {
        question: "¿Se conservará la calidad de la imagen?",
        answer:
          "La resolución y la precisión del color se conservan por completo. WebP usa una compresión con pérdida más eficiente que JPG, por lo que obtienes archivos más pequeños a la misma calidad visual. Con el ajuste predeterminado del 90%, la diferencia con el original es invisible a simple vista. Puedes ajustar el control deslizante para encontrar tu equilibrio preferido entre tamaño y fidelidad.",
      },
      {
        question: "¿Hay un límite de tamaño de archivo?",
        answer:
          "No hay un límite estricto. Dado que el procesamiento se ejecuta localmente en tu navegador, el límite práctico depende de la memoria de tu dispositivo. La mayoría de las fotos se convierten al instante.",
      },
      {
        question: "¿Necesito registrarme o pagar?",
        answer:
          'No. No hay cuenta, marca de agua, suscripción ni trampa de "actualizar a HD". Cada función es completamente gratuita e ilimitada.',
      },
      {
        question: "¿Están seguros mis datos de fotos?",
        answer:
          "Sí. Todas las conversiones ocurren completamente en tu navegador usando la API de Canvas. Tus fotos nunca abandonan tu dispositivo — sin cargas, sin servidores, sin registro.",
      },
    ],
    jpgToIco: [
      {
        question: "¿Por qué convertir JPG a ICO?",
        answer:
          "ICO es el formato de icono estándar de Windows. Se utiliza para iconos de aplicaciones, iconos de carpetas y favicons de sitios web. Convertir tus imágenes JPG a ICO crea archivos de icono de múltiples tamaños que funcionan en todas las versiones de Windows y navegadores.",
      },
      {
        question: "¿Qué es el formato ICO?",
        answer:
          "ICO es el formato de icono estándar de Windows. Es un contenedor que contiene varios tamaños de imagen en un solo archivo. Windows lo utiliza para iconos de aplicaciones y carpetas, mientras que los sitios web lo usan como favicon que se muestra en las pestañas del navegador.",
      },
      {
        question: "¿Qué tamaños de icono se generan?",
        answer:
          "La herramienta genera 5 tamaños estándar: 16×16, 32×32, 48×48, 128×128 y 256×256 píxeles. Si tu imagen de origen es más pequeña que uno de estos tamaños, ese tamaño se omite para evitar artefactos de escalado.",
      },
      {
        question: "¿Hay un límite de tamaño de archivo?",
        answer:
          "No hay un límite estricto. Dado que el procesamiento se ejecuta localmente en tu navegador, el límite práctico depende de la memoria de tu dispositivo. La mayoría de las fotos se convierten al instante.",
      },
      {
        question: "¿Necesito registrarme o pagar?",
        answer:
          'No. No hay cuenta, marca de agua, suscripción ni trampa de "actualizar a HD". Cada función es completamente gratuita e ilimitada.',
      },
      {
        question: "¿Están seguros mis datos de fotos?",
        answer:
          "Sí. Todas las conversiones ocurren completamente en tu navegador usando la API de Canvas. Tus fotos nunca abandonan tu dispositivo — sin cargas, sin servidores, sin registro.",
      },
    ],
  },
  it: {
    jpgToPng: [
      {
        question: "Perché convertire JPG in PNG?",
        answer:
          "PNG è un formato senza perdita che supporta la trasparenza. A differenza di JPG, non scarta i dati dell'immagine durante la compressione. Questo lo rende ideale per grafica con bordi netti, testo, loghi e qualsiasi immagine in cui hai bisogno di uno sfondo trasparente.",
      },
      {
        question: "Cos'è il formato PNG?",
        answer:
          "PNG è un formato di immagine senza perdita che supporta la trasparenza. A differenza di JPG, non scarta i dati dell'immagine durante la compressione, il che lo rende ideale per grafica con bordi netti, testo, loghi e qualsiasi immagine in cui hai bisogno di uno sfondo trasparente.",
      },
      {
        question: "La qualità dell'immagine sarà preservata?",
        answer:
          "Sì. PNG utilizza una compressione senza perdita, il che significa che nessun dato dell'immagine viene scartato. Risoluzione, accuratezza del colore e qualsiasi trasparenza sono preservate esattamente. Il compromesso sono dimensioni del file maggiori rispetto a JPG o WebP.",
      },
      {
        question: "C'è un limite di dimensione del file?",
        answer:
          "Non c'è un limite rigido. Poiché l'elaborazione viene eseguita localmente nel tuo browser, il limite pratico dipende dalla memoria del tuo dispositivo. La maggior parte delle foto si converte istantaneamente.",
      },
      {
        question: "Devo registrarmi o pagare?",
        answer:
          'No. Non c\'è account, filigrana, abbonamento o trappola "upgrade per HD". Ogni funzionalità è completamente gratuita e illimitata.',
      },
      {
        question: "I miei dati fotografici sono al sicuro?",
        answer:
          "Sì. Tutte le conversioni avvengono interamente nel tuo browser usando l'API Canvas. Le tue foto non lasciano mai il tuo dispositivo — nessun caricamento, nessun server, nessun logging.",
      },
    ],
    jpgToWebp: [
      {
        question: "Perché convertire JPG in WebP?",
        answer:
          "WebP è un formato di immagine moderno sviluppato da Google. Comprime meglio sia di JPG che di PNG — file più piccoli alla stessa qualità visiva — e supporta sia la compressione con perdita che senza perdita, oltre alla trasparenza. La maggior parte dei browser e delle piattaforme moderne lo supporta ora.",
      },
      {
        question: "Cos'è il formato WebP?",
        answer:
          "WebP è un formato di immagine moderno sviluppato da Google. Comprime meglio sia di JPG che di PNG — file più piccoli alla stessa qualità visiva — e supporta sia la compressione con perdita che senza perdita, oltre alla trasparenza. La maggior parte dei browser e delle piattaforme moderne lo supporta ora.",
      },
      {
        question: "La qualità dell'immagine sarà preservata?",
        answer:
          "Risoluzione e accuratezza del colore sono completamente preservate. WebP utilizza una compressione con perdita più efficiente di JPG, quindi ottieni file più piccoli alla stessa qualità visiva. All'impostazione predefinita del 90%, la differenza dall'originale è invisibile ad occhio nudo. Puoi regolare il cursore per trovare il tuo equilibrio preferito tra dimensione e fedeltà.",
      },
      {
        question: "C'è un limite di dimensione del file?",
        answer:
          "Non c'è un limite rigido. Poiché l'elaborazione viene eseguita localmente nel tuo browser, il limite pratico dipende dalla memoria del tuo dispositivo. La maggior parte delle foto si converte istantaneamente.",
      },
      {
        question: "Devo registrarmi o pagare?",
        answer:
          'No. Non c\'è account, filigrana, abbonamento o trappola "upgrade per HD". Ogni funzionalità è completamente gratuita e illimitata.',
      },
      {
        question: "I miei dati fotografici sono al sicuro?",
        answer:
          "Sì. Tutte le conversioni avvengono interamente nel tuo browser usando l'API Canvas. Le tue foto non lasciano mai il tuo dispositivo — nessun caricamento, nessun server, nessun logging.",
      },
    ],
    jpgToIco: [
      {
        question: "Perché convertire JPG in ICO?",
        answer:
          "ICO è il formato icona standard di Windows. Viene utilizzato per le icone delle applicazioni, le icone delle cartelle e i favicon dei siti web. Convertire le tue immagini JPG in ICO crea file icona multi-dimensione che funzionano su tutte le versioni di Windows e i browser.",
      },
      {
        question: "Cos'è il formato ICO?",
        answer:
          "ICO è il formato icona standard di Windows. È un contenitore che contiene più dimensioni di immagine in un unico file. Windows lo utilizza per le icone delle applicazioni e delle cartelle, mentre i siti web lo usano come favicon visualizzato nelle schede del browser.",
      },
      {
        question: "Quali dimensioni di icona vengono generate?",
        answer:
          "Lo strumento genera 5 dimensioni standard: 16×16, 32×32, 48×48, 128×128 e 256×256 pixel. Se l'immagine sorgente è più piccola di una di queste dimensioni, quella dimensione viene saltata per evitare artefatti di upscaling.",
      },
      {
        question: "C'è un limite di dimensione del file?",
        answer:
          "Non c'è un limite rigido. Poiché l'elaborazione viene eseguita localmente nel tuo browser, il limite pratico dipende dalla memoria del tuo dispositivo. La maggior parte delle foto si converte istantaneamente.",
      },
      {
        question: "Devo registrarmi o pagare?",
        answer:
          'No. Non c\'è account, filigrana, abbonamento o trappola "upgrade per HD". Ogni funzionalità è completamente gratuita e illimitata.',
      },
      {
        question: "I miei dati fotografici sono al sicuro?",
        answer:
          "Sì. Tutte le conversioni avvengono interamente nel tuo browser usando l'API Canvas. Le tue foto non lasciano mai il tuo dispositivo — nessun caricamento, nessun server, nessun logging.",
      },
    ],
  },
  ko: {
    jpgToPng: [
      {
        question: "왜 JPG를 PNG로 변환하나요?",
        answer:
          "PNG는 투명도를 지원하는 무손실 형식입니다. JPG와 달리 압축 중에 이미지 데이터를 버리지 않습니다. 이로 인해 선명한 가장자리가 있는 그래픽, 텍스트, 로고, 투명한 배경이 필요한 모든 이미지에 이상적입니다.",
      },
      {
        question: "PNG는 어떤 형식인가요?",
        answer:
          "PNG는 투명도를 지원하는 무손실 이미지 형식입니다. JPG와 달리 압축 중에 이미지 데이터를 버리지 않으므로 선명한 가장자리가 있는 그래픽, 텍스트, 로고, 투명한 배경이 필요한 모든 이미지에 이상적입니다.",
      },
      {
        question: "이미지 품질이 보존되나요?",
        answer:
          "네. PNG는 무손실 압축을 사용하므로 이미지 데이터가 버려지지 않습니다. 해상도, 색상 정확도 및 투명도가 정확하게 보존됩니다. 대신 JPG나 WebP에 비해 파일 크기가 더 큽니다.",
      },
      {
        question: "파일 크기 제한이 있나요?",
        answer:
          "엄격한 제한은 없습니다. 처리가 브라우저에서 완전히 로컬로 실행되므로 실제 제한은 장치의 메모리에 따라 달라집니다. 대부분의 사진은 즉시 변환됩니다.",
      },
      {
        question: "가입하거나 결제해야 하나요?",
        answer:
          '아니요. 계정, 워터마크, 구독, "HD 업그레이드" 함정이 없습니다. 모든 기능은 완전히 무료이며 제한이 없습니다.',
      },
      {
        question: "내 사진 데이터가 안전한가요?",
        answer:
          "네. 모든 변환은 Canvas API를 사용하여 브라우저에서 완전히 실행됩니다. 사진이 장치를 떠나지 않습니다 — 업로드 없음, 서버 없음, 로깅 없음.",
      },
    ],
    jpgToWebp: [
      {
        question: "왜 JPG를 WebP로 변환하나요?",
        answer:
          "WebP는 Google에서 개발한 현대적인 이미지 형식입니다. JPG와 PNG보다 모두 더 잘 압축합니다 — 동일한 시각적 품질에서 더 작은 파일 — 그리고 유손실 및 무손실 압축과 투명도를 모두 지원합니다. 현재 대부분의 최신 브라우저와 플랫폼에서 지원합니다.",
      },
      {
        question: "WebP는 어떤 형식인가요?",
        answer:
          "WebP는 Google에서 개발한 현대적인 이미지 형식입니다. JPG와 PNG보다 모두 더 잘 압축합니다 — 동일한 시각적 품질에서 더 작은 파일 — 그리고 유손실 및 무손실 압축과 투명도를 모두 지원합니다. 현재 대부분의 최신 브라우저와 플랫폼에서 지원합니다.",
      },
      {
        question: "이미지 품질이 보존되나요?",
        answer:
          "해상도와 색상 정확도가 완전히 보존됩니다. WebP는 JPG보다 더 효율적인 유손실 압축을 사용하므로 동일한 시각적 품질에서 더 작은 파일을 얻을 수 있습니다. 기본 90% 설정에서 원본과의 차이는 육안으로 보이지 않습니다. 크기와 충실도 사이의 선호하는 균형을 찾기 위해 슬라이더를 조정할 수 있습니다.",
      },
      {
        question: "파일 크기 제한이 있나요?",
        answer:
          "엄격한 제한은 없습니다. 처리가 브라우저에서 완전히 로컬로 실행되므로 실제 제한은 장치의 메모리에 따라 달라집니다. 대부분의 사진은 즉시 변환됩니다.",
      },
      {
        question: "가입하거나 결제해야 하나요?",
        answer:
          '아니요. 계정, 워터마크, 구독, "HD 업그레이드" 함정이 없습니다. 모든 기능은 완전히 무료이며 제한이 없습니다.',
      },
      {
        question: "내 사진 데이터가 안전한가요?",
        answer:
          "네. 모든 변환은 Canvas API를 사용하여 브라우저에서 완전히 실행됩니다. 사진이 장치를 떠나지 않습니다 — 업로드 없음, 서버 없음, 로깅 없음.",
      },
    ],
    jpgToIco: [
      {
        question: "왜 JPG를 ICO로 변환하나요?",
        answer:
          "ICO는 표준 Windows 아이콘 형식입니다. 응용 프로그램 아이콘, 폴더 아이콘 및 웹사이트 파비콘에 사용됩니다. JPG 이미지를 ICO로 변환하면 모든 Windows 버전과 브라우저에서 작동하는 다중 크기 아이콘 파일이 생성됩니다.",
      },
      {
        question: "ICO는 어떤 형식인가요?",
        answer:
          "ICO는 표준 Windows 아이콘 형식입니다. 하나의 파일에 여러 이미지 크기를 포함하는 컨테이너입니다. Windows는 응용 프로그램 및 폴더 아이콘에 사용하고 웹사이트는 브라우저 탭에 표시되는 파비콘으로 사용합니다.",
      },
      {
        question: "어떤 아이콘 크기가 생성되나요?",
        answer:
          "이 도구는 5가지 표준 크기를 생성합니다: 16×16, 32×32, 48×48, 128×128 및 256×256 픽셀. 소스 이미지가 이러한 크기 중 하나보다 작으면 업스케일링 아티팩트를 방지하기 위해 해당 크기를 건너뜁니다.",
      },
      {
        question: "파일 크기 제한이 있나요?",
        answer:
          "엄격한 제한은 없습니다. 처리가 브라우저에서 완전히 로컬로 실행되므로 실제 제한은 장치의 메모리에 따라 달라집니다. 대부분의 사진은 즉시 변환됩니다.",
      },
      {
        question: "가입하거나 결제해야 하나요?",
        answer:
          '아니요. 계정, 워터마크, 구독, "HD 업그레이드" 함정이 없습니다. 모든 기능은 완전히 무료이며 제한이 없습니다.',
      },
      {
        question: "내 사진 데이터가 안전한가요?",
        answer:
          "네. 모든 변환은 Canvas API를 사용하여 브라우저에서 완전히 실행됩니다. 사진이 장치를 떠나지 않습니다 — 업로드 없음, 서버 없음, 로깅 없음.",
      },
    ],
  },
  pt: {
    jpgToPng: [
      {
        question: "Por que converter JPG para PNG?",
        answer:
          "PNG é um formato sem perda que suporta transparência. Ao contrário do JPG, ele não descarta dados de imagem durante a compressão. Isso o torna ideal para gráficos com bordas nítidas, texto, logotipos e qualquer imagem onde você precisa de um fundo transparente.",
      },
      {
        question: "O que é o formato PNG?",
        answer:
          "PNG é um formato de imagem sem perda que suporta transparência. Ao contrário do JPG, ele não descarta dados de imagem durante a compressão, o que o torna ideal para gráficos com bordas nítidas, texto, logotipos e qualquer imagem onde você precisa de um fundo transparente.",
      },
      {
        question: "A qualidade da imagem será preservada?",
        answer:
          "Sim. PNG usa compressão sem perda, o que significa que nenhum dado de imagem é descartado. Resolução, precisão de cor e qualquer transparência são preservadas exatamente. A contrapartida são tamanhos de arquivo maiores em comparação com JPG ou WebP.",
      },
      {
        question: "Há um limite de tamanho de arquivo?",
        answer:
          "Não há um limite rígido. Como o processamento é executado localmente no seu navegador, o limite prático depende da memória do seu dispositivo. A maioria das fotos é convertida instantaneamente.",
      },
      {
        question: "Preciso me cadastrar ou pagar?",
        answer:
          'Não. Não há conta, marca d\'água, assinatura ou armadilha de "upgrade para HD". Cada recurso é completamente gratuito e ilimitado.',
      },
      {
        question: "Meus dados de fotos estão seguros?",
        answer:
          "Sim. Todas as conversões acontecem inteiramente no seu navegador usando a API Canvas. Suas fotos nunca deixam seu dispositivo — sem uploads, sem servidores, sem registro.",
      },
    ],
    jpgToWebp: [
      {
        question: "Por que converter JPG para WebP?",
        answer:
          "WebP é um formato de imagem moderno desenvolvido pelo Google. Ele comprime melhor do que tanto JPG quanto PNG — arquivos menores na mesma qualidade visual — e suporta tanto compressão com perda quanto sem perda, além de transparência. A maioria dos navegadores e plataformas modernas o suporta agora.",
      },
      {
        question: "O que é o formato WebP?",
        answer:
          "WebP é um formato de imagem moderno desenvolvido pelo Google. Ele comprime melhor do que tanto JPG quanto PNG — arquivos menores na mesma qualidade visual — e suporta tanto compressão com perda quanto sem perda, além de transparência. A maioria dos navegadores e plataformas modernas o suporta agora.",
      },
      {
        question: "A qualidade da imagem será preservada?",
        answer:
          "Resolução e precisão de cor são totalmente preservadas. WebP usa uma compressão com perda mais eficiente que JPG, então você obtém arquivos menores na mesma qualidade visual. Na configuração padrão de 90%, a diferença do original é invisível a olho nu. Você pode ajustar o controle deslizante para encontrar seu equilíbrio preferido entre tamanho e fidelidade.",
      },
      {
        question: "Há um limite de tamanho de arquivo?",
        answer:
          "Não há um limite rígido. Como o processamento é executado localmente no seu navegador, o limite prático depende da memória do seu dispositivo. A maioria das fotos é convertida instantaneamente.",
      },
      {
        question: "Preciso me cadastrar ou pagar?",
        answer:
          'Não. Não há conta, marca d\'água, assinatura ou armadilha de "upgrade para HD". Cada recurso é completamente gratuito e ilimitado.',
      },
      {
        question: "Meus dados de fotos estão seguros?",
        answer:
          "Sim. Todas as conversões acontecem inteiramente no seu navegador usando a API Canvas. Suas fotos nunca deixam seu dispositivo — sem uploads, sem servidores, sem registro.",
      },
    ],
    jpgToIco: [
      {
        question: "Por que converter JPG para ICO?",
        answer:
          "ICO é o formato de ícone padrão do Windows. É usado para ícones de aplicativos, ícones de pastas e favicons de sites. Converter suas imagens JPG para ICO cria arquivos de ícone de múltiplos tamanhos que funcionam em todas as versões do Windows e navegadores.",
      },
      {
        question: "O que é o formato ICO?",
        answer:
          "ICO é o formato de ícone padrão do Windows. É um contêiner que contém vários tamanhos de imagem em um único arquivo. Windows o usa para ícones de aplicativos e pastas, enquanto sites o usam como favicon exibido nas abas do navegador.",
      },
      {
        question: "Quais tamanhos de ícone são gerados?",
        answer:
          "A ferramenta gera 5 tamanhos padrão: 16×16, 32×32, 48×48, 128×128 e 256×256 pixels. Se sua imagem de origem for menor que um desses tamanhos, esse tamanho será ignorado para evitar artefatos de upscaling.",
      },
      {
        question: "Há um limite de tamanho de arquivo?",
        answer:
          "Não há um limite rígido. Como o processamento é executado localmente no seu navegador, o limite prático depende da memória do seu dispositivo. A maioria das fotos é convertida instantaneamente.",
      },
      {
        question: "Preciso me cadastrar ou pagar?",
        answer:
          'Não. Não há conta, marca d\'água, assinatura ou armadilha de "upgrade para HD". Cada recurso é completamente gratuito e ilimitado.',
      },
      {
        question: "Meus dados de fotos estão seguros?",
        answer:
          "Sim. Todas as conversões acontecem inteiramente no seu navegador usando a API Canvas. Suas fotos nunca deixam seu dispositivo — sem uploads, sem servidores, sem registro.",
      },
    ],
  },
  ru: {
    jpgToPng: [
      {
        question: "Зачем конвертировать JPG в PNG?",
        answer:
          "PNG — это формат без потерь, поддерживающий прозрачность. В отличие от JPG, он не отбрасывает данные изображения при сжатии. Это делает его идеальным для графики с четкими краями, текста, логотипов и любого изображения, где требуется прозрачный фон.",
      },
      {
        question: "Что такое формат PNG?",
        answer:
          "PNG — это формат изображений без потерь, поддерживающий прозрачность. В отличие от JPG, он не отбрасывает данные изображения при сжатии, что делает его идеальным для графики с четкими краями, текста, логотипов и любого изображения, где требуется прозрачный фон.",
      },
      {
        question: "Будет ли сохранено качество изображения?",
        answer:
          "Да. PNG использует сжатие без потерь, то есть никакие данные изображения не отбрасываются. Разрешение, точность цвета и любая прозрачность сохраняются точно. Компромисс — бо́льшие размеры файлов по сравнению с JPG или WebP.",
      },
      {
        question: "Есть ли ограничение на размер файла?",
        answer:
          "Нет жесткого ограничения. Поскольку обработка выполняется полностью локально в вашем браузере, практическое ограничение зависит от памяти вашего устройства. Большинство фотографий конвертируются мгновенно.",
      },
      {
        question: "Нужно ли регистрироваться или платить?",
        answer:
          'Нет. Нет аккаунта, водяного знака, подписки и ловушки "апгрейд до HD". Каждая функция полностью бесплатна и без ограничений.',
      },
      {
        question: "Безопасны ли мои фотоданные?",
        answer:
          "Да. Все конвертации происходят полностью в вашем браузере с использованием Canvas API. Ваши фотографии никогда не покидают ваше устройство — никаких загрузок, никаких серверов, никакого ведения журнала.",
      },
    ],
    jpgToWebp: [
      {
        question: "Зачем конвертировать JPG в WebP?",
        answer:
          "WebP — это современный формат изображений, разработанный Google. Он сжимает лучше, чем и JPG, и PNG — файлы меньше при той же визуальной качестве — и поддерживает как сжатие с потерями, так и без потерь, плюс прозрачность. Большинство современных браузеров и платформ уже поддерживают его.",
      },
      {
        question: "Что такое формат WebP?",
        answer:
          "WebP — это современный формат изображений, разработанный Google. Он сжимает лучше, чем и JPG, и PNG — файлы меньше при той же визуальной качестве — и поддерживает как сжатие с потерями, так и без потерь, плюс прозрачность. Большинство современных браузеров и платформ уже поддерживают его.",
      },
      {
        question: "Будет ли сохранено качество изображения?",
        answer:
          "Разрешение и точность цвета полностью сохраняются. WebP использует более эффективное сжатие с потерями, чем JPG, поэтому вы получаете файлы меньшего размера при той же визуальной качестве. При настройке по умолчанию в 90% разница с оригиналом невидима невооруженным глазом. Вы можете отрегулировать ползунок, чтобы найти предпочтительный баланс между размером и точностью.",
      },
      {
        question: "Есть ли ограничение на размер файла?",
        answer:
          "Нет жесткого ограничения. Поскольку обработка выполняется полностью локально в вашем браузере, практическое ограничение зависит от памяти вашего устройства. Большинство фотографий конвертируются мгновенно.",
      },
      {
        question: "Нужно ли регистрироваться или платить?",
        answer:
          'Нет. Нет аккаунта, водяного знака, подписки и ловушки "апгрейд до HD". Каждая функция полностью бесплатна и без ограничений.',
      },
      {
        question: "Безопасны ли мои фотоданные?",
        answer:
          "Да. Все конвертации происходят полностью в вашем браузере с использованием Canvas API. Ваши фотографии никогда не покидают ваше устройство — никаких загрузок, никаких серверов, никакого ведения журнала.",
      },
    ],
    jpgToIco: [
      {
        question: "Зачем конвертировать JPG в ICO?",
        answer:
          "ICO — это стандартный формат значков Windows. Он используется для значков приложений, значков папок и фавиконов веб-сайтов. Конвертация ваших изображений JPG в ICO создает файлы значков нескольких размеров, которые работают во всех версиях Windows и браузерах.",
      },
      {
        question: "Что такое формат ICO?",
        answer:
          "ICO — это стандартный формат значков Windows. Это контейнер, содержащий несколько размеров изображений в одном файле. Windows использует его для значков приложений и папок, а веб-сайты используют его как фавикон, отображаемый во вкладках браузера.",
      },
      {
        question: "Какие размеры значков генерируются?",
        answer:
          "Инструмент генерирует 5 стандартных размеров: 16×16, 32×32, 48×48, 128×128 и 256×256 пикселей. Если исходное изображение меньше одного из этих размеров, этот размер пропускается, чтобы избежать артефактов масштабирования.",
      },
      {
        question: "Есть ли ограничение на размер файла?",
        answer:
          "Нет жесткого ограничения. Поскольку обработка выполняется полностью локально в вашем браузере, практическое ограничение зависит от памяти вашего устройства. Большинство фотографий конвертируются мгновенно.",
      },
      {
        question: "Нужно ли регистрироваться или платить?",
        answer:
          'Нет. Нет аккаунта, водяного знака, подписки и ловушки "апгрейд до HD". Каждая функция полностью бесплатна и без ограничений.',
      },
      {
        question: "Безопасны ли мои фотоданные?",
        answer:
          "Да. Все конвертации происходят полностью в вашем браузере с использованием Canvas API. Ваши фотографии никогда не покидают ваше устройство — никаких загрузок, никаких серверов, никакого ведения журнала.",
      },
    ],
  },
  hi: {
    jpgToPng: [
      {
        question: "JPG को PNG में क्यों बदलें?",
        answer:
          "PNG एक लॉसलेस प्रारूप है जो पारदर्शिता का समर्थन करता है। JPG के विपरीत, यह संपीड़न के दौरान छवि डेटा को नहीं फेंकता। यह इसे तेज किनारों वाले ग्राफिक्स, टेक्स्ट, लोगो और किसी भी छवि के लिए आदर्श बनाता है जहां आपको एक पारदर्शी पृष्ठभूमि की आवश्यकता होती है।",
      },
      {
        question: "PNG प्रारूप क्या है?",
        answer:
          "PNG एक लॉसलेस छवि प्रारूप है जो पारदर्शिता का समर्थन करता है। JPG के विपरीत, यह संपीड़न के दौरान छवि डेटा को नहीं फेंकता, जो इसे तेज किनारों वाले ग्राफिक्स, टेक्स्ट, लोगो और किसी भी छवि के लिए आदर्श बनाता है जहां आपको एक पारदर्शी पृष्ठभूमि की आवश्यकता होती है।",
      },
      {
        question: "क्या छवि गुणवत्ता बनाए रखी जाएगी?",
        answer:
          "हाँ। PNG लॉसलेस संपीड़न का उपयोग करता है, जिसका अर्थ है कि कोई छवि डेटा नहीं फेंका जाता है। रिज़ॉल्यूशन, रंग सटीकता और कोई भी पारदर्शिता बिल्कुल सटीक रूप से बनी रहती है। समझौता JPG या WebP की तुलना में बड़े फ़ाइल आकार हैं।",
      },
      {
        question: "क्या फ़ाइल आकार की कोई सीमा है?",
        answer:
          "कोई कठोर सीमा नहीं है। चूंकि प्रसंस्करण पूरी तरह से आपके ब्राउज़र में स्थानीय रूप से चलता है, व्यावहारिक सीमा आपके उपकरण की मेमोरी पर निर्भर करती है। अधिकांश फोटो तुरंत परिवर्तित हो जाते हैं।",
      },
      {
        question: "क्या मुझे साइन अप या भुगतान करने की आवश्यकता है?",
        answer:
          'नहीं। कोई खाता नहीं, कोई वॉटरमार्क नहीं, कोई सदस्यता नहीं, और कोई "HD के लिए अपग्रेड" जाल नहीं। हर सुविधा पूरी तरह से मुफ्त और असीमित है।',
      },
      {
        question: "क्या मेरा फोटो डेटा सुरक्षित है?",
        answer:
          "हाँ। सभी रूपांतरण पूरी तरह से Canvas API का उपयोग करके आपके ब्राउज़र में होते हैं। आपकी तस्वीरें कभी भी आपके उपकरण को नहीं छोड़ती हैं — कोई अपलोड नहीं, कोई सर्वर नहीं, कोई लॉगिंग नहीं।",
      },
    ],
    jpgToWebp: [
      {
        question: "JPG को WebP में क्यों बदलें?",
        answer:
          "WebP Google द्वारा विकसित एक आधुनिक छवि प्रारूप है। यह JPG और PNG दोनों की तुलना में बेहतर संपीड़न करता है — समान दृश्य गुणवत्ता पर छोटी फाइलें — और लॉसी और लॉसलेस दोनों संपीड़न के साथ-साथ पारदर्शिता का भी समर्थन करता है। अधिकांश आधुनिक ब्राउज़र और प्लेटफॉर्म अब इसका समर्थन करते हैं।",
      },
      {
        question: "WebP प्रारूप क्या है?",
        answer:
          "WebP Google द्वारा विकसित एक आधुनिक छवि प्रारूप है। यह JPG और PNG दोनों की तुलना में बेहतर संपीड़न करता है — समान दृश्य गुणवत्ता पर छोटी फाइलें — और लॉसी और लॉसलेस दोनों संपीड़न के साथ-साथ पारदर्शिता का भी समर्थन करता है। अधिकांश आधुनिक ब्राउज़र और प्लेटफॉर्म अब इसका समर्थन करते हैं।",
      },
      {
        question: "क्या छवि गुणवत्ता बनाए रखी जाएगी?",
        answer:
          "रिज़ॉल्यूशन और रंग सटीकता पूरी तरह से बनी रहती है। WebP JPG की तुलना में अधिक कुशल लॉसी संपीड़न का उपयोग करता है, इसलिए आपको समान दृश्य गुणवत्ता पर छोटी फाइलें मिलती हैं। डिफ़ॉल्ट 90% सेटिंग पर, मूल से अंतर नग्न आंखों से अदृश्य है। आप आकार और निष्ठा के बीच अपना पसंदीदा संतुलन खोजने के लिए स्लाइडर को समायोजित कर सकते हैं।",
      },
      {
        question: "क्या फ़ाइल आकार की कोई सीमा है?",
        answer:
          "कोई कठोर सीमा नहीं है। चूंकि प्रसंस्करण पूरी तरह से आपके ब्राउज़र में स्थानीय रूप से चलता है, व्यावहारिक सीमा आपके उपकरण की मेमोरी पर निर्भर करती है। अधिकांश फोटो तुरंत परिवर्तित हो जाते हैं।",
      },
      {
        question: "क्या मुझे साइन अप या भुगतान करने की आवश्यकता है?",
        answer:
          'नहीं। कोई खाता नहीं, कोई वॉटरमार्क नहीं, कोई सदस्यता नहीं, और कोई "HD के लिए अपग्रेड" जाल नहीं। हर सुविधा पूरी तरह से मुफ्त और असीमित है।',
      },
      {
        question: "क्या मेरा फोटो डेटा सुरक्षित है?",
        answer:
          "हाँ। सभी रूपांतरण पूरी तरह से Canvas API का उपयोग करके आपके ब्राउज़र में होते हैं। आपकी तस्वीरें कभी भी आपके उपकरण को नहीं छोड़ती हैं — कोई अपलोड नहीं, कोई सर्वर नहीं, कोई लॉगिंग नहीं।",
      },
    ],
    jpgToIco: [
      {
        question: "JPG को ICO में क्यों बदलें?",
        answer:
          "ICO मानक Windows आइकन प्रारूप है। इसका उपयोग एप्लिकेशन आइकन, फ़ोल्डर आइकन और वेबसाइट फेविकॉन के लिए किया जाता है। अपनी JPG छवियों को ICO में बदलने से बहु-आकार आइकन फाइलें बनती हैं जो सभी Windows संस्करणों और ब्राउज़रों में काम करती हैं।",
      },
      {
        question: "ICO प्रारूप क्या है?",
        answer:
          "ICO मानक Windows आइकन प्रारूप है। यह एक कंटेनर है जो एक फाइल में कई छवि आकार रखता है। Windows इसका उपयोग एप्लिकेशन और फ़ोल्डर आइकन के लिए करता है, जबकि वेबसाइटें इसे ब्राउज़र टैब में प्रदर्शित होने वाले फेविकॉन के रूप में उपयोग करती हैं।",
      },
      {
        question: "कौन से आइकन आकार उत्पन्न होते हैं?",
        answer:
          "यह टूल 5 मानक आकार उत्पन्न करता है: 16×16, 32×32, 48×48, 128×128 और 256×256 पिक्सेल। यदि आपकी स्रोत छवि इनमें से किसी एक आकार से छोटी है, तो उस आकार को छोड़ दिया जाता है ताकि अपस्केलिंग आर्टिफैक्ट से बचा जा सके।",
      },
      {
        question: "क्या फ़ाइल आकार की कोई सीमा है?",
        answer:
          "कोई कठोर सीमा नहीं है। चूंकि प्रसंस्करण पूरी तरह से आपके ब्राउज़र में स्थानीय रूप से चलता है, व्यावहारिक सीमा आपके उपकरण की मेमोरी पर निर्भर करती है। अधिकांश फोटो तुरंत परिवर्तित हो जाते हैं।",
      },
      {
        question: "क्या मुझे साइन अप या भुगतान करने की आवश्यकता है?",
        answer:
          'नहीं। कोई खाता नहीं, कोई वॉटरमार्क नहीं, कोई सदस्यता नहीं, और कोई "HD के लिए अपग्रेड" जाल नहीं। हर सुविधा पूरी तरह से मुफ्त और असीमित है।',
      },
      {
        question: "क्या मेरा फोटो डेटा सुरक्षित है?",
        answer:
          "हाँ। सभी रूपांतरण पूरी तरह से Canvas API का उपयोग करके आपके ब्राउज़र में होते हैं। आपकी तस्वीरें कभी भी आपके उपकरण को नहीं छोड़ती हैं — कोई अपलोड नहीं, कोई सर्वर नहीं, कोई लॉगिंग नहीं।",
      },
    ],
  },
}

function main() {
  const files = fs
    .readdirSync(MESSAGES_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort()

  for (const filename of files) {
    const filepath = path.join(MESSAGES_DIR, filename)
    const locale = filename.replace(".json", "")
    const data = JSON.parse(fs.readFileSync(filepath, "utf-8"))

    // Part A: 文案修正
    const texts = toolTextMap[locale]
    if (texts && data.tools) {
      for (const toolKey of ["jpgToPng", "jpgToWebp", "jpgToIco"]) {
        const t = data.tools[toolKey]
        if (t) {
          t.dropzoneTitle = texts.dropzoneTitle
          t.dropzoneHint = texts.dropzoneHint
          t.filesAdded = texts.filesAdded
          t.fileAdded = texts.fileAdded
          t.noHeicFound = texts.noHeicFound
        }
      }
    }

    // Part A: howTo 文案修正
    if (texts && data.howTo && data.howTo.tools) {
      for (const toolKey of ["jpgToPng", "jpgToWebp", "jpgToIco"]) {
        const h = data.howTo.tools[toolKey]
        if (h && h.steps && h.steps[0]) {
          h.steps[0].title = texts.howToTitle
          h.steps[0].description = texts.howToDesc
        }
      }
    }

    // Part B: FAQ 翻译（非英文语言）
    const faqData = faqMap[locale]
    if (faqData && data.faq && data.faq.tools) {
      for (const toolKey of ["jpgToPng", "jpgToWebp", "jpgToIco"]) {
        const items = faqData[toolKey]
        if (items && data.faq.tools[toolKey]) {
          data.faq.tools[toolKey] = items
        }
      }
    }

    fs.writeFileSync(filepath, JSON.stringify(data, null, 2) + "\n", "utf-8")
    console.log(`Updated ${filename}`)
  }

  console.log("\nAll files updated successfully.")
}

main()
