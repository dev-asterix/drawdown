"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"

import { cn } from "@/lib/utils/utils"
import {
  ensureFocusWithinSurface,
  handleFocusTrapKeyDown,
  getFocusableElements,
} from "@/lib/utils/focus-trap"

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "kc-dialog-backdrop fixed inset-0 z-50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

function handleSlabPointerMove(e: React.PointerEvent<HTMLDivElement>) {
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const nx = Math.max(-1, Math.min(1, (x / (rect.width || 1) - 0.5) * 2));
  const ny = Math.max(-1, Math.min(1, (y / (rect.height || 1) - 0.5) * 2));
  el.style.setProperty("--slab-x", `${x.toFixed(1)}px`);
  el.style.setProperty("--slab-y", `${y.toFixed(1)}px`);
  el.style.setProperty("--slab-angle", `${(136 + nx * 18 - ny * 8).toFixed(1)}deg`);
}

function handleSlabPointerLeave(e: React.PointerEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--slab-x", "50%");
  el.style.setProperty("--slab-y", "0%");
  el.style.setProperty("--slab-angle", "136deg");
}

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, onOpenAutoFocus, onCloseAutoFocus, onKeyDown, onPointerMove, onPointerLeave, ...props }, ref) => {
  const contentRef = React.useRef<HTMLDivElement | null>(null);

  const handleOpenAutoFocus = React.useCallback(
    (event: Event) => {
      // Let Radix handle focus for surfaces with focusable elements.
      // For empty surfaces, prevent Radix default and focus the container.
      const container = contentRef.current;
      if (container) {
        const focusables = getFocusableElements(container);
        if (focusables.length === 0) {
          event.preventDefault();
          ensureFocusWithinSurface(container);
        }
      }
      onOpenAutoFocus?.(event);
    },
    [onOpenAutoFocus]
  );

  const handleCloseAutoFocus = React.useCallback(
    (event: Event) => {
      // Radix handles focus return to trigger by default.
      // If the trigger is removed from DOM, focus falls to body.
      onCloseAutoFocus?.(event);
    },
    [onCloseAutoFocus]
  );

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      // For empty surfaces, trap Tab/Shift+Tab within the container
      const container = contentRef.current;
      if (container && event.key === 'Tab') {
        const focusables = getFocusableElements(container);
        if (focusables.length === 0) {
          handleFocusTrapKeyDown(event, container);
        }
      }
      onKeyDown?.(event);
    },
    [onKeyDown]
  );

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={(node) => {
          contentRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        tabIndex={-1}
        className={cn(
          "kc-dialog-panel fixed left-[50%] top-[50%] [translate:-50%_-50%] z-50 grid w-full max-w-lg gap-4 p-6 overflow-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
          className
        )}
        onOpenAutoFocus={handleOpenAutoFocus}
        onCloseAutoFocus={handleCloseAutoFocus}
        onKeyDown={handleKeyDown}
        onPointerMove={(e) => {
          handleSlabPointerMove(e);
          onPointerMove?.(e);
        }}
        onPointerLeave={(e) => {
          handleSlabPointerLeave(e);
          onPointerLeave?.(e);
        }}
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="absolute right-4 top-4 rounded-lg p-1 opacity-60 hover:bg-accent ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
})
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className
    )}
    {...props}
  />
)
DialogHeader.displayName = "DialogHeader"

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
)
DialogFooter.displayName = "DialogFooter"

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}
