// =====================================================================
//  Set de preguntas base — "analista senior de documentación"
//
//  Este archivo define SOLO la estructura (ids, tipo, obligatoriedad,
//  opciones). Los textos (categorías, etiquetas, ayudas, placeholders,
//  opciones) viven en los diccionarios i18n (src/i18n/en.ts, es.ts) bajo
//  las claves `categories.<catId>` y `questions.<questionId>`.
//
//  Base: prácticas reales de documentación de requerimientos en equipos
//  Scrum (historia de usuario + INVEST, 5W+H, criterios de aceptación
//  Gherkin, reglas de negocio, no funcionales, dependencias, DoR/DoD).
//  En la Fase 2 el agente analista genera preguntas adicionales.
// =====================================================================

export type QuestionType = 'text' | 'textarea' | 'select'

export interface BaseQuestion {
  id: string
  type: QuestionType
  required?: boolean
  /** Valores estables para selects (la etiqueta visible se resuelve por i18n). */
  options?: string[]
}

export interface QuestionCategory {
  id: string
  questions: BaseQuestion[]
}

export const QUESTION_CATEGORIES: QuestionCategory[] = [
  {
    id: 'context',
    questions: [
      { id: 'problem', type: 'textarea', required: true },
      { id: 'objective', type: 'textarea', required: true },
      { id: 'value', type: 'textarea' },
      { id: 'success_metric', type: 'textarea' },
    ],
  },
  {
    id: 'users',
    questions: [
      { id: 'target_users', type: 'textarea', required: true },
      { id: 'user_story', type: 'textarea' },
      { id: 'roles_permissions', type: 'textarea' },
    ],
  },
  {
    id: 'scope',
    questions: [
      { id: 'in_scope', type: 'textarea', required: true },
      { id: 'out_scope', type: 'textarea' },
      { id: 'screens', type: 'textarea' },
    ],
  },
  {
    id: 'flow',
    questions: [
      { id: 'main_flow', type: 'textarea', required: true },
      { id: 'actions', type: 'textarea' },
      { id: 'inputs_outputs', type: 'textarea' },
      { id: 'alt_flows', type: 'textarea' },
    ],
  },
  {
    id: 'data',
    questions: [
      { id: 'data_entities', type: 'textarea' },
      { id: 'business_rules', type: 'textarea' },
      { id: 'states', type: 'textarea' },
    ],
  },
  {
    id: 'dependencies',
    questions: [
      { id: 'integrations', type: 'textarea' },
      { id: 'dependencies', type: 'textarea' },
    ],
  },
  {
    id: 'nfr',
    questions: [
      { id: 'nfr', type: 'textarea' },
      { id: 'constraints', type: 'textarea' },
    ],
  },
  {
    id: 'acceptance',
    questions: [
      { id: 'acceptance', type: 'textarea' },
      { id: 'edge_cases', type: 'textarea' },
    ],
  },
  {
    id: 'planning',
    questions: [
      { id: 'priority', type: 'select', options: ['critical', 'high', 'medium', 'low'] },
      { id: 'deadline', type: 'text' },
      { id: 'assumptions', type: 'textarea' },
    ],
  },
]

/** Lista plana de todas las preguntas. */
export const ALL_QUESTIONS: BaseQuestion[] = QUESTION_CATEGORIES.flatMap(
  (c) => c.questions,
)

export const REQUIRED_QUESTION_IDS = ALL_QUESTIONS.filter((q) => q.required).map(
  (q) => q.id,
)
