import fs from "fs"
import path from "path"

const messagesDir = "./src/messages"

// 需要处理的语言文件(排除 en.json, 它已经是英文且结构正确)
const locales = [
  "zh-Hans",
  "zh-Hant",
  "ja",
  "ko",
  "de",
  "fr",
  "es",
  "it",
  "pt",
  "ru",
  "hi",
]

// 通用 hero 文案翻译映射(每个语言的 tools 部分)
const heroTranslations = {
  "zh-Hans": {
    chooseImages: "选择图片",
    chooseFolder: "选择文件夹",
    convert: "开始转换",
    quality: "质量",
    uploadTitle: "上传",
    dropzoneActive: "松开以放置文件或文件夹",
    dropzoneHintWithFiles: "点击添加更多文件",
    downloadAll: "全部下载",
    clearFailed: "清除失败项",
    clearAll: "清除全部",
    tipsTitle: "小贴士",
    clearAllModalTitle: "清除所有文件？",
    clearAllModalDescription:
      "这将移除所有文件，包括已转换的文件。请确认您已下载所需内容。",
    cancel: "取消",
    confirmClear: "清除全部",
    removeModalTitle: "移除此文件？",
    removeModalDescription:
      '这将从列表中移除 "{name}"。如果该文件已转换，转换结果也将被删除。',
    confirmRemove: "移除",
    statusPending: "就绪",
    statusQueued: "等待中",
    statusConverting: "转换中",
    statusDone: "完成",
    statusError: "失败",
    errorUnsupported: "不支持的格式",
    errorActuallyFormat: "文件实际为 {format} 格式",
    errorConversionFailed: "转换失败",
  },
  "zh-Hant": {
    chooseImages: "選擇圖片",
    chooseFolder: "選擇資料夾",
    convert: "開始轉換",
    quality: "品質",
    uploadTitle: "上傳",
    dropzoneActive: "鬆開以放置檔案或資料夾",
    dropzoneHintWithFiles: "點擊添加更多檔案",
    downloadAll: "全部下載",
    clearFailed: "清除失敗項目",
    clearAll: "清除全部",
    tipsTitle: "小貼士",
    clearAllModalTitle: "清除所有檔案？",
    clearAllModalDescription:
      "這將移除所有檔案，包括已轉換的檔案。請確認您已下載所需內容。",
    cancel: "取消",
    confirmClear: "清除全部",
    removeModalTitle: "移除此檔案？",
    removeModalDescription:
      '這將從列表中移除 "{name}"。如果該檔案已轉換，轉換結果也將被刪除。',
    confirmRemove: "移除",
    statusPending: "就緒",
    statusQueued: "等待中",
    statusConverting: "轉換中",
    statusDone: "完成",
    statusError: "失敗",
    errorUnsupported: "不支援的格式",
    errorActuallyFormat: "檔案實際為 {format} 格式",
    errorConversionFailed: "轉換失敗",
  },
  ja: {
    chooseImages: "画像を選択",
    chooseFolder: "フォルダを選択",
    convert: "変換開始",
    quality: "品質",
    uploadTitle: "アップロード",
    dropzoneActive: "離してファイルやフォルダをドロップ",
    dropzoneHintWithFiles: "クリックしてファイルを追加",
    downloadAll: "すべてダウンロード",
    clearFailed: "失敗項目を削除",
    clearAll: "すべて削除",
    tipsTitle: "ヒント",
    clearAllModalTitle: "すべてのファイルを削除しますか？",
    clearAllModalDescription:
      "変換済みファイルを含むすべてのファイルが削除されます。必要なファイルをダウンロード済みか確認してください。",
    cancel: "キャンセル",
    confirmClear: "すべて削除",
    removeModalTitle: "このファイルを削除しますか？",
    removeModalDescription:
      '"{name}" をリストから削除します。変換済みの場合、結果も削除されます。',
    confirmRemove: "削除",
    statusPending: "準備完了",
    statusQueued: "待機中",
    statusConverting: "変換中",
    statusDone: "完了",
    statusError: "失敗",
    errorUnsupported: "未対応の形式",
    errorActuallyFormat: "ファイルの実際の形式は {format} です",
    errorConversionFailed: "変換に失敗しました",
  },
  ko: {
    chooseImages: "이미지 선택",
    chooseFolder: "평더 선택",
    convert: "변환 시작",
    quality: "품질",
    uploadTitle: "업로드",
    dropzoneActive: "놓아서 파일 또는 평더 드롭",
    dropzoneHintWithFiles: "클릭하여 파일 추가",
    downloadAll: "모두 다운로드",
    clearFailed: "실패 항목 지우기",
    clearAll: "모두 지우기",
    tipsTitle: "팁",
    clearAllModalTitle: "모든 파일을 지우시겠습니까?",
    clearAllModalDescription:
      "변환된 파일을 포함한 모든 파일이 제거됩니다. 필요한 파일을 다운로드했는지 확인하세요.",
    cancel: "취소",
    confirmClear: "모두 지우기",
    removeModalTitle: "이 파일을 제거하시겠습니까?",
    removeModalDescription:
      '"{name}" 을(를) 목록에서 제거합니다. 변환된 경우 결과도 삭제됩니다.',
    confirmRemove: "제거",
    statusPending: "준비 완료",
    statusQueued: "대기 중",
    statusConverting: "변환 중",
    statusDone: "완료",
    statusError: "실패",
    errorUnsupported: "지원되지 않는 형식",
    errorActuallyFormat: "파일의 실제 형식은 {format} 입니다",
    errorConversionFailed: "변환 실패",
  },
  de: {
    chooseImages: "Bilder auswählen",
    chooseFolder: "Ordner auswählen",
    convert: "Konvertieren",
    quality: "Qualität",
    uploadTitle: "Hochladen",
    dropzoneActive: "Loslassen, um Dateien oder Ordner abzulegen",
    dropzoneHintWithFiles: "Klicken, um weitere Dateien hinzuzufügen",
    downloadAll: "Alle herunterladen",
    clearFailed: "Fehlgeschlagene löschen",
    clearAll: "Alle löschen",
    tipsTitle: "Tipps",
    clearAllModalTitle: "Alle Dateien löschen?",
    clearAllModalDescription:
      "Dies entfernt alle Dateien, einschließlich konvertierter. Stellen Sie sicher, dass Sie alles heruntergeladen haben.",
    cancel: "Abbrechen",
    confirmClear: "Alle löschen",
    removeModalTitle: "Diese Datei entfernen?",
    removeModalDescription:
      'Dies entfernt "{name}" aus der Liste. Falls konvertiert, wird auch das Ergebnis gelöscht.',
    confirmRemove: "Entfernen",
    statusPending: "Bereit",
    statusQueued: "Wartend",
    statusConverting: "Konvertierung",
    statusDone: "Fertig",
    statusError: "Fehlgeschlagen",
    errorUnsupported: "Nicht unterstütztes Format",
    errorActuallyFormat: "Datei ist tatsächlich im {format}-Format",
    errorConversionFailed: "Konvertierung fehlgeschlagen",
  },
  fr: {
    chooseImages: "Choisir des images",
    chooseFolder: "Choisir un dossier",
    convert: "Convertir",
    quality: "Qualité",
    uploadTitle: "Télécharger",
    dropzoneActive: "Relâchez pour déposer des fichiers ou un dossier",
    dropzoneHintWithFiles: "Cliquez pour ajouter des fichiers",
    downloadAll: "Tout télécharger",
    clearFailed: "Effacer les échecs",
    clearAll: "Tout effacer",
    tipsTitle: "Conseils",
    clearAllModalTitle: "Effacer tous les fichiers ?",
    clearAllModalDescription:
      "Cela supprimera tous les fichiers, y compris ceux convertis. Assurez-vous d'avoir téléchargé ce dont vous avez besoin.",
    cancel: "Annuler",
    confirmClear: "Tout effacer",
    removeModalTitle: "Supprimer ce fichier ?",
    removeModalDescription:
      'Cela supprimera "{name}" de la liste. S\'il a été converti, le résultat sera également supprimé.',
    confirmRemove: "Supprimer",
    statusPending: "Prêt",
    statusQueued: "En attente",
    statusConverting: "Conversion",
    statusDone: "Terminé",
    statusError: "Échoué",
    errorUnsupported: "Format non pris en charge",
    errorActuallyFormat: "Le fichier est en réalité au format {format}",
    errorConversionFailed: "Échec de la conversion",
  },
  es: {
    chooseImages: "Elegir imágenes",
    chooseFolder: "Elegir carpeta",
    convert: "Convertir",
    quality: "Calidad",
    uploadTitle: "Subir",
    dropzoneActive: "Suelte para soltar archivos o carpeta",
    dropzoneHintWithFiles: "Haga clic para agregar más archivos",
    downloadAll: "Descargar todo",
    clearFailed: "Borrar fallidos",
    clearAll: "Borrar todo",
    tipsTitle: "Consejos",
    clearAllModalTitle: "¿Borrar todos los archivos?",
    clearAllModalDescription:
      "Esto eliminará todos los archivos, incluidos los convertidos. Asegúrese de haber descargado lo que necesita.",
    cancel: "Cancelar",
    confirmClear: "Borrar todo",
    removeModalTitle: "¿Eliminar este archivo?",
    removeModalDescription:
      'Esto eliminará "{name}" de la lista. Si se ha convertido, el resultado también se eliminará.',
    confirmRemove: "Eliminar",
    statusPending: "Listo",
    statusQueued: "En espera",
    statusConverting: "Convirtiendo",
    statusDone: "Hecho",
    statusError: "Fallido",
    errorUnsupported: "Formato no compatible",
    errorActuallyFormat: "El archivo es realmente de formato {format}",
    errorConversionFailed: "Error de conversión",
  },
  it: {
    chooseImages: "Scegli immagini",
    chooseFolder: "Scegli cartella",
    convert: "Converti",
    quality: "Qualità",
    uploadTitle: "Carica",
    dropzoneActive: "Rilascia per depositare file o cartella",
    dropzoneHintWithFiles: "Clicca per aggiungere altri file",
    downloadAll: "Scarica tutto",
    clearFailed: "Cancella falliti",
    clearAll: "Cancella tutto",
    tipsTitle: "Suggerimenti",
    clearAllModalTitle: "Cancellare tutti i file?",
    clearAllModalDescription:
      "Questo rimuoverà tutti i file, inclusi quelli convertiti. Assicurati di aver scaricato ciò di cui hai bisogno.",
    cancel: "Annulla",
    confirmClear: "Cancella tutto",
    removeModalTitle: "Rimuovere questo file?",
    removeModalDescription:
      'Questo rimuoverà "{name}" dall\'elenco. Se è stato convertito, anche il risultato verrà eliminato.',
    confirmRemove: "Rimuovi",
    statusPending: "Pronto",
    statusQueued: "In attesa",
    statusConverting: "Conversione",
    statusDone: "Completato",
    statusError: "Fallito",
    errorUnsupported: "Formato non supportato",
    errorActuallyFormat: "Il file è in realtà in formato {format}",
    errorConversionFailed: "Conversione non riuscita",
  },
  pt: {
    chooseImages: "Escolher imagens",
    chooseFolder: "Escolher pasta",
    convert: "Converter",
    quality: "Qualidade",
    uploadTitle: "Enviar",
    dropzoneActive: "Solte para depositar arquivos ou pasta",
    dropzoneHintWithFiles: "Clique para adicionar mais arquivos",
    downloadAll: "Baixar tudo",
    clearFailed: "Limpar falhas",
    clearAll: "Limpar tudo",
    tipsTitle: "Dicas",
    clearAllModalTitle: "Limpar todos os arquivos?",
    clearAllModalDescription:
      "Isso removerá todos os arquivos, incluindo os convertidos. Certifique-se de ter baixado o que precisa.",
    cancel: "Cancelar",
    confirmClear: "Limpar tudo",
    removeModalTitle: "Remover este arquivo?",
    removeModalDescription:
      'Isso removerá "{name}" da lista. Se foi convertido, o resultado também será excluído.',
    confirmRemove: "Remover",
    statusPending: "Pronto",
    statusQueued: "Aguardando",
    statusConverting: "Convertendo",
    statusDone: "Concluído",
    statusError: "Falhou",
    errorUnsupported: "Formato não suportado",
    errorActuallyFormat: "O arquivo é realmente no formato {format}",
    errorConversionFailed: "Falha na conversão",
  },
  ru: {
    chooseImages: "Выбрать изображения",
    chooseFolder: "Выбрать папку",
    convert: "Конвертировать",
    quality: "Качество",
    uploadTitle: "Загрузить",
    dropzoneActive: "Отпустите, чтобы сбросить файлы или папку",
    dropzoneHintWithFiles: "Нажмите, чтобы добавить файлы",
    downloadAll: "Скачать все",
    clearFailed: "Очистить ошибки",
    clearAll: "Очистить все",
    tipsTitle: "Подсказки",
    clearAllModalTitle: "Очистить все файлы?",
    clearAllModalDescription:
      "Это удалит все файлы, включая сконвертированные. Убедитесь, что вы скачали все необходимое.",
    cancel: "Отмена",
    confirmClear: "Очистить все",
    removeModalTitle: "Удалить этот файл?",
    removeModalDescription:
      'Это удалит "{name}" из списка. Если файл был сконвертирован, результат тоже будет удалён.',
    confirmRemove: "Удалить",
    statusPending: "Готово",
    statusQueued: "В очереди",
    statusConverting: "Конвертация",
    statusDone: "Готово",
    statusError: "Ошибка",
    errorUnsupported: "Неподдерживаемый формат",
    errorActuallyFormat: "Файл на самом деле в формате {format}",
    errorConversionFailed: "Ошибка конвертации",
  },
  hi: {
    chooseImages: "छवियां चुनें",
    chooseFolder: "फोल्डर चुनें",
    convert: "कन्वर्ट करें",
    quality: "गुणवत्ता",
    uploadTitle: "अपलोड करें",
    dropzoneActive: "फाइलें या फोल्डर ड्रॉप करने के लिए छोड़ें",
    dropzoneHintWithFiles: "और फाइलें जोड़ने के लिए क्लिक करें",
    downloadAll: "सभी डाउनलोड करें",
    clearFailed: "विफल आइटम साफ़ करें",
    clearAll: "सभी साफ़ करें",
    tipsTitle: "टिप्स",
    clearAllModalTitle: "सभी फाइलें साफ़ करें?",
    clearAllModalDescription:
      "यह सभी फाइलें हटा देगा, जिसमें कन्वर्ट की गई फाइलें भी शामिल हैं। सुनिश्चित करें कि आपने जो चाहिए वह डाउनलोड कर लिया है।",
    cancel: "रद्द करें",
    confirmClear: "सभी साफ़ करें",
    removeModalTitle: "यह फाइल हटाएं?",
    removeModalDescription:
      'यह "{name}" को सूची से हटा देगा। यदि यह कन्वर्ट हो चुकी है, तो परिणाम भी हटा दिया जाएगा।',
    confirmRemove: "हटाएं",
    statusPending: "तैयार",
    statusQueued: "प्रतीक्षा में",
    statusConverting: "कन्वर्ट हो रहा है",
    statusDone: "हो गया",
    statusError: "विफल",
    errorUnsupported: "असमर्थित प्रारूप",
    errorActuallyFormat: "फाइल वास्तव में {format} प्रारूप में है",
    errorConversionFailed: "कन्वर्ट विफल",
  },
}

