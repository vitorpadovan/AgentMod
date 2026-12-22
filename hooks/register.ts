import type { Register } from 'claude-code'

import { canRelabel, toLabel } from './label'

export const register: Register = on => {
  on('agent.spawn', ($, e, next) =>
    next(canRelabel(e) ? { ...e, description: toLabel(e) } : e),
  )
}
