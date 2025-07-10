import { createApp } from '@/app';
import { config } from '@/shared/config/config';

const app = createApp();

const server = app.listen(config.port, () => {
    console.log(`🚀 Serveur démarré sur le port ${config.port}`);
    console.log(`🌍 Environnement: ${config.nodeEnv}`);
    console.log(`📡 API disponible sur: http://localhost:${config.port}${config.apiPrefix}`);
});

// Gestion gracieuse de l'arrêt
process.on('SIGTERM', () => {
    console.log('SIGTERM reçu, arrêt du serveur...');
    server.close(() => {
        console.log('Serveur arrêté');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('SIGINT reçu, arrêt du serveur...');
    server.close(() => {
        console.log('Serveur arrêté');
        process.exit(0);
    });
});

export { app, server };