// 工具特定的文案(需要为每个工具单独定义)
const toolSpecific = {
  "zh-Hans": {
    jpgToPng: {
      qualityHint: "PNG 为无损格式 — 质量设置不适用",
      dropzoneTitle: "拖放图片文件或文件夹到此处",
      dropzoneHint: "点击浏览 — 支持 .jpg, .jpeg, .png, .webp",
      filesAdded: "已添加 {count} 个图片文件",
      fileAdded: "已添加 1 个图片文件",
      noHeicFound:
        "未找到图片文件，请选择 .jpg、.jpeg、.png 或 .webp 格式的图片。",
      pendingCount: "{count} 个待转换",
      doneCount: "{count} 个已完成",
      failedCount: "{count} 个失败",
      queuedCount: "{count} 个等待中",
      convertingCount: "{count} 个转换中",
    },
    jpgToWebp: {
      qualityHint: "建议至少 50% 以避免严重失真",
      dropzoneTitle: "拖放图片文件或文件夹到此处",
      dropzoneHint: "点击浏览 — 支持 .jpg, .jpeg, .png, .webp",
      filesAdded: "已添加 {count} 个图片文件",
      fileAdded: "已添加 1 个图片文件",
      noHeicFound:
        "未找到图片文件，请选择 .jpg、.jpeg、.png 或 .webp 格式的图片。",
      pendingCount: "{count} 个待转换",
      doneCount: "{count} 个已完成",
      failedCount: "{count} 个失败",
      queuedCount: "{count} 个等待中",
      convertingCount: "{count} 个转换中",
    },
    jpgToIco: {
      qualityHint: "ICO 为无损格式 — 质量设置不适用",
      dropzoneTitle: "拖放图片文件或文件夹到此处",
      dropzoneHint: "点击浏览 — 支持 .jpg, .jpeg, .png, .webp",
      filesAdded: "已添加 {count} 个图片文件",
      fileAdded: "已添加 1 个图片文件",
      noHeicFound:
        "未找到图片文件，请选择 .jpg、.jpeg、.png 或 .webp 格式的图片。",
      pendingCount: "{count} 个待转换",
      doneCount: "{count} 个已完成",
      failedCount: "{count} 个失败",
      queuedCount: "{count} 个等待中",
      convertingCount: "{count} 个转换中",
    },
  },
  "zh-Hant": {
    jpgToPng: {
      qualityHint: "PNG 為無損格式 — 品質設定不適用",
      dropzoneTitle: "拖放圖片檔案或資料夾到此處",
      dropzoneHint: "點擊瀏覽 — 支援 .jpg, .jpeg, .png, .webp",
      filesAdded: "已添加 {count} 個圖片檔案",
      fileAdded: "已添加 1 個圖片檔案",
      noHeicFound:
        "未找到圖片檔案，請選擇 .jpg、.jpeg、.png 或 .webp 格式的圖片。",
      pendingCount: "{count} 個待轉換",
      doneCount: "{count} 個已完成",
      failedCount: "{count} 個失敗",
      queuedCount: "{count} 個等待中",
      convertingCount: "{count} 個轉換中",
    },
    jpgToWebp: {
      qualityHint: "建議至少 50% 以避免嚴重失真",
      dropzoneTitle: "拖放圖片檔案或資料夾到此處",
      dropzoneHint: "點擊瀏覽 — 支援 .jpg, .jpeg, .png, .webp",
      filesAdded: "已添加 {count} 個圖片檔案",
      fileAdded: "已添加 1 個圖片檔案",
      noHeicFound:
        "未找到圖片檔案，請選擇 .jpg、.jpeg、.png 或 .webp 格式的圖片。",
      pendingCount: "{count} 個待轉換",
      doneCount: "{count} 個已完成",
      failedCount: "{count} 個失敗",
      queuedCount: "{count} 個等待中",
      convertingCount: "{count} 個轉換中",
    },
    jpgToIco: {
      qualityHint: "ICO 為無損格式 — 品質設定不適用",
      dropzoneTitle: "拖放圖片檔案或資料夾到此處",
      dropzoneHint: "點擊瀏覽 — 支援 .jpg, .jpeg, .png, .webp",
      filesAdded: "已添加 {count} 個圖片檔案",
      fileAdded: "已添加 1 個圖片檔案",
      noHeicFound:
        "未找到圖片檔案，請選擇 .jpg、.jpeg、.png 或 .webp 格式的圖片。",
      pendingCount: "{count} 個待轉換",
      doneCount: "{count} 個已完成",
      failedCount: "{count} 個失敗",
      queuedCount: "{count} 個等待中",
      convertingCount: "{count} 個轉換中",
    },
  },
  ja: {
    jpgToPng: {
      qualityHint: "PNG は非可逆圧縮ではありません — 品質設定は無効です",
      dropzoneTitle: "画像ファイルまたはフォルダをここにドロップ",
      dropzoneHint: "クリックして参照 — .jpg, .jpeg, .png, .webp に対応",
      filesAdded: "{count} 個の画像ファイルを追加しました",
      fileAdded: "1 個の画像ファイルを追加しました",
      noHeicFound:
        "画像ファイルが見つかりません。.jpg、.jpeg、.png、.webp 形式のファイルを選択してください。",
      pendingCount: "{count} 個の変換待ち",
      doneCount: "{count} 個の完了",
      failedCount: "{count} 個の失敗",
      queuedCount: "{count} 個の待機中",
      convertingCount: "{count} 個の変換中",
    },
    jpgToWebp: {
      qualityHint: "50% 以上を推奨 — ひどい劣化を避けるため",
      dropzoneTitle: "画像ファイルまたはフォルダをここにドロップ",
      dropzoneHint: "クリックして参照 — .jpg, .jpeg, .png, .webp に対応",
      filesAdded: "{count} 個の画像ファイルを追加しました",
      fileAdded: "1 個の画像ファイルを追加しました",
      noHeicFound:
        "画像ファイルが見つかりません。.jpg、.jpeg、.png、.webp 形式のファイルを選択してください。",
      pendingCount: "{count} 個の変換待ち",
      doneCount: "{count} 個の完了",
      failedCount: "{count} 個の失敗",
      queuedCount: "{count} 個の待機中",
      convertingCount: "{count} 個の変換中",
    },
    jpgToIco: {
      qualityHint: "ICO は非可逆圧縮ではありません — 品質設定は無効です",
      dropzoneTitle: "画像ファイルまたはフォルダをここにドロップ",
      dropzoneHint: "クリックして参照 — .jpg, .jpeg, .png, .webp に対応",
      filesAdded: "{count} 個の画像ファイルを追加しました",
      fileAdded: "1 個の画像ファイルを追加しました",
      noHeicFound:
        "画像ファイルが見つかりません。.jpg、.jpeg、.png、.webp 形式のファイルを選択してください。",
      pendingCount: "{count} 個の変換待ち",
      doneCount: "{count} 個の完了",
      failedCount: "{count} 個の失敗",
      queuedCount: "{count} 個の待機中",
      convertingCount: "{count} 個の変換中",
    },
  },
  ko: {
    jpgToPng: {
      qualityHint: "PNG는 무손실 형식 — 품질 설정이 적용되지 않습니다",
      dropzoneTitle: "이미지 파일 또는 평더를 여기에 드롭하세요",
      dropzoneHint: "클릭하여 찾아보기 — .jpg, .jpeg, .png, .webp 지원",
      filesAdded: "{count}개의 이미지 파일이 추가되었습니다",
      fileAdded: "1개의 이미지 파일이 추가되었습니다",
      noHeicFound:
        "이미지 파일을 찾을 수 없습니다. .jpg, .jpeg, .png, .webp 형식의 파일을 선택하세요.",
      pendingCount: "{count}개 변환 대기",
      doneCount: "{count}개 완료",
      failedCount: "{count}개 실패",
      queuedCount: "{count}개 대기 중",
      convertingCount: "{count}개 변환 중",
    },
    jpgToWebp: {
      qualityHint: "50% 이상 권장 — 심각한 손상을 피하기 위해",
      dropzoneTitle: "이미지 파일 또는 평더를 여기에 드롭하세요",
      dropzoneHint: "클릭하여 찾아보기 — .jpg, .jpeg, .png, .webp 지원",
      filesAdded: "{count}개의 이미지 파일이 추가되었습니다",
      fileAdded: "1개의 이미지 파일이 추가되었습니다",
      noHeicFound:
        "이미지 파일을 찾을 수 없습니다. .jpg, .jpeg, .png, .webp 형식의 파일을 선택하세요.",
      pendingCount: "{count}개 변환 대기",
      doneCount: "{count}개 완료",
      failedCount: "{count}개 실패",
      queuedCount: "{count}개 대기 중",
      convertingCount: "{count}개 변환 중",
    },
    jpgToIco: {
      qualityHint: "ICO는 무손실 형식 — 품질 설정이 적용되지 않습니다",
      dropzoneTitle: "이미지 파일 또는 평더를 여기에 드롭하세요",
      dropzoneHint: "클릭하여 찾아보기 — .jpg, .jpeg, .png, .webp 지원",
      filesAdded: "{count}개의 이미지 파일이 추가되었습니다",
      fileAdded: "1개의 이미지 파일이 추가되었습니다",
      noHeicFound:
        "이미지 파일을 찾을 수 없습니다. .jpg, .jpeg, .png, .webp 형식의 파일을 선택하세요.",
      pendingCount: "{count}개 변환 대기",
      doneCount: "{count}개 완료",
      failedCount: "{count}개 실패",
      queuedCount: "{count}개 대기 중",
      convertingCount: "{count}개 변환 중",
    },
  },
  de: {
    jpgToPng: {
      qualityHint: "PNG ist verlustfrei — Qualitätseinstellung nicht anwendbar",
      dropzoneTitle: "Bilddateien oder Ordner hier ablegen",
      dropzoneHint:
        "Klicken zum Durchsuchen — unterstützt .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} Bilddateien hinzugefügt",
      fileAdded: "1 Bilddatei hinzugefügt",
      noHeicFound:
        "Keine Bilddateien gefunden. Bitte wählen Sie Dateien mit der Erweiterung .jpg, .jpeg, .png oder .webp.",
      pendingCount: "{count} bereit",
      doneCount: "{count} erledigt",
      failedCount: "{count} fehlgeschlagen",
      queuedCount: "{count} wartend",
      convertingCount: "{count} konvertieren",
    },
    jpgToWebp: {
      qualityHint:
        "Mindestens 50% empfohlen — um starke Artefakte zu vermeiden",
      dropzoneTitle: "Bilddateien oder Ordner hier ablegen",
      dropzoneHint:
        "Klicken zum Durchsuchen — unterstützt .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} Bilddateien hinzugefügt",
      fileAdded: "1 Bilddatei hinzugefügt",
      noHeicFound:
        "Keine Bilddateien gefunden. Bitte wählen Sie Dateien mit der Erweiterung .jpg, .jpeg, .png oder .webp.",
      pendingCount: "{count} bereit",
      doneCount: "{count} erledigt",
      failedCount: "{count} fehlgeschlagen",
      queuedCount: "{count} wartend",
      convertingCount: "{count} konvertieren",
    },
    jpgToIco: {
      qualityHint: "ICO ist verlustfrei — Qualitätseinstellung nicht anwendbar",
      dropzoneTitle: "Bilddateien oder Ordner hier ablegen",
      dropzoneHint:
        "Klicken zum Durchsuchen — unterstützt .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} Bilddateien hinzugefügt",
      fileAdded: "1 Bilddatei hinzugefügt",
      noHeicFound:
        "Keine Bilddateien gefunden. Bitte wählen Sie Dateien mit der Erweiterung .jpg, .jpeg, .png oder .webp.",
      pendingCount: "{count} bereit",
      doneCount: "{count} erledigt",
      failedCount: "{count} fehlgeschlagen",
      queuedCount: "{count} wartend",
      convertingCount: "{count} konvertieren",
    },
  },
  fr: {
    jpgToPng: {
      qualityHint: "PNG est sans perte — réglage de qualité non applicable",
      dropzoneTitle: "Déposez des fichiers image ou un dossier ici",
      dropzoneHint:
        "Cliquez pour parcourir — prend en charge .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} fichiers image ajoutés",
      fileAdded: "1 fichier image ajouté",
      noHeicFound:
        "Aucun fichier image trouvé. Veuillez sélectionner des fichiers avec l'extension .jpg, .jpeg, .png ou .webp.",
      pendingCount: "{count} prêts",
      doneCount: "{count} terminés",
      failedCount: "{count} échoués",
      queuedCount: "{count} en attente",
      convertingCount: "{count} en cours de conversion",
    },
    jpgToWebp: {
      qualityHint: "50% minimum recommandé — pour éviter les artefacts sévères",
      dropzoneTitle: "Déposez des fichiers image ou un dossier ici",
      dropzoneHint:
        "Cliquez pour parcourir — prend en charge .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} fichiers image ajoutés",
      fileAdded: "1 fichier image ajouté",
      noHeicFound:
        "Aucun fichier image trouvé. Veuillez sélectionner des fichiers avec l'extension .jpg, .jpeg, .png ou .webp.",
      pendingCount: "{count} prêts",
      doneCount: "{count} terminés",
      failedCount: "{count} échoués",
      queuedCount: "{count} en attente",
      convertingCount: "{count} en cours de conversion",
    },
    jpgToIco: {
      qualityHint: "ICO est sans perte — réglage de qualité non applicable",
      dropzoneTitle: "Déposez des fichiers image ou un dossier ici",
      dropzoneHint:
        "Cliquez pour parcourir — prend en charge .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} fichiers image ajoutés",
      fileAdded: "1 fichier image ajouté",
      noHeicFound:
        "Aucun fichier image trouvé. Veuillez sélectionner des fichiers avec l'extension .jpg, .jpeg, .png ou .webp.",
      pendingCount: "{count} prêts",
      doneCount: "{count} terminés",
      failedCount: "{count} échoués",
      queuedCount: "{count} en attente",
      convertingCount: "{count} en cours de conversion",
    },
  },
  es: {
    jpgToPng: {
      qualityHint: "PNG es sin pérdida — la configuración de calidad no aplica",
      dropzoneTitle: "Suelte archivos de imagen o carpeta aquí",
      dropzoneHint: "Haga clic para explorar — admite .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} archivos de imagen añadidos",
      fileAdded: "1 archivo de imagen añadido",
      noHeicFound:
        "No se encontraron archivos de imagen. Seleccione archivos con extensión .jpg, .jpeg, .png o .webp.",
      pendingCount: "{count} listos",
      doneCount: "{count} hechos",
      failedCount: "{count} fallidos",
      queuedCount: "{count} en espera",
      convertingCount: "{count} convirtiendo",
    },
    jpgToWebp: {
      qualityHint: "Mínimo 50% recomendado — para evitar artefactos severos",
      dropzoneTitle: "Suelte archivos de imagen o carpeta aquí",
      dropzoneHint: "Haga clic para explorar — admite .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} archivos de imagen añadidos",
      fileAdded: "1 archivo de imagen añadido",
      noHeicFound:
        "No se encontraron archivos de imagen. Seleccione archivos con extensión .jpg, .jpeg, .png o .webp.",
      pendingCount: "{count} listos",
      doneCount: "{count} hechos",
      failedCount: "{count} fallidos",
      queuedCount: "{count} en espera",
      convertingCount: "{count} convirtiendo",
    },
    jpgToIco: {
      qualityHint: "ICO es sin pérdida — la configuración de calidad no aplica",
      dropzoneTitle: "Suelte archivos de imagen o carpeta aquí",
      dropzoneHint: "Haga clic para explorar — admite .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} archivos de imagen añadidos",
      fileAdded: "1 archivo de imagen añadido",
      noHeicFound:
        "No se encontraron archivos de imagen. Seleccione archivos con extensión .jpg, .jpeg, .png o .webp.",
      pendingCount: "{count} listos",
      doneCount: "{count} hechos",
      failedCount: "{count} fallidos",
      queuedCount: "{count} en espera",
      convertingCount: "{count} convirtiendo",
    },
  },
  it: {
    jpgToPng: {
      qualityHint: "PNG è senza perdita — impostazione qualità non applicabile",
      dropzoneTitle: "Rilascia file immagine o cartella qui",
      dropzoneHint: "Clicca per sfogliare — supporta .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} file immagine aggiunti",
      fileAdded: "1 file immagine aggiunto",
      noHeicFound:
        "Nessun file immagine trovato. Seleziona file con estensione .jpg, .jpeg, .png o .webp.",
      pendingCount: "{count} pronti",
      doneCount: "{count} completati",
      failedCount: "{count} falliti",
      queuedCount: "{count} in attesa",
      convertingCount: "{count} in conversione",
    },
    jpgToWebp: {
      qualityHint: "Minimo 50% consigliato — per evitare artefatti gravi",
      dropzoneTitle: "Rilascia file immagine o cartella qui",
      dropzoneHint: "Clicca per sfogliare — supporta .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} file immagine aggiunti",
      fileAdded: "1 file immagine aggiunto",
      noHeicFound:
        "Nessun file immagine trovato. Seleziona file con estensione .jpg, .jpeg, .png o .webp.",
      pendingCount: "{count} pronti",
      doneCount: "{count} completati",
      failedCount: "{count} falliti",
      queuedCount: "{count} in attesa",
      convertingCount: "{count} in conversione",
    },
    jpgToIco: {
      qualityHint: "ICO è senza perdita — impostazione qualità non applicabile",
      dropzoneTitle: "Rilascia file immagine o cartella qui",
      dropzoneHint: "Clicca per sfogliare — supporta .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} file immagine aggiunti",
      fileAdded: "1 file immagine aggiunto",
      noHeicFound:
        "Nessun file immagine trovato. Seleziona file con estensione .jpg, .jpeg, .png o .webp.",
      pendingCount: "{count} pronti",
      doneCount: "{count} completati",
      failedCount: "{count} falliti",
      queuedCount: "{count} in attesa",
      convertingCount: "{count} in conversione",
    },
  },
  pt: {
    jpgToPng: {
      qualityHint: "PNG é sem perda — configuração de qualidade não se aplica",
      dropzoneTitle: "Solte arquivos de imagem ou pasta aqui",
      dropzoneHint: "Clique para procurar — suporta .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} arquivos de imagem adicionados",
      fileAdded: "1 arquivo de imagem adicionado",
      noHeicFound:
        "Nenhum arquivo de imagem encontrado. Selecione arquivos com extensão .jpg, .jpeg, .png ou .webp.",
      pendingCount: "{count} prontos",
      doneCount: "{count} concluídos",
      failedCount: "{count} falharam",
      queuedCount: "{count} aguardando",
      convertingCount: "{count} convertendo",
    },
    jpgToWebp: {
      qualityHint: "Mínimo 50% recomendado — para evitar artefatos severos",
      dropzoneTitle: "Solte arquivos de imagem ou pasta aqui",
      dropzoneHint: "Clique para procurar — suporta .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} arquivos de imagem adicionados",
      fileAdded: "1 arquivo de imagem adicionado",
      noHeicFound:
        "Nenhum arquivo de imagem encontrado. Selecione arquivos com extensão .jpg, .jpeg, .png ou .webp.",
      pendingCount: "{count} prontos",
      doneCount: "{count} concluídos",
      failedCount: "{count} falharam",
      queuedCount: "{count} aguardando",
      convertingCount: "{count} convertendo",
    },
    jpgToIco: {
      qualityHint: "ICO é sem perda — configuração de qualidade não se aplica",
      dropzoneTitle: "Solte arquivos de imagem ou pasta aqui",
      dropzoneHint: "Clique para procurar — suporta .jpg, .jpeg, .png, .webp",
      filesAdded: "{count} arquivos de imagem adicionados",
      fileAdded: "1 arquivo de imagem adicionado",
      noHeicFound:
        "Nenhum arquivo de imagem encontrado. Selecione arquivos com extensão .jpg, .jpeg, .png ou .webp.",
      pendingCount: "{count} prontos",
      doneCount: "{count} concluídos",
      failedCount: "{count} falharam",
      queuedCount: "{count} aguardando",
      convertingCount: "{count} convertendo",
    },
  },
  ru: {
    jpgToPng: {
      qualityHint: "PNG без потерь — настройка качества не применяется",
      dropzoneTitle: "Перетащите файлы изображений или папку сюда",
      dropzoneHint:
        "Нажмите для просмотра — поддерживает .jpg, .jpeg, .png, .webp",
      filesAdded: "Добавлено {count} файлов изображений",
      fileAdded: "Добавлен 1 файл изображения",
      noHeicFound:
        "Файлы изображений не найдены. Выберите файлы с расширением .jpg, .jpeg, .png или .webp.",
      pendingCount: "{count} готово",
      doneCount: "{count} завершено",
      failedCount: "{count} не удалось",
      queuedCount: "{count} в очереди",
      convertingCount: "{count} конвертируется",
    },
    jpgToWebp: {
      qualityHint:
        "Минимум 50% рекомендуется — чтобы избежать сильных артефактов",
      dropzoneTitle: "Перетащите файлы изображений или папку сюда",
      dropzoneHint:
        "Нажмите для просмотра — поддерживает .jpg, .jpeg, .png, .webp",
      filesAdded: "Добавлено {count} файлов изображений",
      fileAdded: "Добавлен 1 файл изображения",
      noHeicFound:
        "Файлы изображений не найдены. Выберите файлы с расширением .jpg, .jpeg, .png или .webp.",
      pendingCount: "{count} готово",
      doneCount: "{count} завершено",
      failedCount: "{count} не удалось",
      queuedCount: "{count} в очереди",
      convertingCount: "{count} конвертируется",
    },
    jpgToIco: {
      qualityHint: "ICO без потерь — настройка качества не применяется",
      dropzoneTitle: "Перетащите файлы изображений или папку сюда",
      dropzoneHint:
        "Нажмите для просмотра — поддерживает .jpg, .jpeg, .png, .webp",
      filesAdded: "Добавлено {count} файлов изображений",
      fileAdded: "Добавлен 1 файл изображения",
      noHeicFound:
        "Файлы изображений не найдены. Выберите файлы с расширением .jpg, .jpeg, .png или .webp.",
      pendingCount: "{count} готово",
      doneCount: "{count} завершено",
      failedCount: "{count} не удалось",
      queuedCount: "{count} в очереди",
      convertingCount: "{count} конвертируется",
    },
  },
  hi: {
    jpgToPng: {
      qualityHint: "PNG लॉसलेस है — गुणवत्ता सेटिंग लागू नहीं होती",
      dropzoneTitle: "यहां छवि फाइलें या फोल्डर ड्रॉप करें",
      dropzoneHint:
        "ब्राउज़ करने के लिए क्लिक करें — .jpg, .jpeg, .png, .webp समर्थित",
      filesAdded: "{count} छवि फाइलें जोड़ी गईं",
      fileAdded: "1 छवि फाइल जोड़ी गई",
      noHeicFound:
        "कोई छवि फाइल नहीं मिली। कृपया .jpg, .jpeg, .png या .webp एक्सटेंशन वाली फाइलें चुनें।",
      pendingCount: "{count} तैयार",
      doneCount: "{count} पूर्ण",
      failedCount: "{count} विफल",
      queuedCount: "{count} कतार में",
      convertingCount: "{count} कन्वर्ट हो रहा है",
    },
    jpgToWebp: {
      qualityHint: "कम से कम 50% अनुशंसित — गंभीर आर्टिफैक्ट से बचने के लिए",
      dropzoneTitle: "यहां छवि फाइलें या फोल्डर ड्रॉप करें",
      dropzoneHint:
        "ब्राउज़ करने के लिए क्लिक करें — .jpg, .jpeg, .png, .webp समर्थित",
      filesAdded: "{count} छवि फाइलें जोड़ी गईं",
      fileAdded: "1 छवि फाइल जोड़ी गई",
      noHeicFound:
        "कोई छवि फाइल नहीं मिली। कृपया .jpg, .jpeg, .png या .webp एक्सटेंशन वाली फाइलें चुनें।",
      pendingCount: "{count} तैयार",
      doneCount: "{count} पूर्ण",
      failedCount: "{count} विफल",
      queuedCount: "{count} कतार में",
      convertingCount: "{count} कन्वर्ट हो रहा है",
    },
    jpgToIco: {
      qualityHint: "ICO लॉसलेस है — गुणवत्ता सेटिंग लागू नहीं होती",
      dropzoneTitle: "यहां छवि फाइलें या फोल्डर ड्रॉप करें",
      dropzoneHint:
        "ब्राउज़ करने के लिए क्लिक करें — .jpg, .jpeg, .png, .webp समर्थित",
      filesAdded: "{count} छवि फाइलें जोड़ी गईं",
      fileAdded: "1 छवि फाइल जोड़ी गई",
      noHeicFound:
        "कोई छवि फाइल नहीं मिली। कृपया .jpg, .jpeg, .png या .webp एक्सटेंशन वाली फाइलें चुनें।",
      pendingCount: "{count} तैयार",
      doneCount: "{count} पूर्ण",
      failedCount: "{count} विफल",
      queuedCount: "{count} कतार में",
      convertingCount: "{count} कन्वर्ट हो रहा है",
    },
  },
}

