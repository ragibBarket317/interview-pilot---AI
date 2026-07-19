import type { JwtPayload as DefaultJwtPayload } from 'jsonwebtoken'

export interface AuthJwtPayload extends DefaultJwtPayload {
  userId: string
}
