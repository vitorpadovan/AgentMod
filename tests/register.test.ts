import type { AgentSpawnInput } from 'claude-code'
import { expect, test } from 'claude-code/testing'

const SPAWN: AgentSpawnInput = {
  tool_use_id: 'toolu_1',
  prompt: 'Liste as rotas',
  description: 'Mapear rotas',
  subagentType: 'Explore',
  provider: { plugin: 'engine', tier: 'core' },
  parentModel: 'opus',
  background: false,
  fork: false,
}

test('só a descrição muda ao iniciar um agente', async ($, on) => {
  const started: Pick<AgentSpawnInput, 'description' | 'subagentType' | 'prompt'>[] = []
  on('agent.spawn', (_, { description, subagentType, prompt }) => {
    started.push({ description, subagentType, prompt })

    return { model: 'haiku', agentId: 'a1' }
  })

  await $.agent.spawn(SPAWN)

  expect(started).toEqual([
    { description: '[Explore] Mapear rotas', subagentType: 'Explore', prompt: 'Liste as rotas' },
  ])
})
