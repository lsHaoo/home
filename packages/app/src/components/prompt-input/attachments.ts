import { onCleanup, onMount } from "solid-js"
import { showToast } from "@opencode-ai/ui/toast"
import { usePrompt, type ContentPart, type ImageAttachmentPart } from "@/context/prompt"
import { useLanguage } from "@/context/language"
import { uuid } from "@/utils/uuid"
import { getCursorPosition } from "./editor-dom"

export const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp"]
// 支持所有文件类型
export const ACCEPTED_FILE_TYPES = [
  // 图片文件
  ...ACCEPTED_IMAGE_TYPES,
  "application/pdf",
  // 文档文件
  "text/plain",
  "application/json",
  "application/javascript",
  "text/javascript",
  "text/html",
  "text/css",
  "application/xml",
  "text/xml",
  "application/x-markdown",
  "text/markdown",
  // 办公文档（支持基本文本提取）
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  // 代码文件
  "application/x-python-code",
  "text/x-python",
  "application/x-javascript",
  "text/x-java-source",
  "application/x-csrc",
  "text/x-c",
  "application/x-c++src",
  "text/x-c++",
  "text/x-shellscript",
  "application/x-sh",
  // 压缩文件
  "application/zip",
  "application/x-rar-compressed",
  "application/x-tar",
  "application/gzip",
  // 其他常见文件类型
  "application/octet-stream",
  "text/csv",
  "application/x-yaml",
  "text/yaml",
  "application/x-sql"
]
const LARGE_PASTE_CHARS = 8000
const LARGE_PASTE_BREAKS = 120

function largePaste(text: string) {
  if (text.length >= LARGE_PASTE_CHARS) return true
  let breaks = 0
  for (const char of text) {
    if (char !== "\n") continue
    breaks += 1
    if (breaks >= LARGE_PASTE_BREAKS) return true
  }
  return false
}

type PromptAttachmentsInput = {
  editor: () => HTMLDivElement | undefined
  isFocused: () => boolean
  isDialogActive: () => boolean
  setDraggingType: (type: "image" | "@mention" | null) => void
  focusEditor: () => void
  addPart: (part: ContentPart) => boolean
  readClipboardImage?: () => Promise<File | null>
}

