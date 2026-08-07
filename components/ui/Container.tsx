import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

const BASE = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={className ? `${BASE} ${className}` : BASE}>{children}</div>
  );
}
