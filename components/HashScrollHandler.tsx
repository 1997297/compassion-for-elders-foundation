"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const PENDING_HASH_KEY = "cfe:pending-hash";

function scrollToElementId(id: string) {
  if (!id || id === "top") return false;
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

export function HashScrollHandler() {
  const pathname = usePathname();

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const parsed = new URL(anchor.href, window.location.href);
      if (parsed.origin !== window.location.origin) return;
      if (parsed.pathname !== "/" || !parsed.hash) return;

      const hashId = parsed.hash.slice(1);
      if (!hashId) return;

      if (window.location.pathname === "/") {
        if (hashId === "top") {
          event.preventDefault();
          window.history.pushState(null, "", "/#top");
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const el = document.getElementById(hashId);
        if (el) {
          event.preventDefault();
          window.history.pushState(null, "", `/#${hashId}`);
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        event.preventDefault();
        event.stopPropagation();
        try {
          window.sessionStorage.setItem(PENDING_HASH_KEY, hashId);
        } catch {
          // Ignore storage unavailability
        }
        window.location.assign(`/${parsed.hash}`);
      }
    };

    document.addEventListener("click", handleDocumentClick, { capture: true });
    return () =>
      document.removeEventListener("click", handleDocumentClick, {
        capture: true,
      });
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    let pendingId = "";
    try {
      pendingId = window.sessionStorage.getItem(PENDING_HASH_KEY) ?? "";
      if (pendingId) {
        window.sessionStorage.removeItem(PENDING_HASH_KEY);
      }
    } catch {
      // Ignore storage unavailability
    }

    const urlHashId = window.location.hash.replace(/^#/, "");
    const targetId = pendingId || urlHashId;
    if (!targetId || targetId === "top") return;

    if (window.location.hash !== `#${targetId}`) {
      window.history.replaceState(null, "", `/#${targetId}`);
    }

    const timer1 = window.setTimeout(() => scrollToElementId(targetId), 60);
    const timer2 = window.setTimeout(() => scrollToElementId(targetId), 220);

    const handleHashChange = () => {
      const nextId = window.location.hash.replace(/^#/, "");
      if (nextId && nextId !== "top") {
        scrollToElementId(nextId);
      }
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [pathname]);

  return null;
}
