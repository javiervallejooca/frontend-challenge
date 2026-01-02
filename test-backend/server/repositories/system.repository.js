
import os from 'os';

export const getSystemInfo = () => {
    return {
        hostname: os.hostname(),
        platform: os.platform(),
        uptime: os.uptime(),
        cpu_load: os.loadavg(),
        memory: {
            total: os.totalmem(),
            free: os.freemem()
        }
    };
};
