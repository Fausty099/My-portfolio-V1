cat << 'EOF' > src/components/PortraitAvatar.jsx
"use client";

import { useState } from "react";

export default function PortraitAvatar() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-48 w-48 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-2 shadow-sm sm:h-56 sm:w-56">
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]">
        {!imgError ? (
          <img
            src="/portrait.jpg"
            alt="Faustina Afua Afriyie"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover grayscale contrast-110 transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center">
            <span className="font-serif text-5xl tracking-wider text-[var(--color-ink)]">
              FA
            </span>
            <span className="mt-2 font-mono text-[10px] tracking-[0.25em] text-[var(--color-sharp)] uppercase">
              Accra · GH
            </span>
          </div>
        )}
      </div>
      <span
        aria-hidden="true"
        className="absolute right-4 bottom-4 h-3.5 w-3.5 rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-sharp)]"
      />
    </div>
  );
}
EOF