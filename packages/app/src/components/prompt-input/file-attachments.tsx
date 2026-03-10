import { Component, For, Show } from "solid-js"
import { Icon } from "@opencode-ai/ui/icon"
import type { FileAttachmentPart } from "@/context/prompt"

type PromptFileAttachmentsProps = {
  attachments: FileAttachmentPart[]
  onOpen: (attachment: FileAttachmentPart) => void
  onRemove: (id: string) => void
  removeLabel: string
}

const fallbackClass = "size-16 rounded-md bg-surface-base flex items-center justify-center border border-border-base"
const iconClass = "size-8 text-text-weak"
const removeClass =
  "absolute -top-1.5 -right-1.5 size-5 rounded-full bg-surface-raised-stronger-non-alpha border border-border-base flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-surface-raised-base-hover"
const nameClass = "absolute bottom-0 left-0 right-0 px-1 py-0.5 bg-black/50 rounded-b-md"

// 获取文件图标
const getFileIcon = (filename: string, mime: string) => {
  const extension = filename.split('.').pop()?.toLowerCase() || ''
  const mimePrefix = mime.split('/')[0]

  if (mimePrefix === 'image') return 'photo'
  if (mimePrefix === 'video') return 'play-circle'
  if (mimePrefix === 'audio') return 'music'
  if (mime === 'application/pdf') return 'file-pdf'
  if (mime === 'application/zip' || mime === 'application/x-rar-compressed' || mime === 'application/x-tar') return 'folder-zip'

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
    case 'xml': return 'code'
    default: return 'file'
  }
}

export const PromptFileAttachments: Component<PromptFileAttachmentsProps> = (props) => {
  return (
    <Show when={props.attachments.length > 0}>
      <div class="flex flex-wrap gap-2 px-3 pt-3">
        <For each={props.attachments}>
          {(attachment) => (
            <div class="relative group">
              <Show
                when={attachment.dataUrl && (attachment.mime.startsWith("image/") || attachment.mime.startsWith("text/") || attachment.mime.includes("json") || attachment.mime.includes("javascript"))}
                fallback={
                  <div class={fallbackClass}>
                    <Icon name={getFileIcon(attachment.filename, attachment.mime)} class={iconClass} />
                  </div>
                }
              >
                {attachment.mime.startsWith("image/") ? (
                  <img
                    src={attachment.dataUrl}
                    alt={attachment.filename}
                    class="size-16 rounded-md object-cover border border-border-base hover:border-border-strong-base transition-colors"
                    onClick={() => props.onOpen(attachment)}
                  />
                ) : (
                  <div
                    class="size-16 rounded-md bg-surface-base border border-border-base hover:border-border-strong-base transition-colors p-2 flex items-center justify-center cursor-pointer"
                    onClick={() => props.onOpen(attachment)}
                  >
                    <pre class="text-xs text-text-weak overflow-hidden text-ellipsis">{attachment.dataUrl?.substring(0, 100)}{attachment.dataUrl && attachment.dataUrl.length > 100 ? '...' : ''}</pre>
                  </div>
                )}
              </Show>
              <button
                type="button"
                onClick={() => props.onRemove(attachment.id)}
                class={removeClass}
                aria-label={props.removeLabel}
              >
                <Icon name="close" class="size-3 text-text-weak" />
              </button>
              <div class={nameClass}>
                <span class="text-10-regular text-white truncate block">{attachment.filename}</span>
                {attachment.size && (
                  <span class="text-9-regular text-white/70 block mt-0.5">
                    {(attachment.size / 1024).toFixed(1)} KB
                  </span>
                )}
              </div>
            </div>
          )}
        </For>
      </div>
    </Show>
  )
}