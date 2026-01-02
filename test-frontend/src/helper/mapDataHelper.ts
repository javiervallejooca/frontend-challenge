import type { ISystemStats, IUser } from "../types/api";
import type { SystemStats, User } from "../types/common";

export const mapDataHelper = {
    user: (user: IUser): User => {
        return {
            username: user.username,
            uid: user.uid,
            gid: user.gid,
            home: user.home,
            shell: user.shell,
        };
    },
    users: (users: IUser[]): User[] => {
        return users.map(user => {
            return {
                username: user.username,
                uid: user.uid,
                gid: user.gid,
                home: user.home,
                shell: user.shell,
            };
        });
    },
    systemStats: (stats: ISystemStats): SystemStats => {
        return {
            hostname: stats.hostname,
            platform: stats.platform,
            uptime: stats.uptime,
            cpu_load: stats.cpu_load,
            memory: {
                total: stats.memory.total,
                free: stats.memory.free
            }
        };
    },
};