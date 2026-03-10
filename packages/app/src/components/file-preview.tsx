import { Component, Show } from "solid-js"
import { Dialog } from "@opencode-ai/ui/dialog"
import { Icon } from "@opencode-ai/ui/icon"
import type { FileAttachmentPart } from "@/context/prompt"

interface FilePreviewProps {
  file: FileAttachmentPart
  isOpen: boolean
  onClose: () => void
}

export const FilePreview: Component<FilePreviewProps> = (props) => {
  return (
    <Dialog open={props.isOpen} onOpenChange={props.onClose} class="max-w-4xl">
      <div class="p-6">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h3 class="text-lg font-medium flex items-center gap-2">
              <Icon name={getFileIcon(props.file.filename, props.file.mime)} />
              {props.file.filename}
            </h3>
            <p class="text-sm text-text-weak mt-1">
              {(props.file.size / 1024).toFixed(2)} KB • {props.file.mime}
            </p>
          </div>
          <button
            onClick={props.onClose}
            class="p-2 hover:bg-surface-base rounded-lg transition-colors"
            aria-label="Close preview"
          >
            <Icon name="close" class="size-5" />
          </button>
        </div>

        <div class="bg-surface-base rounded-lg p-4 max-h-96 overflow-auto">
          <Show
            when={props.file.dataUrl && (
              props.file.mime.startsWith("text/") ||
              props.file.mime.includes("json") ||
              props.file.mime.includes("javascript") ||
              props.file.mime.includes("xml") ||
              props.file.mime.includes("html") ||
              props.file.mime.includes("css")
            )}
            fallback={
              <div class="flex flex-col items-center justify-center h-64 text-center">
                <Icon name="file" class="size-16 text-text-weak mb-4" />
                <p class="text-text-weak">
                  {props.file.mime.startsWith("image/") ? "Image preview not available" : "File content preview not available for this file type"}
                </p>
                <p class="text-sm text-text-weak mt-2">
                  {props.file.mime.startsWith("image/") ? "Click to download the image" : "The file is stored and can be referenced in your conversation"}
                </p>
              </div>
            }
          >
            <pre class="whitespace-pre-wrap text-sm font-mono">
              {props.file.mime.startsWith("text/") || props.file.mime.includes("json") || props.file.mime.includes("javascript")
                ? decodeURIComponent(props.file.dataUrl!.replace(/^data:[^,]+,/, ''))
                : props.file.dataUrl}
            </pre>
          </Show>
        </div>

        <div class="mt-4 flex justify-end gap-2">
          <button
            onClick={() => {
              downloadFile(props.file)
            }}
            class="px-4 py-2 bg-primary-base text-primary-foreground rounded-lg hover:bg-primary-strong transition-colors flex items-center gap-2"
          >
            <Icon name="download" class="size-4" />
            Download
          </button>
        </div>
      </div>
    </Dialog>
  )
}

function getFileIcon(filename: string, mime: string) {
  const extension = filename.split('.').pop()?.toLowerCase() || ''
  const mimePrefix = mime.split('/')[0]

  if (mimePrefix === 'image') return 'photo'
  if (mimePrefix === 'video') return 'play-circle'
  if (mimePrefix === 'audio') return 'music'
  if (mime === 'application/pdf') return 'file-pdf'
  if (mime === 'application/zip' || mime === 'application/x-rar-compressed') return 'folder-zip'

  switch (extension) {
    case 'js': return 'code'
    case 'ts': return 'code'
    case 'jsx': return 'code'
    case 'tsx': return 'code'
    case 'py': return 'code'
    case 'java': return 'code'
    case 'cpp': return 'code'
    case 'c': return 'code'
    case 'go': return 'code'
    case 'rs': return 'code'
    case 'sh': return 'terminal'
    case 'html': return 'code'
    case 'css': return 'code'
    case 'json': return 'code'
    case 'md': return 'markdown'
    case 'txt': return 'file-text'
    case 'docx': return 'file-word'
    case 'xlsx': return 'file-excel'
    case 'pptx': return 'file-powerpoint'
    case 'sql': return 'database'
    case 'yaml': return 'settings'
    case 'yml': return 'settings'
    default: return 'file'
  }
}

function downloadFile(file: FileAttachmentPart) {
  const link = document.createElement('a')
  if (file.dataUrl?.startsWith('data:')) {
    link.href = file.dataUrl
    link.download = file.filename
    link.click()
  } else if (file.base64) {
    const blob = new Blob([atob(file.base64)], { type: file.mime })
    link.href = URL.createObjectURL(blob)
    link.download = file.filename
    link.click()
    URL.revokeObjectURL(link.href)
  }
}