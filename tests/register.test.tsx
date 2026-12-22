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

const ROW = {
  plugin: 'agent-type-label',
  component: 'ToolUse',
  requestId: 'toolu_1',
  props: {
    tool_use_id: 'toolu_1',
    tool: 'Agent',
    input: { subagent_type: 'Explore', description: 'Mapear rotas', prompt: 'Liste as rotas' },
    isRunning: true,
    isErrored: false,
    isInterrupted: false,
  },
} as const

const BANNER = { type: 'Text', text: /Agente acionado/ } as const

test('a faixa aparece com o agente em execução e continua depois', async $ => {
  for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const) {
    for (const isRunning of [true, false]) {
      const ui = await $.ui.mount({ ...ROW, surface, props: { ...ROW.props, isRunning } })

      expect((await ui.find(BANNER))?.text).toBe('▶ Agente acionado: Explore')
      expect((await ui.find({ type: 'Text', text: /Mapear rotas/ }))?.text).toBe('· Mapear rotas')
      await ui.unmount()
    }
  }
})

test('outras ferramentas e chamadas com erro ficam sem a faixa', async $ => {
  for (const change of [{ tool: 'Bash' }, { isRunning: false, isErrored: true }]) {
    const ui = await $.ui.mount({ ...ROW, surface: 'vscode', props: { ...ROW.props, ...change } })

    expect(await ui.find(BANNER)).toBeUndefined()
    await ui.unmount()
  }
})
