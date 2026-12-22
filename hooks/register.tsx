import type { Register } from 'claude-code'

import { AGENT_TOOL, toAgentCall } from './call'
import { canRelabel, toLabel } from './label'

/** Cores fixas: o contraste é o mesmo nos temas claro e escuro. */
const BANNER_COLOR = '#15803d'
const BANNER_TEXT_COLOR = '#ffffff'

export const register: Register = on => {
  on('agent.spawn', ($, e, next) =>
    next(canRelabel(e) ? { ...e, description: toLabel(e) } : e),
  )

  on('ui.render', { component: 'ToolUse' }, async ($, e, next) => {
    const row = await next(e)

    /** Uma chamada com erro pode ter sido recusada, sem agente algum acionado. */
    if (e.props.tool !== AGENT_TOOL || e.props.isErrored) return row

    const { Box, Text } = $.ui.resolve(e)
    const { type, description } = toAgentCall(e.props.input)

    return (
      <Box flexDirection="column">
        <Box
          width="100%"
          flexWrap="nowrap"
          paddingX={1}
          columnGap={1}
          backgroundColor={BANNER_COLOR}
        >
          <Box flexShrink={0}>
            <Text bold color={BANNER_TEXT_COLOR}>{`▶ Agente acionado: ${type}`}</Text>
          </Box>
          {description !== '' && (
            <Text color={BANNER_TEXT_COLOR} wrap="truncate">{`· ${description}`}</Text>
          )}
        </Box>
        {row}
      </Box>
    )
  })
}
