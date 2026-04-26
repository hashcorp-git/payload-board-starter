import config from '@payload-config'
import { createCommentsHandlers } from '@hashcorp/payload-board-plugin/api/comments'

export const { GET, POST, PATCH, DELETE } = createCommentsHandlers({ config })
