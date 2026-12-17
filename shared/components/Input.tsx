import { cn } from '../lib/utils'

export const Input = ({
  className,
  ...props
}: React.ComponentProps<'input'>) => {
  return (
    <input
      className={cn(
        `border border-slate-500 text-slate-700 bg-white rounded px-2 py-1
            focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 focus:outline-hidden
            read-only:bg-slate-500 read-only:text-slate-50
            disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed`,
        className,
      )}
      {...props}
    />
  )
}
