import * as React from "react"
import { Progress as AntdProgress, ProgressProps as AntdProgressProps } from "antd"

const Progress = React.forwardRef<
  HTMLDivElement,
  AntdProgressProps
>(({ className, ...props }, ref) => (
  <AntdProgress
    ref={ref}
    className={className}
    {...props}
  />
))
Progress.displayName = "Progress"

export { Progress }
