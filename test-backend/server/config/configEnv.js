import { config } from "dotenv";

config({ quiet: true })

export const getEnvVars = () => {
    const FRONTEND_URL = process.env.FRONTEND_URL;
    const ENDPOINT_CURRENT_VERSION = process.env.ENDPOINT_CURRENT_VERSION;
    return { FRONTEND_URL, ENDPOINT_CURRENT_VERSION };
}