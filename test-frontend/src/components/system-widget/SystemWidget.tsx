import { Cpu, Server, Clock, Activity } from 'lucide-react';
import { useSystem } from '../../hooks/useSystem';
import { formatterHelper } from '../../helper/formatterHelper';
import { SystemCard } from './SystemCard';

export const SystemWidget = () => {
    const { stats } = useSystem();

    if (!stats) return null;

    const totalMem = formatterHelper.formatBytesToGB(stats.memory.total);
    const usedMem = formatterHelper.calculateUsedMemory(
        stats.memory.total,
        stats.memory.free
    );
    const cpuLoad = stats.cpu_load[0].toFixed(2);


    return (
        <div className="glass-panel p-4 mb-8">
            <h2 className="flex items-center gap-2 mb-4 text-xl font-bold">
                <Activity className="text-accent" /> System Status
            </h2>
            <div className="grid grid-cols-3 gap-4">
                <SystemCard icon={Server} title="Hostname">
                    {stats.hostname} ({stats.platform})
                </SystemCard>

                <SystemCard icon={Clock} title="Uptime">
                    {(stats.uptime / 3600).toFixed(1)} hrs
                </SystemCard>

                <SystemCard
                    icon={Cpu}
                    title="Load / Mem"
                    fontSizeInformation="text-sm"
                >
                    CPU: {cpuLoad} / 100% <br />
                    RAM: {usedMem} / {totalMem} GB
                </SystemCard>
            </div>
        </div>
    );
};
