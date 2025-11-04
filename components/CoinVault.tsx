import { SparklesIcon } from "./icons";

interface CoinVaultProps {
  luks: number;
}

export function CoinVault({ luks }: CoinVaultProps) {
  return (
    <div className="backdrop-glass flex min-w-0 items-center gap-3 rounded-3xl px-4 py-3">
      <div className="flex flex-col text-xs text-white/80">
        <span className="uppercase tracking-wide text-white/50">Bóveda</span>
        <span className="text-lg font-semibold text-white">{luks.toLocaleString("es-ES")}</span>
        <span className="text-[10px] font-medium text-luks-300">Luks disponibles</span>
      </div>
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-luks-500 via-luks-300 to-luks-600" />
        <SparklesIcon className="absolute inset-0 m-auto h-6 w-6 text-[#06070a]" />
      </div>
    </div>
  );
}
