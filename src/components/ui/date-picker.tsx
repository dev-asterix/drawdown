"use client"

import * as React from "react"
import { format, isValid, parse } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils/utils"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const ISO = "yyyy-MM-dd"

function parseIso(value?: string) {
  if (!value) return undefined
  const d = parse(value, ISO, new Date())
  return isValid(d) ? d : undefined
}

export interface DatePickerProps {
  id?: string
  name?: string
  /** Date as an ISO string (YYYY-MM-DD), the same shape a native date input uses. */
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  required?: boolean
  disabled?: boolean
  className?: string
}

/** Input-styled trigger that opens a glass slab calendar popover. */
export function DatePicker({
  id,
  name,
  value,
  onValueChange,
  placeholder = "Pick a date",
  required,
  disabled,
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const selected = parseIso(value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className={cn("relative", className)}>
        <PopoverTrigger asChild>
          <button
            id={id}
            type="button"
            disabled={disabled}
            aria-haspopup="dialog"
            className={cn(
              "flex h-full min-h-10 w-full items-center justify-between gap-2 rounded-[8px] kc-field px-3 text-left text-base disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
              !selected && "text-muted-foreground/70"
            )}
          >
            <span className="tabular-nums">{selected ? format(selected, "EEE, d MMM yyyy") : placeholder}</span>
            <CalendarIcon className="h-4 w-4 shrink-0 opacity-60" />
          </button>
        </PopoverTrigger>
        {/* Keeps native form semantics (name + required) for the selected date. */}
        <input
          tabIndex={-1}
          aria-hidden
          name={name}
          value={value ?? ""}
          required={required}
          onChange={() => {}}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px w-full opacity-0"
        />
      </div>
      <PopoverContent className="kc-slab w-auto p-1" align="start">
        <Calendar
          mode="single"
          selected={selected}
          defaultMonth={selected}
          initialFocus
          onSelect={(d) => {
            if (!d) return
            onValueChange?.(format(d, ISO))
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
