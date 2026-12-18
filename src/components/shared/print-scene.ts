import type { Viewport } from "@webwriter/lit/viewport";

/** Fit the diagram before the scene takes its own print picture, then restore the reader's view. */
export function fitSceneForPrint(element: HTMLElement, signal: AbortSignal, viewport: Viewport) {
    const owner = element.ownerDocument.defaultView;
    if (!owner) return;
    const media = owner.matchMedia("print");
    let dialog = false;
    let view: { x: number; y: number; scale: number } | undefined;

    const update = () => {
        if (!signal.aborted && (dialog || media.matches)) {
            if (view || !viewport.width || !viewport.height) return;
            view = { x: viewport.x, y: viewport.y, scale: viewport.scale };
            void viewport.fit({ animate: false });
        } else if (view) {
            void viewport.setView(view, { animate: false });
            view = undefined;
        }
    };

    owner.addEventListener("beforeprint", () => {
        dialog = true;
        update();
    }, { capture: true, signal });
    owner.addEventListener("afterprint", () => {
        dialog = false;
        update();
    }, { signal });
    media.addEventListener("change", update, { signal });
    signal.addEventListener("abort", update, { once: true });
    update();
}
