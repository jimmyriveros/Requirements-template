import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import {
  createRequirement,
  deleteRequirement,
  deleteRequirementFile,
  getRequirement,
  listRequirements,
  updateRequirement,
  uploadRequirementFiles,
  type UploadItem,
} from './api'
import type { RequirementFile, RequirementInput } from '@/lib/types'

const keys = {
  all: ['requirements'] as const,
  detail: (id: string) => ['requirements', id] as const,
}

export function useRequirements() {
  return useQuery({ queryKey: keys.all, queryFn: listRequirements })
}

export function useRequirement(id: string | undefined) {
  return useQuery({
    queryKey: keys.detail(id ?? ''),
    queryFn: () => getRequirement(id as string),
    enabled: Boolean(id),
  })
}

export function useCreateRequirement() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: {
      input: RequirementInput
      files: UploadItem[]
    }) => {
      const req = await createRequirement(payload.input)
      if (payload.files.length > 0) {
        await uploadRequirementFiles(req.id, payload.files)
      }
      return req
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
  })
}

export function useUpdateRequirement(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: Partial<RequirementInput>) =>
      updateRequirement(id, input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: keys.all })
      qc.invalidateQueries({ queryKey: keys.detail(id) })
    },
  })
}

export function useDeleteRequirement() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteRequirement(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
  })
}

export function useDeleteFile(requirementId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (file: Pick<RequirementFile, 'id' | 'storage_path'>) =>
      deleteRequirementFile(file),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: keys.detail(requirementId) }),
  })
}

export function useUploadFiles(requirementId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (files: UploadItem[]) =>
      uploadRequirementFiles(requirementId, files),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: keys.detail(requirementId) }),
  })
}
