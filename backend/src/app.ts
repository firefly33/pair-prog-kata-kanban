import express, {Application} from 'express';
import cors from 'cors';
import morgan from 'morgan'
import helmet from "helmet";
import {config, isDevelopment} from "@/shared/config/config";
import {issueRoutes} from "@/issue/application/issue.routes";


export const createApp = (): Application => {
    const app = express();

    // Middlewares de sécurité
   // app.use(helmet());
    app.use(cors({
        origin: config.corsOrigin,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization']
    }));

    // Middlewares généraux
    app.use(express.json({ limit: '10mb' }));
    app.use(express.urlencoded({ extended: true }));

    // Logging
    if (isDevelopment) {
        app.use(morgan('dev'));
    } else {
        app.use(morgan('combined'));
    }

    // Routes principales
    app.use(config.apiPrefix, issueRoutes);

    return app;
};
