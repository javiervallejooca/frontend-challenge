export interface User {
    username: string;
    uid: number;
    gid: number;
    home: string;
    shell: string;
}

export interface SystemStats {
    hostname: string;
    platform: string;
    uptime: number;
    cpu_load: number[];
    memory: {
        total: number;
        free: number;
    };
}
