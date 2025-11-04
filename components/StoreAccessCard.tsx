import { StoreIcon } from "./icons";

interface StoreAccessCardProps {
  onTap?: () => void;
}

export function StoreAccessCard({ onTap }: StoreAccessCardProps) {
  return (
    <button
      type="button"
      onClick={onTap}
      className="backdrop-glass relative flex w-full items-center overflow-hidden rounded-3xl px-4 py-4 text-left shadow-xl transition active:scale-[0.99]"
    >
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wide text-white/50">Tienda</span>
        <span className="text-lg font-semibold text-white">Descubre ítems nuevos</span>
        <span className="text-sm text-luks-200">
          Compra y acumula más Luks para dominar el ecosistema Buddy.
        </span>
      </div>
      <div className="ml-auto flex h-12 w-12 items-center justify-center rounded-full bg-croody/10">
        <StoreIcon className="h-8 w-8 text-croody" />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden>
        <div className="absolute -right-10 top-0 h-24 w-24 rounded-full bg-croody blur-3xl" />
        <div className="absolute -bottom-12 left-8 h-20 w-20 rounded-full bg-luks-400/60 blur-3xl" />
      </div>
    </button>
  );
}
