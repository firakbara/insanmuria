"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

type AccordionProps = {
  type: "single" | "multiple"
  collapsible?: boolean
  children: React.ReactNode
}

const Accordion = ({ type, children }: AccordionProps) => {
  const [openItems, setOpenItems] = React.useState<string[]>([])

  const toggleItem = (value: string) => {
    if (type === "single") {
      setOpenItems(openItems.includes(value) ? [] : [value])
    } else {
      setOpenItems(
        openItems.includes(value)
          ? openItems.filter((item) => item !== value)
          : [...openItems, value]
      )
    }
  }

  return (
    <div className="space-y-2">
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as any, {
            isOpen: openItems.includes(child.props.value),
            onToggle: () => toggleItem(child.props.value),
          })
        }
        return child
      })}
    </div>
  )
}

const AccordionItem = ({
  value,
  children,
  isOpen,
  onToggle,
  className,
}: {
  value: string
  children: React.ReactNode
  isOpen?: boolean
  onToggle?: () => void
  className?: string
}) => {
  return (
    <div className={cn("border border-slate-200 rounded-lg", className)}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as any, { isOpen, onToggle })
        }
        return child
      })}
    </div>
  )
}

const AccordionTrigger = ({
  children,
  isOpen,
  onToggle,
  className,
}: {
  children: React.ReactNode
  isOpen?: boolean
  onToggle?: () => void
  className?: string
}) => {
  return (
    <button
      className={cn(
        "flex w-full items-center justify-between p-4 text-left font-medium transition-all hover:bg-slate-50",
        className
      )}
      onClick={onToggle}
    >
      {children}
      <ChevronDown
        className={cn(
          "h-4 w-4 shrink-0 transition-transform duration-200",
          isOpen && "rotate-180"
        )}
      />
    </button>
  )
}

const AccordionContent = ({
  children,
  isOpen,
  className,
}: {
  children: React.ReactNode
  isOpen?: boolean
  className?: string
}) => {
  return (
    <div
      className={cn(
        "overflow-hidden text-sm transition-all",
        isOpen ? "max-h-96 pb-4 pt-0" : "max-h-0"
      )}
    >
      <div className={cn("px-4", className)}>{children}</div>
    </div>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