// sidebar 翻译
const sidebarTranslations = {
  "zh-Hans": {
    jpgToPng: "批量 JPG 转 PNG",
    jpgToPngDesc: "在浏览器中将 JPG 转换为透明 PNG",
    jpgToWebp: "批量 JPG 转 WebP",
    jpgToWebpDesc: "在浏览器中将 JPG 转换为更小的 WebP",
    jpgToIco: "批量 JPG 转 ICO",
    jpgToIcoDesc: "在浏览器中将 JPG 转换为 Windows ICO 图标",
  },
  "zh-Hant": {
    jpgToPng: "批量 JPG 轉 PNG",
    jpgToPngDesc: "在瀏覽器中將 JPG 轉換為透明 PNG",
    jpgToWebp: "批量 JPG 轉 WebP",
    jpgToWebpDesc: "在瀏覽器中將 JPG 轉換為更小的 WebP",
    jpgToIco: "批量 JPG 轉 ICO",
    jpgToIcoDesc: "在瀏覽器中將 JPG 轉換為 Windows ICO 圖示",
  },
  ja: {
    jpgToPng: "JPG から PNG へ一括変換",
    jpgToPngDesc: "ブラウザで JPG を透過 PNG に変換",
    jpgToWebp: "JPG から WebP へ一括変換",
    jpgToWebpDesc: "ブラウザで JPG をより小さな WebP に変換",
    jpgToIco: "JPG から ICO へ一括変換",
    jpgToIcoDesc: "ブラウザで JPG を Windows ICO アイコンに変換",
  },
  ko: {
    jpgToPng: "JPG를 PNG로 일괄 변환",
    jpgToPngDesc: "브라우저에서 JPG를 투명 PNG로 변환",
    jpgToWebp: "JPG를 WebP로 일괄 변환",
    jpgToWebpDesc: "브라우저에서 JPG를 더 작은 WebP로 변환",
    jpgToIco: "JPG를 ICO로 일괄 변환",
    jpgToIcoDesc: "브라우저에서 JPG를 Windows ICO 아이콘으로 변환",
  },
  de: {
    jpgToPng: "JPG zu PNG stapelweise konvertieren",
    jpgToPngDesc: "Konvertieren Sie JPG zu transparentem PNG im Browser",
    jpgToWebp: "JPG zu WebP stapelweise konvertieren",
    jpgToWebpDesc: "Konvertieren Sie JPG zu kleinerem WebP im Browser",
    jpgToIco: "JPG zu ICO stapelweise konvertieren",
    jpgToIcoDesc: "Konvertieren Sie JPG zu Windows ICO-Symbolen im Browser",
  },
  fr: {
    jpgToPng: "Convertir JPG en PNG par lots",
    jpgToPngDesc: "Convertissez JPG en PNG transparent dans le navigateur",
    jpgToWebp: "Convertir JPG en WebP par lots",
    jpgToWebpDesc: "Convertissez JPG en WebP plus petit dans le navigateur",
    jpgToIco: "Convertir JPG en ICO par lots",
    jpgToIcoDesc: "Convertissez JPG en icônes ICO Windows dans le navigateur",
  },
  es: {
    jpgToPng: "Convertir JPG a PNG en lotes",
    jpgToPngDesc: "Convierta JPG a PNG transparente en el navegador",
    jpgToWebp: "Convertir JPG a WebP en lotes",
    jpgToWebpDesc: "Convierta JPG a WebP más pequeño en el navegador",
    jpgToIco: "Convertir JPG a ICO en lotes",
    jpgToIcoDesc: "Convierta JPG a iconos ICO de Windows en el navegador",
  },
  it: {
    jpgToPng: "Converti JPG in PNG in batch",
    jpgToPngDesc: "Converti JPG in PNG trasparente nel browser",
    jpgToWebp: "Converti JPG in WebP in batch",
    jpgToWebpDesc: "Converti JPG in WebP più piccolo nel browser",
    jpgToIco: "Converti JPG in ICO in batch",
    jpgToIcoDesc: "Converti JPG in icone ICO Windows nel browser",
  },
  pt: {
    jpgToPng: "Converter JPG para PNG em lote",
    jpgToPngDesc: "Converta JPG para PNG transparente no navegador",
    jpgToWebp: "Converter JPG para WebP em lote",
    jpgToWebpDesc: "Converta JPG para WebP menor no navegador",
    jpgToIco: "Converter JPG para ICO em lote",
    jpgToIcoDesc: "Converta JPG para ícones ICO do Windows no navegador",
  },
  ru: {
    jpgToPng: "Пакетное конвертирование JPG в PNG",
    jpgToPngDesc: "Конвертируйте JPG в прозрачный PNG в браузере",
    jpgToWebp: "Пакетное конвертирование JPG в WebP",
    jpgToWebpDesc: "Конвертируйте JPG в более компактный WebP в браузере",
    jpgToIco: "Пакетное конвертирование JPG в ICO",
    jpgToIcoDesc: "Конвертируйте JPG в ICO-иконки Windows в браузере",
  },
  hi: {
    jpgToPng: "JPG को PNG में बैच कन्वर्ट करें",
    jpgToPngDesc: "ब्राउज़र में JPG को पारदर्शी PNG में कन्वर्ट करें",
    jpgToWebp: "JPG को WebP में बैच कन्वर्ट करें",
    jpgToWebpDesc: "ब्राउज़र में JPG को छोटे WebP में कन्वर्ट करें",
    jpgToIco: "JPG को ICO में बैच कन्वर्ट करें",
    jpgToIcoDesc: "ब्राउज़र में JPG को Windows ICO आइकन में कन्वर्ट करें",
  },
}

