import { Bell, CircleUserRound } from "lucide-react";

interface HeaderProps {
  title: string;
}

export const Header = ({ title }: HeaderProps) => {
  return (
    <header className="h-20 flex items-center justify-between
                       border-b border-border px-6 bg-background">

      {/* Page Title */}
      <h1 className="text-2xl font-semibold text-heading">
        {title}
      </h1>

      {/* Profile and Notifications */}
      <div className="flex items-center gap-5">

        <div className="flex items-center gap-3">
          <CircleUserRound
            size={32}
            className="text-body"
            aria-hidden="true"
          />

          <span className="text-sm text-heading">
            Alex Thompson
          </span>
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="relative text-body hover:text-heading
                     cursor-pointer p-2 rounded-lg
                     focus-visible:outline-2
                     focus-visible:outline-primary"
        >
          <Bell size={22} />

          <span
            aria-hidden="true"
            className="absolute top-1 right-1
                       w-2 h-2 bg-danger rounded-full"
          />
        </button>

      </div>
    </header>
  );
};