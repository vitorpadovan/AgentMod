import type { AgentSpawnInput } from 'claude-code'

type Spawn = Pick<AgentSpawnInput, 'description' | 'subagentType' | 'workflow' | 'resume'>

/** O Claude Code ignora mudanças na descrição de agentes de workflow e de agentes retomados. */
export const canRelabel = ({ workflow, resume }: Spawn): boolean =>
  workflow === undefined && resume === undefined

export const toLabel = ({ subagentType, description }: Spawn): string =>
  `[${subagentType}] ${description}`
