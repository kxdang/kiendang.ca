"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface AnimatedIconProps {
  Icon: LucideIcon
  delay?: number
}

export const AnimatedIcon = ({ Icon, delay = 0 }: AnimatedIconProps) => {
  const pathVariants = {
    hidden: {
      pathLength: 0,
      opacity: 0,
    },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { type: "spring", duration: 1.5, bounce: 0, delay },
        opacity: { duration: 0.2, delay },
      },
    },
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay }}>
      <Icon className="h-6 w-6" strokeWidth={1.5} component={motion.svg} pathVariants={pathVariants} />
    </motion.div>
  )
}
