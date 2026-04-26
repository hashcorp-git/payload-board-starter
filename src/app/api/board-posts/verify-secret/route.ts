import config from '@payload-config'
import { createVerifySecretHandler } from '@hashcorp/payload-board-plugin/api/verifySecret'

export const { POST } = createVerifySecretHandler({ config })
