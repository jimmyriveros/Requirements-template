// ---- Domain types (Phase 1) ----

export type RequirementStatus =
  | 'draft' // el PO aún lo está redactando
  | 'ready' // listo para que el agente analista lo tome (Fase 2)
  | 'in_analysis' // el agente analista está haciendo preguntas (Fase 2)
  | 'documented' // documentación generada (Fase 3)

/** Variante de badge por estado. La etiqueta visible se resuelve por i18n
 *  con la clave `status.<estado>`. */
export const STATUS_VARIANT: Record<
  RequirementStatus,
  'secondary' | 'default' | 'warning' | 'success'
> = {
  draft: 'secondary',
  ready: 'default',
  in_analysis: 'warning',
  documented: 'success',
}

export type FileKind = 'mockup' | 'zip' | 'pdf' | 'doc' | 'other'

export interface Requirement {
  id: string
  user_id: string
  title: string
  description: string
  status: RequirementStatus
  // Respuestas al set de preguntas base, indexadas por id de pregunta.
  base_answers: Record<string, string>
  created_at: string
  updated_at: string
}

export interface RequirementFile {
  id: string
  requirement_id: string
  name: string
  // Ruta relativa dentro del bucket de Storage.
  storage_path: string
  mime_type: string | null
  size: number
  kind: FileKind
  // Para carpetas de mockup subidas como conjunto de archivos:
  // ruta relativa del archivo dentro de la carpeta (p. ej. "atap_ai_hub/index.html").
  relative_path: string | null
  created_at: string
}

// Requerimiento con sus archivos (para la vista de detalle).
export interface RequirementWithFiles extends Requirement {
  files: RequirementFile[]
}

// Payload para crear/actualizar un requerimiento.
export interface RequirementInput {
  title: string
  description: string
  status: RequirementStatus
  base_answers: Record<string, string>
}