export function createPromptAttachments(input: PromptAttachmentsInput) {
  const prompt = usePrompt()
  const language = useLanguage()

  const addImageAttachment = async (file: File) => {
    if (!ACCEPTED_FILE_TYPES.includes(file.type)) return

    const reader = new FileReader()
    reader.onload = () => {
      const editor = input.editor()
      if (!editor) return
      const dataUrl = reader.result as string
      const attachment: ImageAttachmentPart = {
        type: "image",
        id: uuid(),
        filename: file.name,
        mime: file.type,
        dataUrl,
      }
      const cursorPosition = prompt.cursor() ?? getCursorPosition(editor)
      prompt.set([...prompt.current(), attachment], cursorPosition)
    }
    reader.readAsDataURL(file)
  }

  // 通用文件处理函数，支持所有文件类型
  const addFileAttachment = async (file: File) => {
    console.log("📁 File upload started:", {
      name: file.name,
      type: file.type,
      size: file.size,
      lastModified: file.lastModified
    })

    // 检查文件大小（限制为50MB）
    const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB
    if (file.size > MAX_FILE_SIZE) {
      showToast({
        title: "文件过大",
        description: `文件大小不能超过50MB，当前文件大小: ${(file.size / 1024 / 1024).toFixed(2)}MB`,
      })
      return
    }

    const editor = input.editor()
    if (!editor) return

    const filePart = {
      type: "file",
      id: uuid(),
      filename: file.name,
      mime: file.type,
      size: file.size,
    } as FileAttachmentPart

    // 对于图片文件，添加预览
    if (file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = () => {
        filePart.dataUrl = reader.result as string
        addFileToPrompt(filePart)
      }
      reader.readAsDataURL(file)
    }
    // 对于文本文件，读取内容
    else if (file.type.startsWith("text/") ||
             file.type === "application/json" ||
             file.type === "application/javascript" ||
             file.name.endsWith(".js") ||
             file.name.endsWith(".json") ||
             file.name.endsWith(".md") ||
             file.name.endsWith(".txt") ||
             file.name.endsWith(".html") ||
             file.name.endsWith(".css") ||
             file.name.endsWith(".py") ||
             file.name.endsWith(".java") ||
             file.name.endsWith(".cpp") ||
             file.name.endsWith(".c") ||
             file.name.endsWith(".go") ||
             file.name.endsWith(".rs") ||
             file.name.endsWith(".sh") ||
             file.name.endsWith(".yaml") ||
             file.name.endsWith(".yml") ||
             file.name.endsWith(".sql")) {
      const reader = new FileReader()
      reader.onload = () => {
        try {
          const content = reader.result as string
          // 对于大文本文件，只存储部分内容或转换为Base64
          if (content.length > 50000) {
            filePart.base64 = btoa(content)
          } else {
            filePart.dataUrl = `data:${file.type};charset=utf-8,${encodeURIComponent(content)}`
          }
          addFileToPrompt(filePart)
        } catch (error) {
          console.error("Failed to read file:", error)
          // 即使读取失败，仍然添加文件引用
          addFileToPrompt(filePart)
        }
      }
      reader.readAsText(file)
    } else {
      // 对于二进制文件，使用Base64编码
      const reader = new FileReader()
      reader.onload = () => {
        try {
          const arrayBuffer = reader.result as ArrayBuffer
          const bytes = new Uint8Array(arrayBuffer)
          let binary = ''
          for (let i = 0; i < bytes.byteLength; i++) {
            binary += String.fromCharCode(bytes[i])
          }
          filePart.base64 = btoa(binary)
          addFileToPrompt(filePart)
        } catch (error) {
          console.error('Failed to encode file:', error)
          addFileToPrompt(filePart)
        }
      }
      reader.readAsArrayBuffer(file)
    }
  }

  const addFileToPrompt = (filePart: FileAttachmentPart) => {
    const cursorPosition = prompt.cursor() ?? getCursorPosition(editor)
    // 添加content字段以兼容PartBase
    const enhancedFilePart = {
      ...filePart,
      content: `@${filePart.filename}`,
      start: 0,
      end: filePart.filename.length + 1
    }
    prompt.set([...prompt.current(), enhancedFilePart], cursorPosition)
  }

  const removeImageAttachment = (id: string) => {
    const current = prompt.current()
    const next = current.filter((part) => part.type !== "image" || part.id !== id)
    prompt.set(next, prompt.cursor())
  }

  const handlePaste = async (event: ClipboardEvent) => {
    if (!input.isFocused()) return
    const clipboardData = event.clipboardData
    if (!clipboardData) return

    event.preventDefault()
    event.stopPropagation()

    const items = Array.from(clipboardData.items)
    const fileItems = items.filter((item) => item.kind === "file")
    const imageItems = fileItems.filter((item) => item.type.startsWith("image/"))

    if (imageItems.length > 0) {
      for (const item of imageItems) {
        const file = item.getAsFile()
        if (file) await addFileAttachment(file)
      }
      return
    }

    if (fileItems.length > 0) {
      // 支持所有文件类型的粘贴
      for (const item of fileItems) {
        const file = item.getAsFile()
        if (file) await addFileAttachment(file)
      }
      return
    }

    const plainText = clipboardData.getData("text/plain") ?? ""

    // Desktop: Browser clipboard has no images and no text, try platform's native clipboard for images
    if (input.readClipboardImage && !plainText) {
      const file = await input.readClipboardImage()
      if (file) {
        await addImageAttachment(file)
        return
      }
    }

    if (!plainText) return

    if (largePaste(plainText)) {
      if (input.addPart({ type: "text", content: plainText, start: 0, end: 0 })) return
      input.focusEditor()
      if (input.addPart({ type: "text", content: plainText, start: 0, end: 0 })) return
    }

    const inserted = typeof document.execCommand === "function" && document.execCommand("insertText", false, plainText)
    if (inserted) return

    input.addPart({ type: "text", content: plainText, start: 0, end: 0 })
  }

  const handleGlobalDragOver = (event: DragEvent) => {
    if (input.isDialogActive()) return

    event.preventDefault()
    const hasFiles = event.dataTransfer?.types.includes("Files")
    const hasText = event.dataTransfer?.types.includes("text/plain")
    if (hasFiles) {
      input.setDraggingType("image")
    } else if (hasText) {
      input.setDraggingType("@mention")
    }
  }

  const handleGlobalDragLeave = (event: DragEvent) => {
    if (input.isDialogActive()) return
    if (!event.relatedTarget) {
      input.setDraggingType(null)
    }
  }

  const handleGlobalDrop = async (event: DragEvent) => {
    if (input.isDialogActive()) return

    event.preventDefault()
    input.setDraggingType(null)

    const plainText = event.dataTransfer?.getData("text/plain")
    const filePrefix = "file:"
    if (plainText?.startsWith(filePrefix)) {
      const filePath = plainText.slice(filePrefix.length)
      input.focusEditor()
      input.addPart({ type: "file", path: filePath, content: "@" + filePath, start: 0, end: 0 })
      return
    }

    const dropped = event.dataTransfer?.files
    if (!dropped) return

    console.log("🎯 Drop event:", {
      filesCount: dropped.length,
      files: Array.from(dropped).map(f => ({ name: f.name, type: f.type }))
    })

    for (const file of Array.from(dropped)) {
      await addFileAttachment(file)
    }
  }

  onMount(() => {
    document.addEventListener("dragover", handleGlobalDragOver)
    document.addEventListener("dragleave", handleGlobalDragLeave)
    document.addEventListener("drop", handleGlobalDrop)
  })

  onCleanup(() => {
    document.removeEventListener("dragover", handleGlobalDragOver)
    document.removeEventListener("dragleave", handleGlobalDragLeave)
    document.removeEventListener("drop", handleGlobalDrop)
  })

  return {
    addImageAttachment,
    removeImageAttachment,
    addFileAttachment,
    handlePaste,
  }
}
