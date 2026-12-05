"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useState } from "react";

/**
 * A Link that preloads its page when the visitor points at, touches or focuses it, instead of as soon as it is on
 * screen. Keeps other pages' code from competing with the first load.
 */
export function IntentLink(props: Readonly<Omit<ComponentProps<typeof Link>, "prefetch">>) {
  const [intent, setIntent] = useState(false);
  const { onPointerEnter, onTouchStart, onFocus, ...rest } = props;

  return (
    <Link
      {...rest}
      prefetch={intent ? null : false}
      onPointerEnter={(event) => {
        setIntent(true);
        onPointerEnter?.(event);
      }}
      onTouchStart={(event) => {
        setIntent(true);
        onTouchStart?.(event);
      }}
      onFocus={(event) => {
        setIntent(true);
        onFocus?.(event);
      }}
    />
  );
}
