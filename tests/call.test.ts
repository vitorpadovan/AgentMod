import { expect, test } from 'claude-code/testing'

import { toAgentCall } from '../hooks/call'

test('lê o tipo e a descrição da chamada', () => {
  expect(toAgentCall({ subagent_type: 'Explore', description: 'Mapear rotas' })).toEqual({
    type: 'Explore',
    description: 'Mapear rotas',
  })
})

test('sem tipo informado, usa o padrão do Claude Code', () => {
  expect(toAgentCall({ description: 'Mapear rotas' }).type).toBe('general-purpose')
})

test('aceita entrada incompleta ou inválida', () => {
  for (const input of [undefined, null, {}, { subagent_type: 1, description: 2 }]) {
    expect(toAgentCall(input)).toEqual({ type: 'general-purpose', description: '' })
  }
})
