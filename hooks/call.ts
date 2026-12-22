export const AGENT_TOOL = 'Agent'

/** Tipo que o Claude Code usa quando a chamada não informa nenhum. */
const DEFAULT_TYPE = 'general-purpose'

export type AgentCall = { type: string; description: string }

const toText = (value: unknown): string => (typeof value === 'string' ? value.trim() : '')

/** A entrada vem do modelo, sem garantia de formato. */
export const toAgentCall = (input: unknown): AgentCall => {
  const { subagent_type, description } = Object(input) as Record<string, unknown>

  return { type: toText(subagent_type) || DEFAULT_TYPE, description: toText(description) }
}
