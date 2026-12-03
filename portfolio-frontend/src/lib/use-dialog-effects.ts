import { type RefObject, useEffect, useRef } from "react"

/**
 * Locks page scroll, restores focus on close, and closes on Escape while a dialog is open.
 */
export function useDialogEffects({
  isOpen,
  onClose,
  initialFocusRef,
  captureEscape = false,
}: {
  isOpen: boolean
  onClose: () => void
  initialFocusRef?: RefObject<HTMLElement | null>
  captureEscape?: boolean
}) {
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const html = document.documentElement
    const body = document.body
    const scrollY = window.scrollY
    const prevHtmlOverflowY = html.style.overflowY
    const prevBodyPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - html.clientWidth

    html.style.overflowY = "hidden"
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    initialFocusRef?.current?.focus({ preventScroll: true })

    return () => {
      html.style.overflowY = prevHtmlOverflowY
      body.style.paddingRight = prevBodyPaddingRight
      if (window.scrollY !== scrollY) {
        window.scrollTo({ top: scrollY, behavior: "instant" })
      }
      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus({ preventScroll: true })
      }
    }
  }, [isOpen, initialFocusRef])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (captureEscape) {
          event.stopPropagation()
          event.stopImmediatePropagation()
        }
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown, captureEscape)
    return () =>
      window.removeEventListener("keydown", handleKeyDown, captureEscape)
  }, [isOpen, onClose, captureEscape])
}
