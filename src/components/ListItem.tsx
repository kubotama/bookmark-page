import { Link } from '@tanstack/react-router'
import { ReactNode } from 'react'

import { UI_LABELS } from '../../shared/constants/uiMessages'
import { cn } from '../../shared/lib/utils'

type ListItemProps = React.HTMLAttributes<HTMLDivElement> & {
  action?: ReactNode
  children: ReactNode
  className?: string
  detailLabel?: string
  id: string
  openHref?: string
  to: string
}

export const ListItem = ({
  action,
  children,
  className,
  detailLabel = UI_LABELS.ACTIONS.DETAIL,
  id,
  openHref,
  to,
  ...props
}: ListItemProps) => {
  return (
    <div
      className={cn(
        'relative w-full min-h-8 px-2 py-0.5 text-slate-700 bg-slate-200 border border-slate-300 hover:bg-indigo-200 flex justify-between items-center gap-2',
        className,
      )}
      {...props}
    >
      {openHref ? (
        <>
          <a
            className="relative z-10 text-shadow-xs text-indigo-400 hover:font-semibold hover:underline text-left"
            href={openHref}
            rel="noreferrer"
            target="_blank"
          >
            {children}
          </a>
          <Link className="absolute inset-0" params={{ id }} to={to}>
            <span className="sr-only">{detailLabel}</span>
          </Link>
        </>
      ) : (
        <Link
          className="flex-1 text-left after:absolute after:inset-0"
          params={{ id }}
          to={to}
        >
          {children}
        </Link>
      )}

      {action && <div className="relative z-10">{action}</div>}
    </div>
  )
}
