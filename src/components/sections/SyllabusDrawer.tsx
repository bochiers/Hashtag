import { Button, Dialog } from '@/components/ui'
import { useLanguage } from '@/context/language-store'
import { getCoreMaterials } from '@/data/courses'
import { getSiteContent } from '@/data/siteContent'
import { formatRupiah } from '@/lib/pricing'

export interface SyllabusDrawerProps {
  open: boolean
  activeLabel: string
  activePrice: number | null
  isOtherProgram: boolean
  onClose: () => void
  onSelectActive: () => void
}

export function SyllabusDrawer({
  open,
  activeLabel,
  activePrice,
  isOtherProgram,
  onClose,
  onSelectActive,
}: SyllabusDrawerProps) {
  const { lang } = useLanguage()
  const { materialsDrawer, pricingSection } = getSiteContent(lang)
  const coreMaterials = getCoreMaterials(lang)

  return (
    <Dialog
      open={open}
      onClose={onClose}
      variant="drawer"
      closeLabel={materialsDrawer.closePanelAriaLabel}
      title={materialsDrawer.title}
      description={materialsDrawer.description}
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-[var(--color-muted)]">{materialsDrawer.footerRateLabel}</p>
            <p className="font-mono text-sm font-medium tabular-nums text-[var(--color-ink)]">
              {activeLabel}
              {activePrice !== null
                ? ` · ${formatRupiah(activePrice)}`
                : ` · ${pricingSection.otherPriceLabel}`}
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            className="whitespace-nowrap"
            onClick={() => {
              onSelectActive()
              onClose()
            }}
          >
            {isOtherProgram ? materialsDrawer.otherSelectCta : materialsDrawer.selectCta}
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-[var(--color-accent)]/15 bg-[var(--color-accent-soft)]/70 p-4 space-y-1.5">
          <p className="text-xs font-semibold text-[var(--color-accent)]">
            {materialsDrawer.includedHeading}
          </p>
          <p className="text-sm leading-relaxed text-[var(--color-ink)]">
            {materialsDrawer.includedDetail}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-[var(--color-ink)]">
            {materialsDrawer.materialsHeading}
          </h3>
          <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {coreMaterials.map((item) => (
              <li key={item.number} className="py-3.5 space-y-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-medium tabular-nums text-[var(--color-accent)]">
                    {item.number}
                  </span>
                  <h4 className="text-sm font-semibold text-[var(--color-ink)]">{item.name}</h4>
                </div>
                <p className="pl-6 text-xs leading-relaxed text-[var(--color-muted)]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Dialog>
  )
}