// howTo 翻译
const howToTranslations = {
  "zh-Hans": {
    jpgToPng: {
      heading: "如何将 JPG 转换为 PNG",
      steps: [
        {
          title: "拖入图片文件",
          description:
            "从电脑拖入照片，或点击浏览。支持 JPG、PNG 和 WebP 文件。",
        },
        {
          title: "即时转换",
          description:
            "工具完全在您的浏览器中运行。无需上传，无需等待，没有服务器排队。",
        },
        {
          title: "下载 PNG",
          description:
            "下载 PNG — 无损压缩，透明通道完整保留。适合编辑、设计和存档。",
        },
      ],
    },
    jpgToWebp: {
      heading: "如何将 JPG 转换为 WebP",
      steps: [
        {
          title: "拖入图片文件",
          description:
            "从电脑拖入照片，或点击浏览。支持 JPG、PNG 和 WebP 文件。",
        },
        {
          title: "即时转换",
          description:
            "工具完全在您的浏览器中运行。无需上传，无需等待，没有服务器排队。",
        },
        {
          title: "下载 WebP",
          description:
            "下载 WebP — 同等画质下比 JPG 更小。非常适合网站和应用。",
        },
      ],
    },
    jpgToIco: {
      heading: "如何将 JPG 转换为 ICO",
      steps: [
        {
          title: "拖入图片文件",
          description:
            "从电脑拖入照片，或点击浏览。支持 JPG、PNG 和 WebP 文件。",
        },
        {
          title: "即时转换",
          description:
            "工具完全在您的浏览器中运行。无需上传，无需等待，没有服务器排队。",
        },
        {
          title: "下载 ICO",
          description:
            "下载 ICO — 多尺寸图标文件，适用于 Windows 和网站收藏夹图标。",
        },
      ],
    },
  },
  "zh-Hant": {
    jpgToPng: {
      heading: "如何將 JPG 轉換為 PNG",
      steps: [
        {
          title: "拖入圖片檔案",
          description:
            "從電腦拖入照片，或點擊瀏覽。支援 JPG、PNG 和 WebP 檔案。",
        },
        {
          title: "即時轉換",
          description:
            "工具完全在您的瀏覽器中運行。無需上傳，無需等待，沒有伺服器排隊。",
        },
        {
          title: "下載 PNG",
          description:
            "下載 PNG — 無損壓縮，透明通道完整保留。適合編輯、設計和存檔。",
        },
      ],
    },
    jpgToWebp: {
      heading: "如何將 JPG 轉換為 WebP",
      steps: [
        {
          title: "拖入圖片檔案",
          description:
            "從電腦拖入照片，或點擊瀏覽。支援 JPG、PNG 和 WebP 檔案。",
        },
        {
          title: "即時轉換",
          description:
            "工具完全在您的瀏覽器中運行。無需上傳，無需等待，沒有伺服器排隊。",
        },
        {
          title: "下載 WebP",
          description:
            "下載 WebP — 同等畫質下比 JPG 更小。非常適合網站和應用。",
        },
      ],
    },
    jpgToIco: {
      heading: "如何將 JPG 轉換為 ICO",
      steps: [
        {
          title: "拖入圖片檔案",
          description:
            "從電腦拖入照片，或點擊瀏覽。支援 JPG、PNG 和 WebP 檔案。",
        },
        {
          title: "即時轉換",
          description:
            "工具完全在您的瀏覽器中運行。無需上傳，無需等待，沒有伺服器排隊。",
        },
        {
          title: "下載 ICO",
          description:
            "下載 ICO — 多尺寸圖示檔案，適用於 Windows 和網站收藏夾圖示。",
        },
      ],
    },
  },
  ja: {
    jpgToPng: {
      heading: "JPG から PNG への変換方法",
      steps: [
        {
          title: "画像ファイルをドロップ",
          description:
            "コンピュータから写真をドラッグするか、クリックして参照してください。JPG、PNG、WebP ファイルを受け付けます。",
        },
        {
          title: "即座に変換",
          description:
            "このツールは完全にブラウザ内で動作します。アップロードなし、待機なし、サーバーキューなし。",
        },
        {
          title: "PNG をダウンロード",
          description:
            "PNG をダウンロード — 透過チャンネルを保持した無損失圧縮。編集、デザイン、アーカイブに最適です。",
        },
      ],
    },
    jpgToWebp: {
      heading: "JPG から WebP への変換方法",
      steps: [
        {
          title: "画像ファイルをドロップ",
          description:
            "コンピュータから写真をドラッグするか、クリックして参照してください。JPG、PNG、WebP ファイルを受け付けます。",
        },
        {
          title: "即座に変換",
          description:
            "このツールは完全にブラウザ内で動作します。アップロードなし、待機なし、サーバーキューなし。",
        },
        {
          title: "WebP をダウンロード",
          description:
            "WebP をダウンロード — 同等品質で JPG より小さい。ウェブサイトやアプリに最適です。",
        },
      ],
    },
    jpgToIco: {
      heading: "JPG から ICO への変換方法",
      steps: [
        {
          title: "画像ファイルをドロップ",
          description:
            "コンピュータから写真をドラッグするか、クリックして参照してください。JPG、PNG、WebP ファイルを受け付けます。",
        },
        {
          title: "即座に変換",
          description:
            "このツールは完全にブラウザ内で動作します。アップロードなし、待機なし、サーバーキューなし。",
        },
        {
          title: "ICO をダウンロード",
          description:
            "ICO をダウンロード — Windows とファビコン用のマルチサイズ アイコン ファイル。",
        },
      ],
    },
  },
  ko: {
    jpgToPng: {
      heading: "JPG를 PNG로 변환하는 방법",
      steps: [
        {
          title: "이미지 파일을 드롭하세요",
          description:
            "컴퓨터에서 사진을 드래그하거나 클릭하여 찾아보세요. JPG, PNG, WebP 파일을 지원합니다.",
        },
        {
          title: "즉시 변환",
          description:
            "도구는 완전히 브라우저 내에서 실행됩니다. 업로드 없음, 대기 없음, 서버 대기열 없음.",
        },
        {
          title: "PNG 다운로드",
          description:
            "PNG 다운로드 — 투명도가 보존된 무손실 압축. 편집, 디자인 및 보관에 이상적입니다.",
        },
      ],
    },
    jpgToWebp: {
      heading: "JPG를 WebP로 변환하는 방법",
      steps: [
        {
          title: "이미지 파일을 드롭하세요",
          description:
            "컴퓨터에서 사진을 드래그하거나 클릭하여 찾아보세요. JPG, PNG, WebP 파일을 지원합니다.",
        },
        {
          title: "즉시 변환",
          description:
            "도구는 완전히 브라우저 내에서 실행됩니다. 업로드 없음, 대기 없음, 서버 대기열 없음.",
        },
        {
          title: "WebP 다운로드",
          description:
            "WebP 다운로드 — 동일한 품질에서 JPG보다 작습니다. 웹사이트와 앱에 완벽합니다.",
        },
      ],
    },
    jpgToIco: {
      heading: "JPG를 ICO로 변환하는 방법",
      steps: [
        {
          title: "이미지 파일을 드롭하세요",
          description:
            "컴퓨터에서 사진을 드래그하거나 클릭하여 찾아보세요. JPG, PNG, WebP 파일을 지원합니다.",
        },
        {
          title: "즉시 변환",
          description:
            "도구는 완전히 브라우저 내에서 실행됩니다. 업로드 없음, 대기 없음, 서버 대기열 없음.",
        },
        {
          title: "ICO 다운로드",
          description:
            "ICO 다운로드 — Windows 및 파비콘용 다중 크기 아이콘 파일.",
        },
      ],
    },
  },
  de: {
    jpgToPng: {
      heading: "Wie man JPG in PNG konvertiert",
      steps: [
        {
          title: "Bilddateien ablegen",
          description:
            "Ziehen Sie Fotos von Ihrem Computer oder klicken Sie zum Durchsuchen. Wir akzeptieren JPG-, PNG- und WebP-Dateien.",
        },
        {
          title: "Sofort konvertieren",
          description:
            "Das Tool läuft vollständig in Ihrem Browser. Keine Uploads, kein Warten, keine Server-Warteschlange.",
        },
        {
          title: "PNG herunterladen",
          description:
            "Laden Sie PNG herunter — verlustfrei mit erhaltener Transparenz. Ideal für Bearbeitung, Design und Archivierung.",
        },
      ],
    },
    jpgToWebp: {
      heading: "Wie man JPG in WebP konvertiert",
      steps: [
        {
          title: "Bilddateien ablegen",
          description:
            "Ziehen Sie Fotos von Ihrem Computer oder klicken Sie zum Durchsuchen. Wir akzeptieren JPG-, PNG- und WebP-Dateien.",
        },
        {
          title: "Sofort konvertieren",
          description:
            "Das Tool läuft vollständig in Ihrem Browser. Keine Uploads, kein Warten, keine Server-Warteschlange.",
        },
        {
          title: "WebP herunterladen",
          description:
            "Laden Sie WebP herunter — bei gleicher Qualität kleiner als JPG. Perfekt für Websites und Apps.",
        },
      ],
    },
    jpgToIco: {
      heading: "Wie man JPG in ICO konvertiert",
      steps: [
        {
          title: "Bilddateien ablegen",
          description:
            "Ziehen Sie Fotos von Ihrem Computer oder klicken Sie zum Durchsuchen. Wir akzeptieren JPG-, PNG- und WebP-Dateien.",
        },
        {
          title: "Sofort konvertieren",
          description:
            "Das Tool läuft vollständig in Ihrem Browser. Keine Uploads, kein Warten, keine Server-Warteschlange.",
        },
        {
          title: "ICO herunterladen",
          description:
            "Laden Sie ICO herunter — Mehrgrößen-Symboldateien für Windows und Favicons.",
        },
      ],
    },
  },
  fr: {
    jpgToPng: {
      heading: "Comment convertir JPG en PNG",
      steps: [
        {
          title: "Déposez vos fichiers image",
          description:
            "Faites glisser des photos depuis votre ordinateur ou cliquez pour parcourir. Nous acceptons les fichiers JPG, PNG et WebP.",
        },
        {
          title: "Convertir instantanément",
          description:
            "L'outil fonctionne entièrement dans votre navigateur. Pas de téléchargements, pas d'attente, pas de file d'attente serveur.",
        },
        {
          title: "Télécharger PNG",
          description:
            "Téléchargez PNG — sans perte avec transparence préservée. Idéal pour l'édition, le design et l'archivage.",
        },
      ],
    },
    jpgToWebp: {
      heading: "Comment convertir JPG en WebP",
      steps: [
        {
          title: "Déposez vos fichiers image",
          description:
            "Faites glisser des photos depuis votre ordinateur ou cliquez pour parcourir. Nous acceptons les fichiers JPG, PNG et WebP.",
        },
        {
          title: "Convertir instantanément",
          description:
            "L'outil fonctionne entièrement dans votre navigateur. Pas de téléchargements, pas d'attente, pas de file d'attente serveur.",
        },
        {
          title: "Télécharger WebP",
          description:
            "Téléchargez WebP — plus petit que JPG à la même qualité. Parfait pour les sites web et les applications.",
        },
      ],
    },
    jpgToIco: {
      heading: "Comment convertir JPG en ICO",
      steps: [
        {
          title: "Déposez vos fichiers image",
          description:
            "Faites glisser des photos depuis votre ordinateur ou cliquez pour parcourir. Nous acceptons les fichiers JPG, PNG et WebP.",
        },
        {
          title: "Convertir instantanément",
          description:
            "L'outil fonctionne entièrement dans votre navigateur. Pas de téléchargements, pas d'attente, pas de file d'attente serveur.",
        },
        {
          title: "Télécharger ICO",
          description:
            "Téléchargez ICO — fichiers icônes multi-tailles prêts pour Windows et les favicons.",
        },
      ],
    },
  },
  es: {
    jpgToPng: {
      heading: "Cómo convertir JPG a PNG",
      steps: [
        {
          title: "Suelte sus archivos de imagen",
          description:
            "Arrastre fotos desde su computadora o haga clic para explorar. Aceptamos archivos JPG, PNG y WebP.",
        },
        {
          title: "Convertir al instante",
          description:
            "La herramienta funciona completamente en su navegador. Sin cargas, sin esperas, sin cola de servidor.",
        },
        {
          title: "Descargar PNG",
          description:
            "Descargue PNG — sin pérdida con transparencia preservada. Ideal para edición, diseño y archivo.",
        },
      ],
    },
    jpgToWebp: {
      heading: "Cómo convertir JPG a WebP",
      steps: [
        {
          title: "Suelte sus archivos de imagen",
          description:
            "Arrastre fotos desde su computadora o haga clic para explorar. Aceptamos archivos JPG, PNG y WebP.",
        },
        {
          title: "Convertir al instante",
          description:
            "La herramienta funciona completamente en su navegador. Sin cargas, sin esperas, sin cola de servidor.",
        },
        {
          title: "Descargar WebP",
          description:
            "Descargue WebP — más pequeño que JPG a la misma calidad. Perfecto para sitios web y aplicaciones.",
        },
      ],
    },
    jpgToIco: {
      heading: "Cómo convertir JPG a ICO",
      steps: [
        {
          title: "Suelte sus archivos de imagen",
          description:
            "Arrastre fotos desde su computadora o haga clic para explorar. Aceptamos archivos JPG, PNG y WebP.",
        },
        {
          title: "Convertir al instante",
          description:
            "La herramienta funciona completamente en su navegador. Sin cargas, sin esperas, sin cola de servidor.",
        },
        {
          title: "Descargar ICO",
          description:
            "Descargue ICO — archivos de iconos de múltiples tamaños listos para Windows y favicons.",
        },
      ],
    },
  },
  it: {
    jpgToPng: {
      heading: "Come convertire JPG in PNG",
      steps: [
        {
          title: "Rilascia i tuoi file immagine",
          description:
            "Trascina foto dal tuo computer o clicca per sfogliare. Accettiamo file JPG, PNG e WebP.",
        },
        {
          title: "Converti istantaneamente",
          description:
            "Lo strumento funziona interamente nel tuo browser. Nessun caricamento, nessuna attesa, nessuna coda server.",
        },
        {
          title: "Scarica PNG",
          description:
            "Scarica PNG — senza perdita con trasparenza preservata. Ideale per editing, design e archiviazione.",
        },
      ],
    },
    jpgToWebp: {
      heading: "Come convertire JPG in WebP",
      steps: [
        {
          title: "Rilascia i tuoi file immagine",
          description:
            "Trascina foto dal tuo computer o clicca per sfogliare. Accettiamo file JPG, PNG e WebP.",
        },
        {
          title: "Converti istantaneamente",
          description:
            "Lo strumento funziona interamente nel tuo browser. Nessun caricamento, nessuna attesa, nessuna coda server.",
        },
        {
          title: "Scarica WebP",
          description:
            "Scarica WebP — più piccolo di JPG alla stessa qualità. Perfetto per siti web e app.",
        },
      ],
    },
    jpgToIco: {
      heading: "Come convertire JPG in ICO",
      steps: [
        {
          title: "Rilascia i tuoi file immagine",
          description:
            "Trascina foto dal tuo computer o clicca per sfogliare. Accettiamo file JPG, PNG e WebP.",
        },
        {
          title: "Converti istantaneamente",
          description:
            "Lo strumento funziona interamente nel tuo browser. Nessun caricamento, nessuna attesa, nessuna coda server.",
        },
        {
          title: "Scarica ICO",
          description:
            "Scarica ICO — file icona multi-dimensione pronti per Windows e favicon.",
        },
      ],
    },
  },
  pt: {
    jpgToPng: {
      heading: "Como converter JPG para PNG",
      steps: [
        {
          title: "Solte seus arquivos de imagem",
          description:
            "Arraste fotos do seu computador ou clique para procurar. Aceitamos arquivos JPG, PNG e WebP.",
        },
        {
          title: "Converter instantaneamente",
          description:
            "A ferramenta funciona inteiramente no seu navegador. Sem uploads, sem espera, sem fila de servidor.",
        },
        {
          title: "Baixar PNG",
          description:
            "Baixe PNG — sem perda com transparência preservada. Ideal para edição, design e arquivo.",
        },
      ],
    },
    jpgToWebp: {
      heading: "Como converter JPG para WebP",
      steps: [
        {
          title: "Solte seus arquivos de imagem",
          description:
            "Arraste fotos do seu computador ou clique para procurar. Aceitamos arquivos JPG, PNG e WebP.",
        },
        {
          title: "Converter instantaneamente",
          description:
            "A ferramenta funciona inteiramente no seu navegador. Sem uploads, sem espera, sem fila de servidor.",
        },
        {
          title: "Baixar WebP",
          description:
            "Baixe WebP — menor que JPG na mesma qualidade. Perfeito para sites e aplicativos.",
        },
      ],
    },
    jpgToIco: {
      heading: "Como converter JPG para ICO",
      steps: [
        {
          title: "Solte seus arquivos de imagem",
          description:
            "Arraste fotos do seu computador ou clique para procurar. Aceitamos arquivos JPG, PNG e WebP.",
        },
        {
          title: "Converter instantaneamente",
          description:
            "A ferramenta funciona inteiramente no seu navegador. Sem uploads, sem espera, sem fila de servidor.",
        },
        {
          title: "Baixar ICO",
          description:
            "Baixe ICO — arquivos de ícone de vários tamanhos prontos para Windows e favicons.",
        },
      ],
    },
  },
  ru: {
    jpgToPng: {
      heading: "Как конвертировать JPG в PNG",
      steps: [
        {
          title: "Перетащите файлы изображений",
          description:
            "Перетащите фотографии с компьютера или нажмите для просмотра. Мы принимаем файлы JPG, PNG и WebP.",
        },
        {
          title: "Мгновенная конвертация",
          description:
            "Инструмент работает полностью в вашем браузере. Никаких загрузок, ожиданий или очередей на сервере.",
        },
        {
          title: "Скачать PNG",
          description:
            "Скачайте PNG — без потерь с сохранением прозрачности. Идеально для редактирования, дизайна и архивации.",
        },
      ],
    },
    jpgToWebp: {
      heading: "Как конвертировать JPG в WebP",
      steps: [
        {
          title: "Перетащите файлы изображений",
          description:
            "Перетащите фотографии с компьютера или нажмите для просмотра. Мы принимаем файлы JPG, PNG и WebP.",
        },
        {
          title: "Мгновенная конвертация",
          description:
            "Инструмент работает полностью в вашем браузере. Никаких загрузок, ожиданий или очередей на сервере.",
        },
        {
          title: "Скачать WebP",
          description:
            "Скачайте WebP — меньше JPG при том же качестве. Идеально для веб-сайтов и приложений.",
        },
      ],
    },
    jpgToIco: {
      heading: "Как конвертировать JPG в ICO",
      steps: [
        {
          title: "Перетащите файлы изображений",
          description:
            "Перетащите фотографии с компьютера или нажмите для просмотра. Мы принимаем файлы JPG, PNG и WebP.",
        },
        {
          title: "Мгновенная конвертация",
          description:
            "Инструмент работает полностью в вашем браузере. Никаких загрузок, ожиданий или очередей на сервере.",
        },
        {
          title: "Скачать ICO",
          description:
            "Скачайте ICO — файлы иконок нескольких размеров, готовые для Windows и фавиконов.",
        },
      ],
    },
  },
  hi: {
    jpgToPng: {
      heading: "JPG को PNG में कैसे कन्वर्ट करें",
      steps: [
        {
          title: "अपनी छवि फाइलें ड्रॉप करें",
          description:
            "अपने कंप्यूटर से फोटो खींचें या ब्राउज़ करने के लिए क्लिक करें। हम JPG, PNG और WebP फाइलें स्वीकार करते हैं।",
        },
        {
          title: "तुरंत कन्वर्ट करें",
          description:
            "यह टूल पूरी तरह से आपके ब्राउज़र में चलता है। कोई अपलोड नहीं, कोई प्रतीक्षा नहीं, कोई सर्वर कतार नहीं।",
        },
        {
          title: "PNG डाउनलोड करें",
          description:
            "PNG डाउनलोड करें — पारदर्शिता के साथ लॉसलेस। संपादन, डिज़ाइन और संग्रहण के लिए आदर्श।",
        },
      ],
    },
    jpgToWebp: {
      heading: "JPG को WebP में कैसे कन्वर्ट करें",
      steps: [
        {
          title: "अपनी छवि फाइलें ड्रॉप करें",
          description:
            "अपने कंप्यूटर से फोटो खींचें या ब्राउज़ करने के लिए क्लिक करें। हम JPG, PNG और WebP फाइलें स्वीकार करते हैं।",
        },
        {
          title: "तुरंत कन्वर्ट करें",
          description:
            "यह टूल पूरी तरह से आपके ब्राउज़र में चलता है। कोई अपलोड नहीं, कोई प्रतीक्षा नहीं, कोई सर्वर कतार नहीं।",
        },
        {
          title: "WebP डाउनलोड करें",
          description:
            "WebP डाउनलोड करें — समान गुणवत्ता में JPG से छोटा। वेबसाइटों और ऐप्स के लिए बेहतरीन।",
        },
      ],
    },
    jpgToIco: {
      heading: "JPG को ICO में कैसे कन्वर्ट करें",
      steps: [
        {
          title: "अपनी छवि फाइलें ड्रॉप करें",
          description:
            "अपने कंप्यूटर से फोटो खींचें या ब्राउज़ करने के लिए क्लिक करें। हम JPG, PNG और WebP फाइलें स्वीकार करते हैं।",
        },
        {
          title: "तुरंत कन्वर्ट करें",
          description:
            "यह टूल पूरी तरह से आपके ब्राउज़र में चलता है। कोई अपलोड नहीं, कोई प्रतीक्षा नहीं, कोई सर्वर कतार नहीं।",
        },
        {
          title: "ICO डाउनलोड करें",
          description:
            "ICO डाउनलोड करें — Windows और फेविकॉन के लिए बहु-आकार आइकन फाइलें।",
        },
      ],
    },
  },
}

