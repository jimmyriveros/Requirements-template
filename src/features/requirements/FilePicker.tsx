import { useEffect, useMemo, useRef, useState } from 'react'
import {
  FileArchive,
  FileText,
  FileType,
  Folder,
  MonitorSmartphone,
  Trash2,
  Upload,
  FilePlus,
  FolderPlus,
} from 'lucide-react'
import type { UploadItem } from './api'
import { detectFileKind } from './api'
import type { FileKind } from '@/lib/types'
import { useI18n } from '@/i18n/I18nContext'
import { Button } from '@/components/ui/Button'
import { cn, formatBytes } from '@/lib/utils'

function kindIcon(kind: FileKind) {
  switch (kind) {
    case 'mockup':
      return MonitorSmartphone
    case 'zip':
      return FileArchive
    case 'pdf':
      return FileType
    case 'doc':
      return FileText
    default:
      return FileText
  }
}

interface Props {
  value: UploadItem[]
  onChange: (items: UploadItem[]) => void
}

export function FilePicker({ value, onChange }: Props) {
  const { t } = useI18n()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const folderInputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)

  // Activa la selección de carpetas en el input (no tipado en React).
  useEffect(() => {
    const el = folderInputRef.current
    if (el) {
      el.setAttribute('webkitdirectory', '')
      el.setAttribute('directory', '')
    }
  }, [])

  function addFiles(fileList: FileList | null, asFolder: boolean) {
    if (!fileList || fileList.length === 0) return
    const newItems: UploadItem[] = Array.from(fileList).map((file) => {
      const relativePath = (file as File & { webkitRelativePath?: string })
        .webkitRelativePath
      return {
        file,
        relativePath: asFolder && relativePath ? relativePath : undefined,
        isFolder: asFolder,
      }
    })
    // Evita duplicados por nombre+ruta.
    const key = (i: UploadItem) => `${i.relativePath ?? i.file.name}:${i.file.size}`
    const existing = new Set(value.map(key))
    onChange([...value, ...newItems.filter((i) => !existing.has(key(i)))])
  }

  function removeIndividual(item: UploadItem) {
    onChange(value.filter((i) => i !== item))
  }

  function removeFolder(folderName: string) {
    onChange(
      value.filter((i) => topFolder(i.relativePath) !== folderName || !i.isFolder),
    )
  }

  // Agrupa: carpetas (por primer segmento) + archivos sueltos.
  const { folders, singles } = useMemo(() => {
    const folderMap = new Map<string, UploadItem[]>()
    const singleFiles: UploadItem[] = []
    for (const item of value) {
      const top = item.isFolder ? topFolder(item.relativePath) : null
      if (top) {
        const arr = folderMap.get(top) ?? []
        arr.push(item)
        folderMap.set(top, arr)
      } else {
        singleFiles.push(item)
      }
    }
    return { folders: folderMap, singles: singleFiles }
  }, [value])

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          addFiles(e.dataTransfer.files, false)
        }}
        className={cn(
          'flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary/30 px-6 py-8 text-center transition-colors',
          dragOver && 'border-primary bg-accent/40',
        )}
      >
        <Upload className="mb-2 h-6 w-6 text-muted-foreground" />
        <p className="text-sm font-medium">{t('filePicker.dropHint')}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {t('filePicker.dropSub')}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <FilePlus className="h-4 w-4" />
            {t('filePicker.uploadFiles')}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => folderInputRef.current?.click()}
          >
            <FolderPlus className="h-4 w-4" />
            {t('filePicker.uploadFolder')}
          </Button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          hidden
          onChange={(e) => {
            addFiles(e.target.files, false)
            e.target.value = ''
          }}
        />
        <input
          ref={folderInputRef}
          type="file"
          multiple
          hidden
          onChange={(e) => {
            addFiles(e.target.files, true)
            e.target.value = ''
          }}
        />
      </div>

      {(folders.size > 0 || singles.length > 0) && (
        <ul className="space-y-2">
          {[...folders.entries()].map(([name, items]) => {
            const totalSize = items.reduce((s, i) => s + i.file.size, 0)
            return (
              <li
                key={`folder:${name}`}
                className="flex items-center gap-3 rounded-md border border-border bg-card p-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                  <Folder className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{name}/</p>
                  <p className="text-xs text-muted-foreground">
                    {t('filePicker.mockupMeta', {
                      count: items.length,
                      size: formatBytes(totalSize),
                    })}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFolder(name)}
                  className="rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-destructive"
                  title={t('filePicker.removeFolder')}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            )
          })}

          {singles.map((item, idx) => {
            const kind = detectFileKind(item.file.name, false)
            const Icon = kindIcon(kind)
            return (
              <li
                key={`file:${item.file.name}:${idx}`}
                className="flex items-center gap-3 rounded-md border border-border bg-card p-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {item.file.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t(`fileKind.${kind}`)} · {formatBytes(item.file.size)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeIndividual(item)}
                  className="rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-destructive"
                  title={t('filePicker.removeFile')}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function topFolder(relativePath?: string): string | null {
  if (!relativePath) return null
  const idx = relativePath.indexOf('/')
  return idx === -1 ? relativePath : relativePath.slice(0, idx)
}
