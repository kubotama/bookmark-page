import { describe, expectTypeOf, it } from 'vitest'

import { MessageBarType } from './MessageBar'

describe('MessageBarType', () => {
  it('type は、error か success のどちらかだけであること', () => {
    expectTypeOf<MessageBarType['type']>().toEqualTypeOf<'error' | 'success'>()
  })
})