// about 翻译
const aboutTranslations = {
  "zh-Hans": {
    jpgToPng: {
      heading: "关于 JPG 转 PNG",
      paragraphs: [
        "JPG 是互联网上最广泛使用的图片格式。它使用有损压缩来保持较小的文件大小，同时保持可接受的视觉质量。每台设备、浏览器和图像编辑器都支持它，无需插件或转换。",
        "此工具直接在您的浏览器中将 JPG 文件转换为 PNG。PNG 是一种支持透明度的无损格式，非常适合设计工作、编辑和存档。您的照片永远不会离开您的设备 — 转换使用 Canvas API 在本地运行。没有上传队列，没有服务器处理，没有隐私风险。",
        "输出是像素级完美的：完整分辨率、精确颜色和保留的透明度。PNG 使用无损压缩，因此不会丢弃任何数据。非常适合设计流程和存档 — 没有水印，没有限制。",
      ],
    },
    jpgToWebp: {
      heading: "关于 JPG 转 WebP",
      paragraphs: [
        "JPG 是互联网上最广泛使用的图片格式。它使用有损压缩来保持较小的文件大小，同时保持可接受的视觉质量。每台设备、浏览器和图像编辑器都支持它，无需插件或转换。",
        "此工具直接在您的浏览器中将 JPG 文件转换为 WebP。WebP 是 Google 开发的现代图片格式，相比 JPG 和 PNG 提供更好的压缩效果。您的照片永远不会离开您的设备 — 转换使用 Canvas API 在本地运行。没有上传队列，没有服务器处理，没有隐私风险。",
        "输出在分辨率和色彩上与原始图片一致，但文件体积比同等 JPG 小 25% 到 35%。所有现代浏览器均已原生支持 — 无需插件，没有水印，没有限制。",
      ],
    },
    jpgToIco: {
      heading: "关于 JPG 转 ICO",
      paragraphs: [
        "JPG 是互联网上最广泛使用的图片格式。它使用有损压缩来保持较小的文件大小，同时保持可接受的视觉质量。每台设备、浏览器和图像编辑器都支持它，无需插件或转换。",
        "此工具直接在您的浏览器中将 JPG 文件转换为 ICO。ICO 是 Windows 和网站收藏夹图标的标准图标格式。您的照片永远不会离开您的设备 — 转换使用 Canvas API 在本地运行。没有上传队列，没有服务器处理，没有隐私风险。",
        "输出包含多种图标尺寸（16×16、32×32、48×48、128×128、256×256）的单个 ICO 文件。非常适合网站收藏夹、Windows 应用程序图标和快捷方式。没有水印，没有限制。",
      ],
    },
  },
  "zh-Hant": {
    jpgToPng: {
      heading: "關於 JPG 轉 PNG",
      paragraphs: [
        "JPG 是網際網路上最廣泛使用的圖片格式。它使用有損壓縮來保持較小的檔案大小，同時保持可接受的視覺品質。每台設備、瀏覽器和圖像編輯器都支援它，無需外掛程式或轉換。",
        "此工具直接在您的瀏覽器中將 JPG 檔案轉換為 PNG。PNG 是一種支援透明度的無損格式，非常適合設計工作、編輯和存檔。您的照片永遠不會離開您的設備 — 轉換使用 Canvas API 在本地運行。沒有上傳隊列，沒有伺服器處理，沒有隱私風險。",
        "輸出是像素級完美的：完整解析度、精確顏色和保留的透明度。PNG 使用無損壓縮，因此不會丟棄任何資料。非常適合設計流程和存檔 — 沒有浮水印，沒有限制。",
      ],
    },
    jpgToWebp: {
      heading: "關於 JPG 轉 WebP",
      paragraphs: [
        "JPG 是網際網路上最廣泛使用的圖片格式。它使用有損壓縮來保持較小的檔案大小，同時保持可接受的視覺品質。每台設備、瀏覽器和圖像編輯器都支援它，無需外掛程式或轉換。",
        "此工具直接在您的瀏覽器中將 JPG 檔案轉換為 WebP。WebP 是 Google 開發的現代圖片格式，相比 JPG 和 PNG 提供更好的壓縮效果。您的照片永遠不會離開您的設備 — 轉換使用 Canvas API 在本地運行。沒有上傳隊列，沒有伺服器處理，沒有隱私風險。",
        "輸出在解析度和色彩上與原始圖片一致，但檔案體積比同等 JPG 小 25% 到 35%。所有現代瀏覽器均已原生支援 — 無需外掛程式，沒有浮水印，沒有限制。",
      ],
    },
    jpgToIco: {
      heading: "關於 JPG 轉 ICO",
      paragraphs: [
        "JPG 是網際網路上最廣泛使用的圖片格式。它使用有損壓縮來保持較小的檔案大小，同時保持可接受的視覺品質。每台設備、瀏覽器和圖像編輯器都支援它，無需外掛程式或轉換。",
        "此工具直接在您的瀏覽器中將 JPG 檔案轉換為 ICO。ICO 是 Windows 和網站收藏夾圖示的標準圖示格式。您的照片永遠不會離開您的設備 — 轉換使用 Canvas API 在本地運行。沒有上傳隊列，沒有伺服器處理，沒有隱私風險。",
        "輸出包含多種圖示尺寸（16×16、32×32、48×48、128×128、256×256）的單個 ICO 檔案。非常適合網站收藏夾、Windows 應用程式圖示和捷徑。沒有浮水印，沒有限制。",
      ],
    },
  },
  ja: {
    jpgToPng: {
      heading: "JPG から PNG について",
      paragraphs: [
        "JPG はインターネットで最も広く使用されている画像形式です。写真に対して許容可能な視覚品質を維持しながら、ファイルサイズを小さく保つために非可逆圧縮を使用します。すべてのデバイス、ブラウザ、画像エディタがプラグインや変換なしでサポートしています。",
        "このツールは、ブラウザ内で JPG ファイルを PNG に直接変換します。PNG は透明度をサポートする非可逆圧縮形式で、デザイン作業、編集、アーカイブに最適です。写真はデバイスから離れることはありません — 変換は Canvas API を使用してローカルで実行されます。アップロードキューも、サーバー処理も、プライバシーリスクもありません。",
        "出力はピクセル単位で完璧です：完全な解像度、正確な色、そして透明度が保持されます。PNG は非可逆圧縮を使用するため、データは一切破棄されません。デザインパイプラインやアーカイブに最適 — ウォーターマークなし、制限なし。",
      ],
    },
    jpgToWebp: {
      heading: "JPG から WebP について",
      paragraphs: [
        "JPG はインターネットで最も広く使用されている画像形式です。写真に対して許容可能な視覚品質を維持しながら、ファイルサイズを小さく保つために非可逆圧縮を使用します。すべてのデバイス、ブラウザ、画像エディタがプラグインや変換なしでサポートしています。",
        "このツールは、ブラウザ内で JPG ファイルを WebP に直接変換します。WebP は Google 開発の最新画像形式で、JPG や PNG より優れた圧縮を提供します。写真はデバイスから離れることはありません — 変換は Canvas API を使用してローカルで実行されます。アップロードキューも、サーバー処理も、プライバシーリスクもありません。",
        "出力は解像度と色が元の画像と一致しますが、ファイルサイズは同等の JPG より 25% から 35% 小さいです。すべての最新ブラウザがネイティブでサポートしています — プラグイン不要、ウォーターマークなし、制限なし。",
      ],
    },
    jpgToIco: {
      heading: "JPG から ICO について",
      paragraphs: [
        "JPG はインターネットで最も広く使用されている画像形式です。写真に対して許容可能な視覚品質を維持しながら、ファイルサイズを小さく保つために非可逆圧縮を使用します。すべてのデバイス、ブラウザ、画像エディタがプラグインや変換なしでサポートしています。",
        "このツールは、ブラウザ内で JPG ファイルを ICO に直接変換します。ICO は Windows とファビコンの標準アイコン形式です。写真はデバイスから離れることはありません — 変換は Canvas API を使用してローカルで実行されます。アップロードキューも、サーバー処理も、プライバシーリスクもありません。",
        "出力には複数のアイコンサイズ（16×16、32×32、48×48、128×128、256×256）を含む単一の ICO ファイルが含まれます。ウェブサイトのファビコンや Windows アプリケーションアイコンに最適です。ウォーターマークなし、制限なし。",
      ],
    },
  },
  ko: {
    jpgToPng: {
      heading: "JPG에서 PNG로 변환에 대해",
      paragraphs: [
        "JPG는 인터넷에서 가장 널리 사용되는 이미지 형식입니다. 사진에 대해 허용 가능한 시각적 품질을 유지하면서 파일 크기를 작게 유지하기 위해 손실 압축을 사용합니다. 모든 장치, 브라우저 및 이미지 편집기가 플러그인이나 변환 없이 이를 지원합니다.",
        "이 도구는 브라우저에서 직접 JPG 파일을 PNG로 변환합니다. PNG는 투명도를 지원하는 무손실 형식으로 디자인 작업, 편집 및 보관에 이상적입니다. 사진은 장치를 떠나지 않습니다 — 변환은 Canvas API를 사용하여 로컬에서 실행됩니다. 업로드 대기열, 서버 처리, 개인정보 유출 위험이 없습니다.",
        "출력은 픽셀 수준으로 완벽합니다: 전체 해상도, 정확한 색상 및 보존된 투명도. PNG는 무손실 압축을 사용하므로 데이터를 버리지 않습니다. 디자인 파이프라인과 보관에 이상적 — 워터마크 없음, 제한 없음.",
      ],
    },
    jpgToWebp: {
      heading: "JPG에서 WebP로 변환에 대해",
      paragraphs: [
        "JPG는 인터넷에서 가장 널리 사용되는 이미지 형식입니다. 사진에 대해 허용 가능한 시각적 품질을 유지하면서 파일 크기를 작게 유지하기 위해 손실 압축을 사용합니다. 모든 장치, 브라우저 및 이미지 편집기가 플러그인이나 변환 없이 이를 지원합니다.",
        "이 도구는 브라우저에서 직접 JPG 파일을 WebP로 변환합니다. WebP는 Google에서 개발한 최신 이미지 형식으로 JPG 및 PNG보다 우수한 압축을 제공합니다. 사진은 장치를 떠나지 않습니다 — 변환은 Canvas API를 사용하여 로컬에서 실행됩니다. 업로드 대기열, 서버 처리, 개인정보 유출 위험이 없습니다.",
        "출력은 해상도와 색상이 원본 이미지와 일치하지만 파일 크기는 동일한 JPG보다 25%에서 35% 더 작습니다. 모든 최신 브라우저가 기본적으로 지원합니다 — 플러그인 필요 없음, 워터마크 없음, 제한 없음.",
      ],
    },
    jpgToIco: {
      heading: "JPG에서 ICO로 변환에 대해",
      paragraphs: [
        "JPG는 인터넷에서 가장 널리 사용되는 이미지 형식입니다. 사진에 대해 허용 가능한 시각적 품질을 유지하면서 파일 크기를 작게 유지하기 위해 손실 압축을 사용합니다. 모든 장치, 브라우저 및 이미지 편집기가 플러그인이나 변환 없이 이를 지원합니다.",
        "이 도구는 브라우저에서 직접 JPG 파일을 ICO로 변환합니다. ICO는 Windows 및 파비콘의 표준 아이콘 형식입니다. 사진은 장치를 떠나지 않습니다 — 변환은 Canvas API를 사용하여 로컬에서 실행됩니다. 업로드 대기열, 서버 처리, 개인정보 유출 위험이 없습니다.",
        "출력에는 여러 아이콘 크기(16×16, 32×32, 48×48, 128×128, 256×256)를 포함하는 단일 ICO 파일이 포함됩니다. 웹사이트 파비콘 및 Windows 애플리케이션 아이콘에 완벽합니다. 워터마크 없음, 제한 없음.",
      ],
    },
  },
  de: {
    jpgToPng: {
      heading: "Über JPG zu PNG",
      paragraphs: [
        "JPG ist das am weitesten verbreitete Bildformat im Internet. Es verwendet verlustbehaftete Komprimierung, um die Dateigröße klein zu halten und dabei eine akzeptable visuelle Qualität für Fotos zu wahren. Jedes Gerät, jeder Browser und jeder Bildeditor unterstützt es ohne Plugins oder Konvertierung.",
        "Dieses Tool konvertiert JPG-Dateien direkt in Ihrem Browser zu PNG. PNG ist ein verlustfreies Format, das Transparenz unterstützt, was es ideal für Designarbeiten, Bearbeitung und Archivierung macht. Ihre Fotos verlassen niemals Ihr Gerät — die Konvertierung läuft lokal mit der Canvas API. Keine Upload-Warteschlange, keine Serververarbeitung, kein Datenschutzrisiko.",
        "Die Ausgabe ist pixelgenau: volle Auflösung, exakte Farben und erhaltene Transparenz. PNG verwendet verlustfreie Komprimierung, daher wird nichts weggeworfen. Ideal für Design-Pipelines und Archivierung — kein Wasserzeichen, keine Begrenzung.",
      ],
    },
    jpgToWebp: {
      heading: "Über JPG zu WebP",
      paragraphs: [
        "JPG ist das am weitesten verbreitete Bildformat im Internet. Es verwendet verlustbehaftete Komprimierung, um die Dateigröße klein zu halten und dabei eine akzeptable visuelle Qualität für Fotos zu wahren. Jedes Gerät, jeder Browser und jeder Bildeditor unterstützt es ohne Plugins oder Konvertierung.",
        "Dieses Tool konvertiert JPG-Dateien direkt in Ihrem Browser zu WebP. WebP ist ein modernes Bildformat, das von Google entwickelt wurde und bessere Komprimierung als JPG und PNG bietet. Ihre Fotos verlassen niemals Ihr Gerät — die Konvertierung läuft lokal mit der Canvas API. Keine Upload-Warteschlange, keine Serververarbeitung, kein Datenschutzrisiko.",
        "Die Ausgabe stimmt in Auflösung und Farbe mit dem Original überein, ist aber 25–35% kleiner als ein gleichwertiges JPG. Alle modernen Browser unterstützen es nativ — kein Plugin erforderlich, kein Wasserzeichen, keine Begrenzung.",
      ],
    },
    jpgToIco: {
      heading: "Über JPG zu ICO",
      paragraphs: [
        "JPG ist das am weitesten verbreitete Bildformat im Internet. Es verwendet verlustbehaftete Komprimierung, um die Dateigröße klein zu halten und dabei eine akzeptable visuelle Qualität für Fotos zu wahren. Jedes Gerät, jeder Browser und jeder Bildeditor unterstützt es ohne Plugins oder Konvertierung.",
        "Dieses Tool konvertiert JPG-Dateien direkt in Ihrem Browser zu ICO. ICO ist das Standard-Symbolformat für Windows und Favicons. Ihre Fotos verlassen niemals Ihr Gerät — die Konvertierung läuft lokal mit der Canvas API. Keine Upload-Warteschlange, keine Serververarbeitung, kein Datenschutzrisiko.",
        "Die Ausgabe enthält eine einzelne ICO-Datei mit mehreren Symbolgrößen (16×16, 32×32, 48×48, 128×128, 256×256). Perfekt für Website-Favicons und Windows-Anwendungssymbole. Kein Wasserzeichen, keine Begrenzung.",
      ],
    },
  },
  fr: {
    jpgToPng: {
      heading: "À propos de JPG vers PNG",
      paragraphs: [
        "JPG est le format d'image le plus utilisé sur Internet. Il utilise une compression avec perte pour garder les fichiers petits tout en maintenant une qualité visuelle acceptable pour les photographies. Chaque appareil, navigateur et éditeur d'images le prend en charge sans plugins ni conversion.",
        "Cet outil convertit les fichiers JPG en PNG directement dans votre navigateur. PNG est un format sans perte qui prend en charge la transparence, ce qui le rend idéal pour le travail de design, l'édition et l'archivage. Vos photos ne quittent jamais votre appareil — la conversion s'exécute localement avec l'API Canvas. Pas de file d'attente d'upload, pas de traitement serveur, pas de risque pour la vie privée.",
        "La sortie est parfaite au pixel près : pleine résolution, couleurs exactes et transparence préservée. PNG utilise une compression sans perte, donc rien n'est jeté. Idéal pour les pipelines de design et l'archivage — pas de filigrane, pas de limite.",
      ],
    },
    jpgToWebp: {
      heading: "À propos de JPG vers WebP",
      paragraphs: [
        "JPG est le format d'image le plus utilisé sur Internet. Il utilise une compression avec perte pour garder les fichiers petits tout en maintenant une qualité visuelle acceptable pour les photographies. Chaque appareil, navigateur et éditeur d'images le prend en charge sans plugins ni conversion.",
        "Cet outil convertit les fichiers JPG en WebP directement dans votre navigateur. WebP est un format d'image moderne développé par Google qui offre une meilleure compression que JPG et PNG. Vos photos ne quittent jamais votre appareil — la conversion s'exécute localement avec l'API Canvas. Pas de file d'attente d'upload, pas de traitement serveur, pas de risque pour la vie privée.",
        "La sortie correspond à l'original en résolution et en couleur, mais avec un fichier 25 à 35% plus petit qu'un JPG équivalent. Tous les navigateurs modernes le prennent en charge nativement — pas de plugin requis, pas de filigrane, pas de limite.",
      ],
    },
    jpgToIco: {
      heading: "À propos de JPG vers ICO",
      paragraphs: [
        "JPG est le format d'image le plus utilisé sur Internet. Il utilise une compression avec perte pour garder les fichiers petits tout en maintenant une qualité visuelle acceptable pour les photographies. Chaque appareil, navigateur et éditeur d'images le prend en charge sans plugins ni conversion.",
        "Cet outil convertit les fichiers JPG en ICO directement dans votre navigateur. ICO est le format d'icône standard pour Windows et les favicons. Vos photos ne quittent jamais votre appareil — la conversion s'exécute localement avec l'API Canvas. Pas de file d'attente d'upload, pas de traitement serveur, pas de risque pour la vie privée.",
        "La sortie contient un fichier ICO unique avec plusieurs tailles d'icônes (16×16, 32×32, 48×48, 128×128, 256×256). Parfait pour les favicons de sites web et les icônes d'applications Windows. Pas de filigrane, pas de limite.",
      ],
    },
  },
  es: {
    jpgToPng: {
      heading: "Acerca de JPG a PNG",
      paragraphs: [
        "JPG es el formato de imagen más utilizado en Internet. Utiliza compresión con pérdida para mantener los archivos pequeños mientras conserva una calidad visual aceptable para las fotografías. Cada dispositivo, navegador y editor de imágenes lo admite sin complementos ni conversión.",
        "Esta herramienta convierte archivos JPG a PNG directamente en su navegador. PNG es un formato sin pérdida que admite transparencia, lo que lo hace ideal para trabajos de diseño, edición y archivo. Sus fotos nunca abandonan su dispositivo — la conversión se ejecuta localmente con la API Canvas. Sin cola de carga, sin procesamiento de servidor, sin riesgo de privacidad.",
        "La salida es perfecta a nivel de píxel: resolución completa, colores exactos y transparencia preservada. PNG utiliza compresión sin pérdida, por lo que no se descarta nada. Ideal para flujos de trabajo de diseño y archivo — sin marca de agua, sin límite.",
      ],
    },
    jpgToWebp: {
      heading: "Acerca de JPG a WebP",
      paragraphs: [
        "JPG es el formato de imagen más utilizado en Internet. Utiliza compresión con pérdida para mantener los archivos pequeños mientras conserva una calidad visual aceptable para las fotografías. Cada dispositivo, navegador y editor de imágenes lo admite sin complementos ni conversión.",
        "Esta herramienta convierte archivos JPG a WebP directamente en su navegador. WebP es un formato de imagen moderno desarrollado por Google que ofrece una mejor compresión que JPG y PNG. Sus fotos nunca abandonan su dispositivo — la conversión se ejecuta localmente con la API Canvas. Sin cola de carga, sin procesamiento de servidor, sin riesgo de privacidad.",
        "La salida coincide con el original en resolución y color, pero con un archivo 25-35% más pequeño que un JPG equivalente. Todos los navegadores modernos lo admiten de forma nativa — no se requieren complementos, sin marca de agua, sin límite.",
      ],
    },
    jpgToIco: {
      heading: "Acerca de JPG a ICO",
      paragraphs: [
        "JPG es el formato de imagen más utilizado en Internet. Utiliza compresión con pérdida para mantener los archivos pequeños mientras conserva una calidad visual aceptable para las fotografías. Cada dispositivo, navegador y editor de imágenes lo admite sin complementos ni conversión.",
        "Esta herramienta convierte archivos JPG a ICO directamente en su navegador. ICO es el formato de icono estándar para Windows y favicons. Sus fotos nunca abandonan su dispositivo — la conversión se ejecuta localmente con la API Canvas. Sin cola de carga, sin procesamiento de servidor, sin riesgo de privacidad.",
        "La salida contiene un único archivo ICO con múltiples tamaños de icono (16×16, 32×32, 48×48, 128×128, 256×256). Perfecto para favicons de sitios web e iconos de aplicaciones de Windows. Sin marca de agua, sin límite.",
      ],
    },
  },
  it: {
    jpgToPng: {
      heading: "Informazioni su JPG a PNG",
      paragraphs: [
        "JPG è il formato di immagine più utilizzato su Internet. Utilizza la compressione con perdita per mantenere le dimensioni dei file ridotte preservando al contempo una qualità visiva accettabile per le fotografie. Ogni dispositivo, browser e editor di immagini lo supporta senza plugin o conversione.",
        "Questo strumento converte i file JPG in PNG direttamente nel tuo browser. PNG è un formato senza perdita che supporta la trasparenza, rendendolo ideale per lavori di design, editing e archiviazione. Le tue foto non lasciano mai il tuo dispositivo — la conversione viene eseguita localmente con l'API Canvas. Nessuna coda di caricamento, nessuna elaborazione server, nessun rischio per la privacy.",
        "L'output è perfetto a livello di pixel: risoluzione completa, colori esatti e trasparenza preservata. PNG utilizza la compressione senza perdita, quindi nulla viene eliminato. Ideale per pipeline di design e archiviazione — nessun watermark, nessun limite.",
      ],
    },
    jpgToWebp: {
      heading: "Informazioni su JPG a WebP",
      paragraphs: [
        "JPG è il formato di immagine più utilizzato su Internet. Utilizza la compressione con perdita per mantenere le dimensioni dei file ridotte preservando al contempo una qualità visiva accettabile per le fotografie. Ogni dispositivo, browser e editor di immagini lo supporta senza plugin o conversione.",
        "Questo strumento converte i file JPG in WebP direttamente nel tuo browser. WebP è un formato di immagine moderno sviluppato da Google che offre una migliore compressione rispetto a JPG e PNG. Le tue foto non lasciano mai il tuo dispositivo — la conversione viene eseguita localmente con l'API Canvas. Nessuna coda di caricamento, nessuna elaborazione server, nessun rischio per la privacy.",
        "L'output corrisponde all'originale in risoluzione e colore, ma con un file più piccolo del 25-35% rispetto a un JPG equivalente. Tutti i browser moderni lo supportano nativamente — nessun plugin richiesto, nessun watermark, nessun limite.",
      ],
    },
    jpgToIco: {
      heading: "Informazioni su JPG a ICO",
      paragraphs: [
        "JPG è il formato di immagine più utilizzato su Internet. Utilizza la compressione con perdita per mantenere le dimensioni dei file ridotte preservando al contempo una qualità visiva accettabile per le fotografie. Ogni dispositivo, browser e editor di immagini lo supporta senza plugin o conversione.",
        "Questo strumento converte i file JPG in ICO direttamente nel tuo browser. ICO è il formato icona standard per Windows e favicon. Le tue foto non lasciano mai il tuo dispositivo — la conversione viene eseguita localmente con l'API Canvas. Nessuna coda di caricamento, nessuna elaborazione server, nessun rischio per la privacy.",
        "L'output contiene un singolo file ICO con più dimensioni di icona (16×16, 32×32, 48×48, 128×128, 256×256). Perfetto per favicon di siti web e icone di applicazioni Windows. Nessun watermark, nessun limite.",
      ],
    },
  },
  pt: {
    jpgToPng: {
      heading: "Sobre JPG para PNG",
      paragraphs: [
        "JPG é o formato de imagem mais amplamente utilizado na internet. Ele usa compressão com perda para manter os arquivos pequenos enquanto mantém uma qualidade visual aceitável para fotografias. Cada dispositivo, navegador e editor de imagens o suporta sem plugins ou conversão.",
        "Esta ferramenta converte arquivos JPG para PNG diretamente no seu navegador. PNG é um formato sem perda que suporta transparência, tornando-o ideal para trabalhos de design, edição e arquivamento. Suas fotos nunca saem do seu dispositivo — a conversão é executada localmente com a API Canvas. Sem fila de upload, sem processamento de servidor, sem risco de privacidade.",
        "A saída é perfeita em nível de pixel: resolução completa, cores exatas e transparência preservada. PNG usa compressão sem perda, então nada é descartado. Ideal para pipelines de design e arquivamento — sem marca d'água, sem limite.",
      ],
    },
    jpgToWebp: {
      heading: "Sobre JPG para WebP",
      paragraphs: [
        "JPG é o formato de imagem mais amplamente utilizado na internet. Ele usa compressão com perda para manter os arquivos pequenos enquanto mantém uma qualidade visual aceitável para fotografias. Cada dispositivo, navegador e editor de imagens o suporta sem plugins ou conversão.",
        "Esta ferramenta converte arquivos JPG para WebP diretamente no seu navegador. WebP é um formato de imagem moderno desenvolvido pelo Google que oferece melhor compressão que JPG e PNG. Suas fotos nunca saem do seu dispositivo — a conversão é executada localmente com a API Canvas. Sem fila de upload, sem processamento de servidor, sem risco de privacidade.",
        "A saída corresponde ao original em resolução e cor, mas com um arquivo 25-35% menor que um JPG equivalente. Todos os navegadores modernos o suportam nativamente — nenhum plugin necessário, sem marca d'água, sem limite.",
      ],
    },
    jpgToIco: {
      heading: "Sobre JPG para ICO",
      paragraphs: [
        "JPG é o formato de imagem mais amplamente utilizado na internet. Ele usa compressão com perda para manter os arquivos pequenos enquanto mantém uma qualidade visual aceitável para fotografias. Cada dispositivo, navegador e editor de imagens o suporta sem plugins ou conversão.",
        "Esta ferramenta converte arquivos JPG para ICO diretamente no seu navegador. ICO é o formato de ícone padrão para Windows e favicons. Suas fotos nunca saem do seu dispositivo — a conversão é executada localmente com a API Canvas. Sem fila de upload, sem processamento de servidor, sem risco de privacidade.",
        "A saída contém um único arquivo ICO com vários tamanhos de ícone (16×16, 32×32, 48×48, 128×128, 256×256). Perfeito para favicons de sites e ícones de aplicativos Windows. Sem marca d'água, sem limite.",
      ],
    },
  },
  ru: {
    jpgToPng: {
      heading: "О конвертации JPG в PNG",
      paragraphs: [
        "JPG — самый распространённый формат изображений в Интернете. Он использует сжатие с потерями, чтобы сохранять файлы небольшого размера, сохраняя при этом приемлемое визуальное качество фотографий. Каждое устройство, браузер и редактор изображений поддерживают его без плагинов или конвертации.",
        "Этот инструмент конвертирует JPG-файлы в PNG прямо в вашем браузере. PNG — формат без потерь, поддерживающий прозрачность, что делает его идеальным для дизайнерской работы, редактирования и архивации. Ваши фотографии никогда не покидают устройство — конвертация выполняется локально с помощью Canvas API. Никаких очередей загрузки, никакой серверной обработки, никакого риска для конфиденциальности.",
        "Вывод идеален до пикселя: полное разрешение, точные цвета и сохранённая прозрачность. PNG использует сжатие без потерь, поэтому ничего не выбрасывается. Идеально для дизайнерских конвейеров и архивирования — без водяных знаков, без ограничений.",
      ],
    },
    jpgToWebp: {
      heading: "О конвертации JPG в WebP",
      paragraphs: [
        "JPG — самый распространённый формат изображений в Интернете. Он использует сжатие с потерями, чтобы сохранять файлы небольшого размера, сохраняя при этом приемлемое визуальное качество фотографий. Каждое устройство, браузер и редактор изображений поддерживают его без плагинов или конвертации.",
        "Этот инструмент конвертирует JPG-файлы в WebP прямо в вашем браузере. WebP — современный формат изображений, разработанный Google, который обеспечивает лучшее сжатие, чем JPG и PNG. Ваши фотографии никогда не покидают устройство — конвертация выполняется локально с помощью Canvas API. Никаких очередей загрузки, никакой серверной обработки, никакого риска для конфиденциальности.",
        "Вывод соответствует оригиналу по разрешению и цвету, но файл на 25–35% меньше эквивалентного JPG. Все современные браузеры поддерживают его нативно — не требуются плагины, без водяных знаков, без ограничений.",
      ],
    },
    jpgToIco: {
      heading: "О конвертации JPG в ICO",
      paragraphs: [
        "JPG — самый распространённый формат изображений в Интернете. Он использует сжатие с потерями, чтобы сохранять файлы небольшого размера, сохраняя при этом приемлемое визуальное качество фотографий. Каждое устройство, браузер и редактор изображений поддерживают его без плагинов или конвертации.",
        "Этот инструмент конвертирует JPG-файлы в ICO прямо в вашем браузере. ICO — стандартный формат иконок для Windows и фавиконов. Ваши фотографии никогда не покидают устройство — конвертация выполняется локально с помощью Canvas API. Никаких очередей загрузки, никакой серверной обработки, никакого риска для конфиденциальности.",
        "Вывод содержит один ICO-файл с несколькими размерами иконок (16×16, 32×32, 48×48, 128×128, 256×256). Отлично подходит для фавиконов сайтов и значков приложений Windows. Без водяных знаков, без ограничений.",
      ],
    },
  },
  hi: {
    jpgToPng: {
      heading: "JPG से PNG के बारे में",
      paragraphs: [
        "JPG इंटरनेट पर सबसे व्यापक रूप से उपयोग किया जाने वाला इमेज फॉर्मेट है। यह फोटोग्राफ के लिए स्वीकार्य दृश्य गुणवत्ता बनाए रखते हुए फाइल आकार को छोटा रखने के लिए लॉसी कंप्रेशन का उपयोग करता है। हर डिवाइस, ब्राउज़र और इमेज एडिटर इसे बिना प्लगइन या कन्वर्जन के सपोर्ट करता है।",
        "यह टूल सीधे आपके ब्राउज़र में JPG फाइलों को PNG में कन्वर्ट करता है। PNG एक लॉसलेस फॉर्मेट है जो पारदर्शिता का समर्थन करता है, जिससे यह डिज़ाइन कार्य, एडिटिंग और संग्रहण के लिए आदर्श बन जाता है। आपकी तस्वीरें कभी भी आपके डिवाइस को नहीं छोड़तीं — कन्वर्जन Canvas API का उपयोग करके लोकल रूप से चलता है। कोई अपलोड कतार नहीं, कोई सर्वर प्रोसेसिंग नहीं, कोई प्राइवेसी जोखिम नहीं।",
        "आउटपुट पिक्सेल-परफेक्ट है: पूरी रिज़ॉल्यूशन, सटीक रंग, और संरक्षित पारदर्शिता। PNG लॉसलेस कंप्रेशन का उपयोग करता है, इसलिए कुछ भी नहीं फेंका जाता। डिज़ाइन पाइपलाइन और संग्रहण के लिए आदर्श — कोई वॉटरमार्क नहीं, कोई सीमा नहीं।",
      ],
    },
    jpgToWebp: {
      heading: "JPG से WebP के बारे में",
      paragraphs: [
        "JPG इंटरनेट पर सबसे व्यापक रूप से उपयोग किया जाने वाला इमेज फॉर्मेट है। यह फोटोग्राफ के लिए स्वीकार्य दृश्य गुणवत्ता बनाए रखते हुए फाइल आकार को छोटा रखने के लिए लॉसी कंप्रेशन का उपयोग करता है। हर डिवाइस, ब्राउज़र और इमेज एडिटर इसे बिना प्लगइन या कन्वर्जन के सपोर्ट करता है।",
        "यह टूल सीधे आपके ब्राउज़र में JPG फाइलों को WebP में कन्वर्ट करता है। WebP Google द्वारा विकसित एक आधुनिक इमेज फॉर्मेट है जो JPG और PNG की तुलना में बेहतर कंप्रेशन प्रदान करता है। आपकी तस्वीरें कभी भी आपके डिवाइस को नहीं छोड़तीं — कन्वर्जन Canvas API का उपयोग करके लोकल रूप से चलता है। कोई अपलोड कतार नहीं, कोई सर्वर प्रोसेसिंग नहीं, कोई प्राइवेसी जोखिम नहीं।",
        "आउटपुट रिज़ॉल्यूशन और रंग में मूल के साथ मेल खाता है, लेकिन फाइल आकार समान JPG की तुलना में 25-35% छोटा है। सभी आधुनिक ब्राउज़र इसे नेटिव रूप से सपोर्ट करते हैं — कोई प्लगइन आवश्यक नहीं, कोई वॉटरमार्क नहीं, कोई सीमा नहीं।",
      ],
    },
    jpgToIco: {
      heading: "JPG से ICO के बारे में",
      paragraphs: [
        "JPG इंटरनेट पर सबसे व्यापक रूप से उपयोग किया जाने वाला इमेज फॉर्मेट है। यह फोटोग्राफ के लिए स्वीकार्य दृश्य गुणवत्ता बनाए रखते हुए फाइल आकार को छोटा रखने के लिए लॉसी कंप्रेशन का उपयोग करता है। हर डिवाइस, ब्राउज़र और इमेज एडिटर इसे बिना प्लगइन या कन्वर्जन के सपोर्ट करता है।",
        "यह टूल सीधे आपके ब्राउज़र में JPG फाइलों को ICO में कन्वर्ट करता है। ICO Windows और फेविकॉन के लिए मानक आइकन फॉर्मेट है। आपकी तस्वीरें कभी भी आपके डिवाइस को नहीं छोड़तीं — कन्वर्जन Canvas API का उपयोग करके लोकल रूप से चलता है। कोई अपलोड कतार नहीं, कोई सर्वर प्रोसेसिंग नहीं, कोई प्राइवेसी जोखिम नहीं।",
        "आउटपुट में कई आइकन आकारों (16×16, 32×32, 48×48, 128×128, 256×256) वाली एक ICO फाइल शामिल है। वेबसाइट फेविकॉन और Windows एप्लिकेशन आइकन के लिए बेहतरीन। कोई वॉटरमार्क नहीं, कोई सीमा नहीं।",
      ],
    },
  },
}

