import { supabase, FILES_BUCKET } from '@/lib/supabase'
import type {
  Requirement,
  RequirementFile,
  RequirementInput,
  RequirementWithFiles,
  FileKind,
} from '@/lib/types'

async function requireUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser()
  if (error || !data.user) throw new Error('No hay sesión activa.')
  return data.user.id
}

export async function listRequirements(): Promise<Requirement[]> {
  const { data, error } = await supabase
    .from('requirements')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data as Requirement[]
}

export async function getRequirement(
  id: string,
): Promise<RequirementWithFiles> {
  const [{ data: req, error: reqErr }, { data: files, error: filesErr }] =
    await Promise.all([
      supabase.from('requirements').select('*').eq('id', id).single(),
      supabase
        .from('requirement_files')
        .select('*')
        .eq('requirement_id', id)
        .order('created_at', { ascending: true }),
    ])
  if (reqErr) throw reqErr
  if (filesErr) throw filesErr
  return { ...(req as Requirement), files: (files as RequirementFile[]) ?? [] }
}

export async function createRequirement(
  input: RequirementInput,
): Promise<Requirement> {
  const userId = await requireUserId()
  const { data, error } = await supabase
    .from('requirements')
    .insert({ ...input, user_id: userId })
    .select('*')
    .single()
  if (error) throw error
  return data as Requirement
}

export async function updateRequirement(
  id: string,
  input: Partial<RequirementInput>,
): Promise<Requirement> {
  const { data, error } = await supabase
    .from('requirements')
    .update(input)
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw error
  return data as Requirement
}

export async function deleteRequirement(id: string): Promise<void> {
  // Borra primero los archivos del Storage asociados.
  const { data: files } = await supabase
    .from('requirement_files')
    .select('storage_path')
    .eq('requirement_id', id)
  if (files && files.length > 0) {
    await supabase.storage
      .from(FILES_BUCKET)
      .remove(files.map((f) => f.storage_path))
  }
  const { error } = await supabase.from('requirements').delete().eq('id', id)
  if (error) throw error
}

// ---- Archivos ----

export function detectFileKind(fileName: string, isFolder: boolean): FileKind {
  if (isFolder) return 'mockup'
  const ext = fileName.split('.').pop()?.toLowerCase() ?? ''
  if (ext === 'zip') return 'zip'
  if (ext === 'pdf') return 'pdf'
  if (['doc', 'docx', 'md', 'txt', 'rtf'].includes(ext)) return 'doc'
  if (['html', 'htm'].includes(ext)) return 'mockup'
  return 'other'
}

export interface UploadItem {
  file: File
  /** Ruta relativa dentro de una carpeta subida (webkitRelativePath), si aplica. */
  relativePath?: string
  /** true si pertenece a una carpeta de mockup navegable. */
  isFolder: boolean
}

export async function uploadRequirementFiles(
  requirementId: string,
  items: UploadItem[],
): Promise<RequirementFile[]> {
  if (items.length === 0) return []
  const userId = await requireUserId()
  const results: RequirementFile[] = []

  for (const item of items) {
    const rel = item.relativePath || item.file.name
    const storagePath = `${userId}/${requirementId}/${rel}`
    const { error: upErr } = await supabase.storage
      .from(FILES_BUCKET)
      .upload(storagePath, item.file, {
        upsert: true,
        contentType: item.file.type || undefined,
      })
    if (upErr) throw upErr

    const kind = detectFileKind(item.file.name, item.isFolder)
    const { data, error } = await supabase
      .from('requirement_files')
      .insert({
        requirement_id: requirementId,
        user_id: userId,
        name: item.file.name,
        storage_path: storagePath,
        mime_type: item.file.type || null,
        size: item.file.size,
        kind,
        relative_path: item.relativePath ?? null,
      })
      .select('*')
      .single()
    if (error) throw error
    results.push(data as RequirementFile)
  }
  return results
}

export async function deleteRequirementFile(
  file: Pick<RequirementFile, 'id' | 'storage_path'>,
): Promise<void> {
  await supabase.storage.from(FILES_BUCKET).remove([file.storage_path])
  const { error } = await supabase
    .from('requirement_files')
    .delete()
    .eq('id', file.id)
  if (error) throw error
}

export async function getSignedFileUrl(
  storagePath: string,
  expiresInSeconds = 3600,
): Promise<string> {
  const { data, error } = await supabase.storage
    .from(FILES_BUCKET)
    .createSignedUrl(storagePath, expiresInSeconds)
  if (error) throw error
  return data.signedUrl
}
