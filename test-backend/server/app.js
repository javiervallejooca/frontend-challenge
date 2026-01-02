
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import userRoutes from './routes/user.routes.js';
import systemRoutes from './routes/system.routes.js';
import corsOptions from './config/cors.js';
import { getEnvVars } from './config/configEnv.js';

export const app = express();

const { ENDPOINT_CURRENT_VERSION } = getEnvVars();

// Config
app.use(cors(corsOptions));
app.use(helmet());
app.use(express.json());

// Routes
app.use(`/api/users/${ENDPOINT_CURRENT_VERSION}`, userRoutes);
app.use(`/api/system/${ENDPOINT_CURRENT_VERSION}`, systemRoutes);

export default app;