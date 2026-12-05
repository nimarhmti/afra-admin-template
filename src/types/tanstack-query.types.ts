import { type UseMutationOptions } from '@tanstack/react-query'

export type MutationOptions<
  TData = unknown,
  TVariables = void,
  TError = Error,
  TOnMutateResult = unknown,
> = Omit<
  UseMutationOptions<TData, TError, TVariables, TOnMutateResult>,
  'mutationFn' | 'mutationKey'
>
