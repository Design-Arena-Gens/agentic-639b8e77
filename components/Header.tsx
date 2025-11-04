import { CoinVault } from "./CoinVault";
import { StoreAccessCard } from "./StoreAccessCard";

interface HeaderProps {
  luks: number;
  onOpenStore?: () => void;
}

export function Header({ luks, onOpenStore }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 mx-auto flex w-full max-w-md flex-col gap-3 px-5 pt-6">
      <div className="backdrop-glass relative flex w-full items-start gap-3 rounded-[32px] border-white/5 bg-white/10 p-4 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]">
        <div className="flex-[0.6]">
          <StoreAccessCard onTap={onOpenStore} />
        </div>
        <div className="flex-[0.4] min-w-[140px]">
          <CoinVault luks={luks} />
        </div>
      </div>
    </header>
  );
}
