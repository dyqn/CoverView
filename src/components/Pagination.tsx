/* eslint-disable react-dom/no-dangerously-set-innerhtml */
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import SvgIcon from './SvgIcon'

interface PaginationProps {
  page: number
  pageSize: number
  total: number
  pagerCount: number
  pagination: (page: number) => void
  className?: string
}

/* app chrome -> 6px squares; the current page is the ink-filled one */
function cell(active: boolean) {
  return `inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border font-code text-body-sm transition-colors duration-150 ${active ? 'border-ink bg-ink text-on-primary' : 'border-hairline bg-elevated text-body hover:bg-hairline-soft hover:text-ink'}`
}
const iconBtn
  = 'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-elevated text-ink transition-colors duration-150 hover:bg-hairline-soft disabled:cursor-not-allowed disabled:border-hairline disabled:bg-transparent disabled:text-faint disabled:hover:bg-transparent'

function Pagination({ page, pageSize, total, pagerCount, pagination, className }: PaginationProps) {
  const { t } = useTranslation()
  const totalPages = useMemo(
    () => Math.ceil(total / pageSize),
    [total, pageSize],
  )
  const pagerCountActual = useMemo(
    () => Math.max(0, Math.min(pagerCount, totalPages) - 2),
    [totalPages, pagerCount],
  )

  const pager = (item: number) => (
    <button
      type="button"
      className={cell(item === page)}
      disabled={item === page}
      key={item}
      onClick={() => pagination(item)}
    >
      {item}
    </button>
  )

  return (
    <div className={`hidden h-max w-full shrink-0 items-center justify-between gap-3 p-2 sm:flex ${className}`}>
      <p className="text-body-md text-mute" dangerouslySetInnerHTML={{ __html: t('pagination.summary', { page, totalPages, total }) }} />

      <nav aria-label="Pagination" className="flex items-center gap-1">
        <button
          type="button"
          className={iconBtn}
          disabled={page === 1}
          title={t('pagination.prev')}
          onClick={() => pagination(page - 1)}
        >
          <SvgIcon name="angle-left" className="text-lg" />
        </button>
        {Array.from({ length: pagerCountActual }, (_, i) => i + 1).map(item => pager(item))}
        {totalPages > pagerCountActual && pagerCountActual > 0 && (
          <>
            <span className="inline-flex h-9 w-4 shrink-0 items-center justify-center text-body-md text-faint">…</span>
            {pager(totalPages)}
          </>
        )}
        <button
          type="button"
          className={iconBtn}
          disabled={page === totalPages}
          title={t('pagination.next')}
          onClick={() => pagination(page + 1)}
        >
          <SvgIcon name="angle-right" className="text-lg" />
        </button>
      </nav>
    </div>
  )
}

export default Pagination
