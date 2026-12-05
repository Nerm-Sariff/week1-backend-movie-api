const jwtConfig = {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || "1h"
};

if (!jwtConfig.secret) {
    throw new Error("JWT_SECRET is missing from environment variables");
}

export default jwtConfig;