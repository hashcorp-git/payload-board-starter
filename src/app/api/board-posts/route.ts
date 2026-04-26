import config from '@payload-config'
import { createBoardPostsHandlers } from '@hashcorp/payload-board-plugin/api/boardPosts'

export const { POST, PATCH, DELETE } = createBoardPostsHandlers({ config })
