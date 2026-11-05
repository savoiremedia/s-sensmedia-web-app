"use client";

import { useEffect } from "react";

/**
 * Site-wide protection against casual image access: blocks right-click
 * (Save as / Open in new tab / Copy image address), drag-out, and
 * long-press callouts on images, video and linked media. Screenshots and
 * DevTools Network access cannot be blocked client-side.
 */
export default function ImageProtection() {
  useEffect(() => {
    const isMedia = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      const closest = target.closest("img, video, picture, a");
      return !!closest;
    };

    const onContextMenu = (event: MouseEvent) => {
      if (isMedia(event.target)) {
        event.preventDefault();
      }
    };

    const onDragStart = (event: DragEvent) => {
      if (isMedia(event.target)) {
        event.preventDefault();
      }
    };

    const onMouseDown = (event: MouseEvent) => {
      // Block right-click + Ctrl/Cmd-click "open in new tab" on media
      if (isMedia(event.target)) {
        if (
          event.button === 2 ||
          (event.button === 0 && (event.ctrlKey || event.metaKey))
        ) {
          event.preventDefault();
        }
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("mousedown", onMouseDown);

    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, []);

  return null;
}
