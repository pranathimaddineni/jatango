import { ApolloClient, ApolloError } from '@apollo/client';

export type OmitMutationId<T> = Omit<T, 'clientMutationId'>;

export type MutationFn<TArgs, TResult> = (input: TArgs) => Promise<TResult>;

export type RelayMutationInput<TInput> = { input: TInput };

export type MutationHookResult<TResult> = TResult & {
  error?: ApolloError;
  loading: boolean;
  called: boolean;
  client: ApolloClient<object>;
};

export type MutationHookTuple<TArgs, TResult> = [MutationFn<TArgs, TResult>, MutationHookResult<TResult>];