// tips 翻译
const tipsTranslations = {
  "zh-Hans": {
    jpgToPng: {
      title: "小贴士",
      items: [
        { title: "JPG", desc: "通用格式。任何设备无需额外软件即可打开。" },
        { title: "PNG", desc: "无损格式，支持透明。非常适合编辑和设计。" },
        { title: "隐私保护", desc: "纯浏览器处理。零上传，零服务器访问。" },
        { title: "批量处理", desc: "支持文件夹拖入。失败项不会阻塞队列。" },
      ],
    },
    jpgToWebp: {
      title: "小贴士",
      items: [
        { title: "JPG", desc: "通用格式。任何设备无需额外软件即可打开。" },
        { title: "WebP", desc: "现代格式。比 JPG 更小，画质相同或更好。" },
        { title: "隐私保护", desc: "纯浏览器处理。零上传，零服务器访问。" },
        { title: "批量处理", desc: "支持文件夹拖入。失败项不会阻塞队列。" },
      ],
    },
    jpgToIco: {
      title: "小贴士",
      items: [
        { title: "JPG", desc: "通用格式。任何设备无需额外软件即可打开。" },
        { title: "ICO", desc: "Windows 图标格式。单个文件包含多尺寸图标。" },
        { title: "隐私保护", desc: "纯浏览器处理。零上传，零服务器访问。" },
        { title: "批量处理", desc: "支持文件夹拖入。失败项不会阻塞队列。" },
      ],
    },
  },
  "zh-Hant": {
    jpgToPng: {
      title: "小貼士",
      items: [
        { title: "JPG", desc: "通用格式。任何設備無需額外軟體即可打開。" },
        { title: "PNG", desc: "無損格式，支援透明。非常適合編輯和設計。" },
        { title: "隱私保護", desc: "純瀏覽器處理。零上傳，零伺服器存取。" },
        { title: "批量處理", desc: "支援資料夾拖入。失敗項目不會阻塞佇列。" },
      ],
    },
    jpgToWebp: {
      title: "小貼士",
      items: [
        { title: "JPG", desc: "通用格式。任何設備無需額外軟體即可打開。" },
        { title: "WebP", desc: "現代格式。比 JPG 更小，畫質相同或更好。" },
        { title: "隱私保護", desc: "純瀏覽器處理。零上傳，零伺服器存取。" },
        { title: "批量處理", desc: "支援資料夾拖入。失敗項目不會阻塞佇列。" },
      ],
    },
    jpgToIco: {
      title: "小貼士",
      items: [
        { title: "JPG", desc: "通用格式。任何設備無需額外軟體即可打開。" },
        { title: "ICO", desc: "Windows 圖示格式。單個檔案包含多尺寸圖示。" },
        { title: "隱私保護", desc: "純瀏覽器處理。零上傳，零伺服器存取。" },
        { title: "批量處理", desc: "支援資料夾拖入。失敗項目不會阻塞佇列。" },
      ],
    },
  },
  ja: {
    jpgToPng: {
      title: "ヒント",
      items: [
        {
          title: "JPG",
          desc: "すべてのデバイスとプラットフォームで動作する汎用形式。",
        },
        {
          title: "PNG",
          desc: "透明度付きの非可逆圧縮。編集とデザインに最適。",
        },
        {
          title: "プライバシー",
          desc: "ブラウザのみ。アップロードゼロ、サーバーアクセスゼロ。",
        },
        {
          title: "バッチ処理",
          desc: "フォルダーのドロップを受け付けます。失敗はキューをブロックしません。",
        },
      ],
    },
    jpgToWebp: {
      title: "ヒント",
      items: [
        {
          title: "JPG",
          desc: "すべてのデバイスとプラットフォームで動作する汎用形式。",
        },
        { title: "WebP", desc: "同等品質で JPG より 25-35% 小さい最新形式。" },
        {
          title: "プライバシー",
          desc: "ブラウザのみ。アップロードゼロ、サーバーアクセスゼロ。",
        },
        {
          title: "バッチ処理",
          desc: "フォルダーのドロップを受け付けます。失敗はキューをブロックしません。",
        },
      ],
    },
    jpgToIco: {
      title: "ヒント",
      items: [
        {
          title: "JPG",
          desc: "すべてのデバイスとプラットフォームで動作する汎用形式。",
        },
        {
          title: "ICO",
          desc: "Windows アイコン形式。1 つのファイルに複数サイズのファビコン。",
        },
        {
          title: "プライバシー",
          desc: "ブラウザのみ。アップロードゼロ、サーバーアクセスゼロ。",
        },
        {
          title: "バッチ処理",
          desc: "フォルダーのドロップを受け付けます。失敗はキューをブロックしません。",
        },
      ],
    },
  },
  ko: {
    jpgToPng: {
      title: "팁",
      items: [
        { title: "JPG", desc: "모든 장치와 플랫폼에서 작동하는 범용 형식." },
        {
          title: "PNG",
          desc: "투명도가 있는 무손실. 편집 및 디자인에 이상적.",
        },
        {
          title: "개인정보",
          desc: "브라우저 전용. 업로드 제로, 서버 액세스 제로.",
        },
        {
          title: "일괄 처리",
          desc: "평더 드롭 허용. 실패가 대기열을 차단하지 않습니다.",
        },
      ],
    },
    jpgToWebp: {
      title: "팁",
      items: [
        { title: "JPG", desc: "모든 장치와 플랫폼에서 작동하는 범용 형식." },
        {
          title: "WebP",
          desc: "동일한 품질에서 JPG보다 25-35% 작은 현대 형식.",
        },
        {
          title: "개인정보",
          desc: "브라우저 전용. 업로드 제로, 서버 액세스 제로.",
        },
        {
          title: "일괄 처리",
          desc: "평더 드롭 허용. 실패가 대기열을 차단하지 않습니다.",
        },
      ],
    },
    jpgToIco: {
      title: "팁",
      items: [
        { title: "JPG", desc: "모든 장치와 플랫폼에서 작동하는 범용 형식." },
        {
          title: "ICO",
          desc: "Windows 아이콘 형식. 하나의 파일에 여러 크기의 파비콘.",
        },
        {
          title: "개인정보",
          desc: "브라우저 전용. 업로드 제로, 서버 액세스 제로.",
        },
        {
          title: "일괄 처리",
          desc: "평더 드롭 허용. 실패가 대기열을 차단하지 않습니다.",
        },
      ],
    },
  },
  de: {
    jpgToPng: {
      title: "Tipps",
      items: [
        {
          title: "JPG",
          desc: "Universelles Format. Funktioniert auf jedem Gerät und jeder Plattform.",
        },
        {
          title: "PNG",
          desc: "Verlustfrei mit Transparenz. Ideal für Bearbeitung und Design.",
        },
        {
          title: "Datenschutz",
          desc: "Nur im Browser. Keine Uploads, kein Serverzugriff.",
        },
        {
          title: "Stapelverarbeitung",
          desc: "Ordner-Drops akzeptiert. Fehler blockieren die Warteschlange nicht.",
        },
      ],
    },
    jpgToWebp: {
      title: "Tipps",
      items: [
        {
          title: "JPG",
          desc: "Universelles Format. Funktioniert auf jedem Gerät und jeder Plattform.",
        },
        {
          title: "WebP",
          desc: "Modernes Format. 25-35% kleiner als JPG bei gleicher Qualität.",
        },
        {
          title: "Datenschutz",
          desc: "Nur im Browser. Keine Uploads, kein Serverzugriff.",
        },
        {
          title: "Stapelverarbeitung",
          desc: "Ordner-Drops akzeptiert. Fehler blockieren die Warteschlange nicht.",
        },
      ],
    },
    jpgToIco: {
      title: "Tipps",
      items: [
        {
          title: "JPG",
          desc: "Universelles Format. Funktioniert auf jedem Gerät und jeder Plattform.",
        },
        {
          title: "ICO",
          desc: "Windows-Symbolformat. Mehrgrößen-Favicons in einer Datei.",
        },
        {
          title: "Datenschutz",
          desc: "Nur im Browser. Keine Uploads, kein Serverzugriff.",
        },
        {
          title: "Stapelverarbeitung",
          desc: "Ordner-Drops akzeptiert. Fehler blockieren die Warteschlange nicht.",
        },
      ],
    },
  },
  fr: {
    jpgToPng: {
      title: "Conseils",
      items: [
        {
          title: "JPG",
          desc: "Format universel. Fonctionne sur tous les appareils et plateformes.",
        },
        {
          title: "PNG",
          desc: "Sans perte avec transparence. Idéal pour l'édition et le design.",
        },
        {
          title: "Confidentialité",
          desc: "Uniquement dans le navigateur. Zéro téléchargements, zéro accès serveur.",
        },
        {
          title: "Traitement par lots",
          desc: "Dépôts de dossiers acceptés. Les échecs ne bloquent pas la file.",
        },
      ],
    },
    jpgToWebp: {
      title: "Conseils",
      items: [
        {
          title: "JPG",
          desc: "Format universel. Fonctionne sur tous les appareils et plateformes.",
        },
        {
          title: "WebP",
          desc: "Format moderne. 25-35% plus petit que JPG à la même qualité.",
        },
        {
          title: "Confidentialité",
          desc: "Uniquement dans le navigateur. Zéro téléchargements, zéro accès serveur.",
        },
        {
          title: "Traitement par lots",
          desc: "Dépôts de dossiers acceptés. Les échecs ne bloquent pas la file.",
        },
      ],
    },
    jpgToIco: {
      title: "Conseils",
      items: [
        {
          title: "JPG",
          desc: "Format universel. Fonctionne sur tous les appareils et plateformes.",
        },
        {
          title: "ICO",
          desc: "Format d'icône Windows. Favicons multi-tailles dans un seul fichier.",
        },
        {
          title: "Confidentialité",
          desc: "Uniquement dans le navigateur. Zéro téléchargements, zéro accès serveur.",
        },
        {
          title: "Traitement par lots",
          desc: "Dépôts de dossiers acceptés. Les échecs ne bloquent pas la file.",
        },
      ],
    },
  },
  es: {
    jpgToPng: {
      title: "Consejos",
      items: [
        {
          title: "JPG",
          desc: "Formato universal. Funciona en todos los dispositivos y plataformas.",
        },
        {
          title: "PNG",
          desc: "Sin pérdida con transparencia. Ideal para edición y diseño.",
        },
        {
          title: "Privacidad",
          desc: "Solo en el navegador. Cero cargas, cero acceso al servidor.",
        },
        {
          title: "Procesamiento por lotes",
          desc: "Se aceptan carpetas. Los fallos no bloquean la cola.",
        },
      ],
    },
    jpgToWebp: {
      title: "Consejos",
      items: [
        {
          title: "JPG",
          desc: "Formato universal. Funciona en todos los dispositivos y plataformas.",
        },
        {
          title: "WebP",
          desc: "Formato moderno. 25-35% más pequeño que JPG a la misma calidad.",
        },
        {
          title: "Privacidad",
          desc: "Solo en el navegador. Cero cargas, cero acceso al servidor.",
        },
        {
          title: "Procesamiento por lotes",
          desc: "Se aceptan carpetas. Los fallos no bloquean la cola.",
        },
      ],
    },
    jpgToIco: {
      title: "Consejos",
      items: [
        {
          title: "JPG",
          desc: "Formato universal. Funciona en todos los dispositivos y plataformas.",
        },
        {
          title: "ICO",
          desc: "Formato de icono de Windows. Favicons de varios tamaños en un archivo.",
        },
        {
          title: "Privacidad",
          desc: "Solo en el navegador. Cero cargas, cero acceso al servidor.",
        },
        {
          title: "Procesamiento por lotes",
          desc: "Se aceptan carpetas. Los fallos no bloquean la cola.",
        },
      ],
    },
  },
  it: {
    jpgToPng: {
      title: "Suggerimenti",
      items: [
        {
          title: "JPG",
          desc: "Formato universale. Funziona su ogni dispositivo e piattaforma.",
        },
        {
          title: "PNG",
          desc: "Senza perdita con trasparenza. Ideale per editing e design.",
        },
        {
          title: "Privacy",
          desc: "Solo nel browser. Zero caricamenti, zero accesso server.",
        },
        {
          title: "Batch",
          desc: "Drop di cartelle accettati. I fallimenti non bloccano la coda.",
        },
      ],
    },
    jpgToWebp: {
      title: "Suggerimenti",
      items: [
        {
          title: "JPG",
          desc: "Formato universale. Funziona su ogni dispositivo e piattaforma.",
        },
        {
          title: "WebP",
          desc: "Formato moderno. 25-35% più piccolo di JPG alla stessa qualità.",
        },
        {
          title: "Privacy",
          desc: "Solo nel browser. Zero caricamenti, zero accesso server.",
        },
        {
          title: "Batch",
          desc: "Drop di cartelle accettati. I fallimenti non bloccano la coda.",
        },
      ],
    },
    jpgToIco: {
      title: "Suggerimenti",
      items: [
        {
          title: "JPG",
          desc: "Formato universale. Funziona su ogni dispositivo e piattaforma.",
        },
        {
          title: "ICO",
          desc: "Formato icona Windows. Favicon multi-dimensione in un file.",
        },
        {
          title: "Privacy",
          desc: "Solo nel browser. Zero caricamenti, zero accesso server.",
        },
        {
          title: "Batch",
          desc: "Drop di cartelle accettati. I fallimenti non bloccano la coda.",
        },
      ],
    },
  },
  pt: {
    jpgToPng: {
      title: "Dicas",
      items: [
        {
          title: "JPG",
          desc: "Formato universal. Funciona em todos os dispositivos e plataformas.",
        },
        {
          title: "PNG",
          desc: "Sem perda com transparência. Ideal para edição e design.",
        },
        {
          title: "Privacidade",
          desc: "Apenas no navegador. Zero uploads, zero acesso ao servidor.",
        },
        {
          title: "Processamento em lote",
          desc: "Drops de pastas aceitos. Falhas não bloqueiam a fila.",
        },
      ],
    },
    jpgToWebp: {
      title: "Dicas",
      items: [
        {
          title: "JPG",
          desc: "Formato universal. Funciona em todos os dispositivos e plataformas.",
        },
        {
          title: "WebP",
          desc: "Formato moderno. 25-35% menor que JPG na mesma qualidade.",
        },
        {
          title: "Privacidade",
          desc: "Apenas no navegador. Zero uploads, zero acesso ao servidor.",
        },
        {
          title: "Processamento em lote",
          desc: "Drops de pastas aceitos. Falhas não bloqueiam a fila.",
        },
      ],
    },
    jpgToIco: {
      title: "Dicas",
      items: [
        {
          title: "JPG",
          desc: "Formato universal. Funciona em todos os dispositivos e plataformas.",
        },
        {
          title: "ICO",
          desc: "Formato de ícone do Windows. Favicons de vários tamanhos em um arquivo.",
        },
        {
          title: "Privacidade",
          desc: "Apenas no navegador. Zero uploads, zero acesso ao servidor.",
        },
        {
          title: "Processamento em lote",
          desc: "Drops de pastas aceitos. Falhas não bloqueiam a fila.",
        },
      ],
    },
  },
  ru: {
    jpgToPng: {
      title: "Подсказки",
      items: [
        {
          title: "JPG",
          desc: "Универсальный формат. Работает на любом устройстве и платформе.",
        },
        {
          title: "PNG",
          desc: "Без потерь с прозрачностью. Идеально для редактирования и дизайна.",
        },
        {
          title: "Конфиденциальность",
          desc: "Только в браузере. Ноль загрузок, ноль доступа к серверу.",
        },
        {
          title: "Пакетная обработка",
          desc: "Принимаются папки. Сбои не блокируют очередь.",
        },
      ],
    },
    jpgToWebp: {
      title: "Подсказки",
      items: [
        {
          title: "JPG",
          desc: "Универсальный формат. Работает на любом устройстве и платформе.",
        },
        {
          title: "WebP",
          desc: "Современный формат. На 25-35% меньше JPG при том же качестве.",
        },
        {
          title: "Конфиденциальность",
          desc: "Только в браузере. Ноль загрузок, ноль доступа к серверу.",
        },
        {
          title: "Пакетная обработка",
          desc: "Принимаются папки. Сбои не блокируют очередь.",
        },
      ],
    },
    jpgToIco: {
      title: "Подсказки",
      items: [
        {
          title: "JPG",
          desc: "Универсальный формат. Работает на любом устройстве и платформе.",
        },
        {
          title: "ICO",
          desc: "Формат иконок Windows. Фавиконы нескольких размеров в одном файле.",
        },
        {
          title: "Конфиденциальность",
          desc: "Только в браузере. Ноль загрузок, ноль доступа к серверу.",
        },
        {
          title: "Пакетная обработка",
          desc: "Принимаются папки. Сбои не блокируют очередь.",
        },
      ],
    },
  },
  hi: {
    jpgToPng: {
      title: "टिप्स",
      items: [
        {
          title: "JPG",
          desc: "सार्वभौमिक प्रारूप। हर डिवाइस और प्लेटफॉर्म पर काम करता है।",
        },
        {
          title: "PNG",
          desc: "पारदर्शिता के साथ लॉसलेस। संपादन और डिज़ाइन के लिए आदर्श।",
        },
        {
          title: "गोपनीयता",
          desc: "केवल ब्राउज़र में। जीरो अपलोड, जीरो सर्वर एक्सेस।",
        },
        {
          title: "बैच",
          desc: "फोल्डर ड्रॉप स्वीकार किए जाते हैं। विफलताएं कतार को ब्लॉक नहीं करतीं।",
        },
      ],
    },
    jpgToWebp: {
      title: "टिप्स",
      items: [
        {
          title: "JPG",
          desc: "सार्वभौमिक प्रारूप। हर डिवाइस और प्लेटफॉर्म पर काम करता है।",
        },
        {
          title: "WebP",
          desc: "आधुनिक प्रारूप। समान गुणवत्ता में JPG से 25-35% छोटा।",
        },
        {
          title: "गोपनीयता",
          desc: "केवल ब्राउज़र में। जीरो अपलोड, जीरो सर्वर एक्सेस।",
        },
        {
          title: "बैच",
          desc: "फोल्डर ड्रॉप स्वीकार किए जाते हैं। विफलताएं कतार को ब्लॉक नहीं करतीं।",
        },
      ],
    },
    jpgToIco: {
      title: "टिप्स",
      items: [
        {
          title: "JPG",
          desc: "सार्वभौमिक प्रारूप। हर डिवाइस और प्लेटफॉर्म पर काम करता है।",
        },
        {
          title: "ICO",
          desc: "Windows आइकन प्रारूप। एक फाइल में बहु-आकार फेविकॉन।",
        },
        {
          title: "गोपनीयता",
          desc: "केवल ब्राउज़र में। जीरो अपलोड, जीरो सर्वर एक्सेस।",
        },
        {
          title: "बैच",
          desc: "फोल्डर ड्रॉप स्वीकार किए जाते हैं। विफलताएं कतार को ब्लॉक नहीं करतीं।",
        },
      ],
    },
  },
}

