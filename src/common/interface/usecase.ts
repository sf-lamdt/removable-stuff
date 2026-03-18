/**
 * Base contract for all use cases in the application.
 *
 * @throws {HttpError} on network or business logic failure — see base-http-client.ts
 *
 * [AI AGENT] All use cases must implement this interface.
 * - S = input params type (e.g. LoginPayload)
 * - T = output type (e.g. LoginResult)
 */
export interface UseCase<S, T> {
  execute(params: S, signal?: AbortSignal): Promise<T>
}