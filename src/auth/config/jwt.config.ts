import { registerAs } from "@nestjs/config";


export default registerAs("jwtConfig", ()=> ({
    secret :  process.env.JWT_SECRET,
    audience :  process.env.JWT_TOKEN_AUDIENCE,
    issuance :  process.env.JWT_TOKEN_ISSUANCE,
    accessTokenTTL :  parseInt(process.env.JWT_TOKEN_TIME_TTL),
}))