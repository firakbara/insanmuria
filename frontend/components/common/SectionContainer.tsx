import * as React from "react"
import { cn } from "@/lib/utils"

interface SectionContainerProps {
  children: React.ReactNode
  id?: string
  className?: string
  background?: "white" | "gray" | "green"
}

export default function SectionContainer({
  children,
  id,
  className = "",
  background = "white"
}: SectionContainerProps) {
  const bgClass = {
    white: "bg-white",
    gray: "bg-slate-50",
    green: "bg-green-50"
  }[background]

  return (
    <section
      id={id}
      className={cn("py-16 md:py-24", bgClass, className)}
    >
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        {children}
      </div>
    </section>
  )
}
