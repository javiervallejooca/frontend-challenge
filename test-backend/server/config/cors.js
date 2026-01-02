import { getEnvVars } from "./configEnv.js";

const allowedOrigins = [getEnvVars().FRONTEND_URL, "http://127.0.0.1:5173", "http://localhost:4173", "http://127.0.0.1:4173"];

const corsOptions = {
    origin: (origin, callback) => {
        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
};

export default corsOptions;
