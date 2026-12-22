import { expect, test } from 'claude-code/testing'

import { canRelabel, toLabel } from '../hooks/label'

const SPAWN = { subagentType: 'Explore', description: 'Mapear rotas' }

test('o rótulo traz o tipo antes da descrição', () => {
  expect(toLabel(SPAWN)).toBe('[Explore] Mapear rotas')
})

test('um agente novo recebe o rótulo', () => {
  expect(canRelabel(SPAWN)).toBe(true)
})

test('agentes de workflow e retomados ficam como estão', () => {
  expect(canRelabel({ ...SPAWN, workflow: { runId: 'wf_1', agentIndex: 1 } })).toBe(false)
  expect(canRelabel({ ...SPAWN, resume: { agentId: 'a1' } })).toBe(false)
})
