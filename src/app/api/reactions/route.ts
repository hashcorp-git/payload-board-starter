import config from '@payload-config'
import { createReactionsHandlers } from '@hashcorp/payload-board-plugin/api/reactions'

export const { POST } = createReactionsHandlers({ config })
