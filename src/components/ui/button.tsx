"use client"
import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import type { VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/lib/button-variants"

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  
  const buttonRef = React.useRef<HTMLButtonElement>(null)

  const attachRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current
    if (!button) return
    const ripple = document.createElement("span")
    const rect = button.getBoundingClientRect()
    const sz = Math.max(rect.width, rect.height)
    ripple.style.width = ripple.style.height = `${sz}px`
    ripple.style.left = `${e.clientX - rect.left - sz / 2}px`
    ripple.style.top = `${e.clientY - rect.top - sz / 2}px`
    ripple.className = "absolute bg-white/30 rounded-full animate-ripple pointer-events-none scale-0"
    button.appendChild(ripple)
    setTimeout(() => ripple.remove(), 600)
  }

  return (
    <ButtonPrimitive
      ref={buttonRef}
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
      render={
        (renderProps) => (
          <button
            {...renderProps}
            onMouseDown={(e) => {
              attachRipple(e)
              renderProps.onMouseDown?.(e)
            }}
          />
        )
      }
    />
  )
}

export { Button, buttonVariants }