// metadata 翻译
const metadataTranslations = {
  "zh-Hans": {
    jpgToPng: {
      title: "批量将 JPG 转换为 PNG — 免费、私密、浏览器端",
      description:
        "在浏览器中批量将 JPG 图片转换为 PNG 格式。无损品质，支持透明。无需上传，无需注册 — 您的文件始终保留在设备上。",
    },
    jpgToWebp: {
      title: "批量将 JPG 转换为 WebP — 免费、私密、浏览器端",
      description:
        "在浏览器中批量将 JPG 图片转换为 WebP 格式。文件更小，画质相同。无需上传，无需注册 — 您的文件始终保留在设备上。",
    },
    jpgToIco: {
      title: "批量将 JPG 转换为 ICO — 免费收藏夹图标生成器",
      description:
        "在浏览器中批量将 JPG 图片转换为 Windows ICO 图标。适用于收藏夹图标和应用程序图标。无需上传，无需注册 — 您的文件始终保留在设备上。",
    },
  },
  "zh-Hant": {
    jpgToPng: {
      title: "批量將 JPG 轉換為 PNG — 免費、私密、瀏覽器端",
      description:
        "在瀏覽器中批量將 JPG 圖片轉換為 PNG 格式。無損品質，支援透明。無需上傳，無需註冊 — 您的檔案始終保留在設備上。",
    },
    jpgToWebp: {
      title: "批量將 JPG 轉換為 WebP — 免費、私密、瀏覽器端",
      description:
        "在瀏覽器中批量將 JPG 圖片轉換為 WebP 格式。檔案更小，畫質相同。無需上傳，無需註冊 — 您的檔案始終保留在設備上。",
    },
    jpgToIco: {
      title: "批量將 JPG 轉換為 ICO — 免費收藏夾圖示產生器",
      description:
        "在瀏覽器中批量將 JPG 圖片轉換為 Windows ICO 圖示。適用於收藏夾圖示和應用程式圖示。無需上傳，無需註冊 — 您的檔案始終保留在設備上。",
    },
  },
  ja: {
    jpgToPng: {
      title: "JPG を PNG に一括変換 — 無料、プライベート、ブラウザベース",
      description:
        "ブラウザ内で JPG 画像を PNG 形式に一括変換。無損失品質、透明対応。アップロード不要、登録不要 — ファイルはデバイスに留まります。",
    },
    jpgToWebp: {
      title: "JPG を WebP に一括変換 — 無料、プライベート、ブラウザベース",
      description:
        "ブラウザ内で JPG 画像を WebP 形式に一括変換。より小さいファイル、同等の品質。アップロード不要、登録不要 — ファイルはデバイスに留まります。",
    },
    jpgToIco: {
      title: "JPG を ICO に一括変換 — 無料ファビコン作成ツール",
      description:
        "ブラウザ内で JPG 画像を Windows ICO アイコンに一括変換。ファビコンやアプリアイコンに最適。アップロード不要、登録不要 — ファイルはデバイスに留まります。",
    },
  },
  ko: {
    jpgToPng: {
      title: "JPG를 PNG로 일괄 변환 — 무료, 비공개, 브라우저 기반",
      description:
        "브라우저에서 JPG 이미지를 PNG 형식으로 일괄 변환합니다. 무손실 품질, 투명도 지원. 업로드 불필요, 가입 불필요 — 파일은 장치에 남아 있습니다.",
    },
    jpgToWebp: {
      title: "JPG를 WebP로 일괄 변환 — 무료, 비공개, 브라우저 기반",
      description:
        "브라우저에서 JPG 이미지를 WebP 형식으로 일괄 변환합니다. 더 작은 파일, 동일한 품질. 업로드 불필요, 가입 불필요 — 파일은 장치에 남아 있습니다.",
    },
    jpgToIco: {
      title: "JPG를 ICO로 일괄 변환 — 무료 파비콘 제작기",
      description:
        "브라우저에서 JPG 이미지를 Windows ICO 아이콘으로 일괄 변환합니다. 파비콘 및 앱 아이콘에 완벽합니다. 업로드 불필요, 가입 불필요 — 파일은 장치에 남아 있습니다.",
    },
  },
  de: {
    jpgToPng: {
      title:
        "JPG zu PNG stapelweise konvertieren — Kostenlos, privat, browserbasiert",
      description:
        "Konvertieren Sie JPG-Bilder stapelweise im Browser zu PNG. Verlustfreie Qualität, transparenzfähig. Kein Upload, keine Anmeldung — Ihre Dateien bleiben auf Ihrem Gerät.",
    },
    jpgToWebp: {
      title:
        "JPG zu WebP stapelweise konvertieren — Kostenlos, privat, browserbasiert",
      description:
        "Konvertieren Sie JPG-Bilder stapelweise im Browser zu WebP. Kleinere Dateien, gleiche Qualität. Kein Upload, keine Anmeldung — Ihre Dateien bleiben auf Ihrem Gerät.",
    },
    jpgToIco: {
      title:
        "JPG zu ICO stapelweise konvertieren — Kostenloser Favicon-Generator",
      description:
        "Konvertieren Sie JPG-Bilder stapelweise im Browser zu Windows ICO-Symbolen. Perfekt für Favicons und App-Symbole. Kein Upload, keine Anmeldung — Ihre Dateien bleiben auf Ihrem Gerät.",
    },
  },
  fr: {
    jpgToPng: {
      title:
        "Convertir JPG en PNG par lots — Gratuit, privé, basé sur le navigateur",
      description:
        "Convertissez les images JPG en PNG par lots dans le navigateur. Qualité sans perte, compatible transparence. Pas de téléchargement, pas d'inscription — vos fichiers restent sur votre appareil.",
    },
    jpgToWebp: {
      title:
        "Convertir JPG en WebP par lots — Gratuit, privé, basé sur le navigateur",
      description:
        "Convertissez les images JPG en WebP par lots dans le navigateur. Fichiers plus petits, même qualité. Pas de téléchargement, pas d'inscription — vos fichiers restent sur votre appareil.",
    },
    jpgToIco: {
      title: "Convertir JPG en ICO par lots — Générateur de favicon gratuit",
      description:
        "Convertissez les images JPG en icônes ICO Windows par lots dans le navigateur. Parfait pour les favicons et les icônes d'applications. Pas de téléchargement, pas d'inscription — vos fichiers restent sur votre appareil.",
    },
  },
  es: {
    jpgToPng: {
      title:
        "Convertir JPG a PNG en lotes — Gratis, privado, basado en navegador",
      description:
        "Convierta imágenes JPG a PNG en lotes en el navegador. Calidad sin pérdida, compatible con transparencia. Sin carga, sin registro — sus archivos permanecen en su dispositivo.",
    },
    jpgToWebp: {
      title:
        "Convertir JPG a WebP en lotes — Gratis, privado, basado en navegador",
      description:
        "Convierta imágenes JPG a WebP en lotes en el navegador. Archivos más pequeños, misma calidad. Sin carga, sin registro — sus archivos permanecen en su dispositivo.",
    },
    jpgToIco: {
      title: "Convertir JPG a ICO en lotes — Generador de favicon gratuito",
      description:
        "Convierta imágenes JPG a iconos ICO de Windows en lotes en el navegador. Perfecto para favicons e iconos de aplicaciones. Sin carga, sin registro — sus archivos permanecen en su dispositivo.",
    },
  },
  it: {
    jpgToPng: {
      title:
        "Converti JPG in PNG in batch — Gratuito, privato, basato su browser",
      description:
        "Converti immagini JPG in PNG in batch nel browser. Qualità senza perdita, compatibile con trasparenza. Nessun caricamento, nessuna registrazione — i tuoi file rimangono sul tuo dispositivo.",
    },
    jpgToWebp: {
      title:
        "Converti JPG in WebP in batch — Gratuito, privato, basato su browser",
      description:
        "Converti immagini JPG in WebP in batch nel browser. File più piccoli, stessa qualità. Nessun caricamento, nessuna registrazione — i tuoi file rimangono sul tuo dispositivo.",
    },
    jpgToIco: {
      title: "Converti JPG in ICO in batch — Generatore di favicon gratuito",
      description:
        "Converti immagini JPG in icone ICO Windows in batch nel browser. Perfetto per favicon e icone di app. Nessun caricamento, nessuna registrazione — i tuoi file rimangono sul tuo dispositivo.",
    },
  },
  pt: {
    jpgToPng: {
      title:
        "Converter JPG para PNG em lote — Gratuito, privado, baseado em navegador",
      description:
        "Converta imagens JPG para PNG em lote no navegador. Qualidade sem perda, compatível com transparência. Sem upload, sem cadastro — seus arquivos permanecem no seu dispositivo.",
    },
    jpgToWebp: {
      title:
        "Converter JPG para WebP em lote — Gratuito, privado, baseado em navegador",
      description:
        "Converta imagens JPG para WebP em lote no navegador. Arquivos menores, mesma qualidade. Sem upload, sem cadastro — seus arquivos permanecem no seu dispositivo.",
    },
    jpgToIco: {
      title: "Converter JPG para ICO em lote — Gerador de favicon gratuito",
      description:
        "Converta imagens JPG para ícones ICO do Windows em lote no navegador. Perfeito para favicons e ícones de aplicativos. Sem upload, sem cadastro — seus arquivos permanecem no seu dispositivo.",
    },
  },
  ru: {
    jpgToPng: {
      title:
        "Пакетное конвертирование JPG в PNG — Бесплатно, конфиденциально, в браузере",
      description:
        "Конвертируйте JPG-изображения в PNG пакетно прямо в браузере. Без потерь, с поддержкой прозрачности. Без загрузки, без регистрации — ваши файлы остаются на устройстве.",
    },
    jpgToWebp: {
      title:
        "Пакетное конвертирование JPG в WebP — Бесплатно, конфиденциально, в браузере",
      description:
        "Конвертируйте JPG-изображения в WebP пакетно прямо в браузере. Меньшие файлы, та же качество. Без загрузки, без регистрации — ваши файлы остаются на устройстве.",
    },
    jpgToIco: {
      title:
        "Пакетное конвертирование JPG в ICO — Бесплатный генератор фавиконов",
      description:
        "Конвертируйте JPG-изображения в ICO-иконки Windows пакетно прямо в браузере. Отлично подходит для фавиконов и иконок приложений. Без загрузки, без регистрации — ваши файлы остаются на устройстве.",
    },
  },
  hi: {
    jpgToPng: {
      title: "JPG को PNG में बैच कन्वर्ट करें — मुफ्त, निजी, ब्राउज़र-आधारित",
      description:
        "ब्राउज़र में JPG इमेज को PNG फॉर्मेट में बैच में कन्वर्ट करें। लॉसलेस क्वालिटी, पारदर्शिता-तैयार। कोई अपलोड नहीं, कोई साइनअप नहीं — आपकी फाइलें आपके डिवाइस पर रहती हैं।",
    },
    jpgToWebp: {
      title: "JPG को WebP में बैच कन्वर्ट करें — मुफ्त, निजी, ब्राउज़र-आधारित",
      description:
        "ब्राउज़र में JPG इमेज को WebP फॉर्मेट में बैच में कन्वर्ट करें। छोटी फाइलें, समान गुणवत्ता। कोई अपलोड नहीं, कोई साइनअप नहीं — आपकी फाइलें आपके डिवाइस पर रहती हैं।",
    },
    jpgToIco: {
      title: "JPG को ICO में बैच कन्वर्ट करें — मुफ्त फेविकॉन निर्माता",
      description:
        "ब्राउज़र में JPG इमेज को Windows ICO आइकन में बैच में कन्वर्ट करें। फेविकॉन और ऐप आइकन के लिए बेहतरीन। कोई अपलोड नहीं, कोई साइनअप नहीं — आपकी फाइलें आपके डिवाइस पर रहती हैं।",
    },
  },
}

