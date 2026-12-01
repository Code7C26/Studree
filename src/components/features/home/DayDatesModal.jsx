import { Modal } from '../../ui/Modal'
import { Button } from '../../ui/Button'
import { Icon } from '../../ui/Icon'
import { formatShortDate } from '../../../lib/home/dates.js'
import { useI18n } from '../../../hooks/useI18n.js'

/**
 * Fechas de un mismo día, cuando hay más de una: se elige cuál abrir para
 * editarla o borrarla, o se agrega otra. Ver docs/features/home.md.
 * @param {Object} props
 * @param {string} props.dateKey - `YYYY-MM-DD`
 * @param {import('../../../types/models.js').ImportantDate[]} props.items
 * @param {() => void} props.onClose
 * @param {(date: import('../../../types/models.js').ImportantDate) => void} props.onSelect
 * @param {() => void} props.onAdd
 */
export function DayDatesModal({ dateKey, items, onClose, onSelect, onAdd }) {
  const { t, lang } = useI18n()

  return (
    <Modal open onClose={onClose} title={t('home.dayDates.title', { date: formatShortDate(dateKey, lang) })}>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item)}
              className="flex min-h-10 w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm transition-colors hover:bg-surface-2"
            >
              <span className="min-w-0 flex-1 truncate text-text">{item.title}</span>
              <Icon name="chevron-right" size={14} className="shrink-0 text-text-muted" />
            </button>
          </li>
        ))}
      </ul>
      <Button variant="ghost" className="mt-3 w-full" onClick={onAdd}>
        <Icon name="plus" size={14} /> {t('home.calendar.addShort')}
      </Button>
    </Modal>
  )
}
