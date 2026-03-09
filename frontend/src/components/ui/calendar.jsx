import * as React from "react"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const Calendar = ({ className, ...props }) => {
  return (
    <div className={cn("p-3", className)} {...props} />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