// 更新 tools 部分的 hero 文案
function updateToolsHero(data, locale) {
  const ht = heroTranslations[locale]
  const ts = toolSpecific[locale]
  if (!ht || !ts) return

  for (const tool of ["jpgToPng", "jpgToWebp", "jpgToIco"]) {
    if (!data.tools[tool]) continue
    const t = data.tools[tool]
    const spec = ts[tool]

    t.chooseImages = ht.chooseImages
    t.chooseFolder = ht.chooseFolder
    t.convert = ht.convert
    t.quality = ht.quality
    t.qualityHint = spec.qualityHint
    t.uploadTitle = ht.uploadTitle
    t.dropzoneTitle = spec.dropzoneTitle
    t.dropzoneActive = ht.dropzoneActive
    t.dropzoneHint = spec.dropzoneHint
    t.dropzoneTitleWithFiles = t.dropzoneTitleWithFiles // 保持英文模板中的 {count} 格式
    t.dropzoneHintWithFiles = ht.dropzoneHintWithFiles
    t.filesAdded = spec.filesAdded
    t.fileAdded = spec.fileAdded
    t.fileListTitle = t.fileListTitle // 保持 {count} 格式
    t.pendingCount = spec.pendingCount
    t.doneCount = spec.doneCount
    t.failedCount = spec.failedCount
    t.noHeicFound = spec.noHeicFound
    t.downloadAll = ht.downloadAll
    t.clearFailed = ht.clearFailed
    t.clearAll = ht.clearAll
    t.tipsTitle = ht.tipsTitle
    t.clearAllModalTitle = ht.clearAllModalTitle
    t.clearAllModalDescription = ht.clearAllModalDescription
    t.cancel = ht.cancel
    t.confirmClear = ht.confirmClear
    t.removeModalTitle = ht.removeModalTitle
    t.removeModalDescription = ht.removeModalDescription
    t.confirmRemove = ht.confirmRemove
    t.statusPending = ht.statusPending
    t.statusQueued = ht.statusQueued
    t.statusConverting = ht.statusConverting
    t.statusDone = ht.statusDone
    t.statusError = ht.statusError
    t.queuedCount = spec.queuedCount
    t.convertingCount = spec.convertingCount
    if (!t.error) t.error = {}
    t.error.unsupported = ht.errorUnsupported
    t.error.actuallyFormat = ht.errorActuallyFormat
    t.error.conversionFailed = ht.errorConversionFailed
  }
}

// 更新 sidebar
function updateSidebar(data, locale) {
  const st = sidebarTranslations[locale]
  if (!st) return
  const tools = data.sidebar.tools
  if (!tools) return
  tools.jpgToPng = st.jpgToPng
  tools.jpgToPngDesc = st.jpgToPngDesc
  tools.jpgToWebp = st.jpgToWebp
  tools.jpgToWebpDesc = st.jpgToWebpDesc
  tools.jpgToIco = st.jpgToIco
  tools.jpgToIcoDesc = st.jpgToIcoDesc
}

// 更新 howTo
function updateHowTo(data, locale) {
  const ht = howToTranslations[locale]
  if (!ht) return
  const tools = data.howTo.tools
  if (!tools) return
  for (const tool of ["jpgToPng", "jpgToWebp", "jpgToIco"]) {
    if (tools[tool] && ht[tool]) {
      tools[tool].heading = ht[tool].heading
      for (let i = 0; i < ht[tool].steps.length; i++) {
        if (tools[tool].steps[i]) {
          tools[tool].steps[i].title = ht[tool].steps[i].title
          tools[tool].steps[i].description = ht[tool].steps[i].description
        }
      }
    }
  }
}

// 更新 about
function updateAbout(data, locale) {
  const at = aboutTranslations[locale]
  if (!at) return
  const tools = data.about.tools
  if (!tools) return
  for (const tool of ["jpgToPng", "jpgToWebp", "jpgToIco"]) {
    if (tools[tool] && at[tool]) {
      tools[tool].heading = at[tool].heading
      for (let i = 0; i < at[tool].paragraphs.length; i++) {
        if (tools[tool].paragraphs[i] !== undefined) {
          tools[tool].paragraphs[i] = at[tool].paragraphs[i]
        }
      }
    }
  }
}

// 更新 tips
function updateTips(data, locale) {
  const tt = tipsTranslations[locale]
  if (!tt) return
  const tools = data.tips.tools
  if (!tools) return
  for (const tool of ["jpgToPng", "jpgToWebp", "jpgToIco"]) {
    if (tools[tool] && tt[tool]) {
      tools[tool].title = tt[tool].title
      for (let i = 0; i < tt[tool].items.length; i++) {
        if (tools[tool].items[i]) {
          tools[tool].items[i].title = tt[tool].items[i].title
          tools[tool].items[i].desc = tt[tool].items[i].desc
        }
      }
    }
  }
}

// 更新 metadata
function updateMetadata(data, locale) {
  const mt = metadataTranslations[locale]
  if (!mt) return
  const tools = data.metadata.tools
  if (!tools) return
  for (const tool of ["jpgToPng", "jpgToWebp", "jpgToIco"]) {
    if (tools[tool] && mt[tool]) {
      tools[tool].title = mt[tool].title
      tools[tool].description = mt[tool].description
    }
  }
}

// 主流程
for (const locale of locales) {
  const filePath = path.join(messagesDir, `${locale}.json`)
  const raw = fs.readFileSync(filePath, "utf-8")
  const data = JSON.parse(raw)

  updateToolsHero(data, locale)
  updateSidebar(data, locale)
  updateHowTo(data, locale)
  updateAbout(data, locale)
  updateTips(data, locale)
  updateMetadata(data, locale)

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf-8")
  console.log(`Updated ${locale}.json`)
}

console.log("All locale files updated!")
