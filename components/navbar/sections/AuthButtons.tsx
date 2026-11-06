"use client";

import { Button } from "../../ui/button";

type Props = {
  onLoginClick: () => void;
  onRegisterClick: () => void;
};

export const AuthButtons: React.FC<Props> = ({
  onLoginClick,
  onRegisterClick,
}) => {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        onClick={onLoginClick}
        className="text-slate-200 hover:bg-white/10 hover:text-white"
      >
        Sign in
      </Button>
      <Button
        onClick={onRegisterClick}
        className="bg-[#79c99e] text-[#0c1510] hover:bg-[#91d6b2]"
      >
        Start free
      </Button>
    </div>
  );
};
