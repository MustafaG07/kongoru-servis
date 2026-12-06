import { useEffect, useRef, useState, type FormEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { calculatePrice, formatTry, readItemPriceFromState } from '@/services/pricing';
import type {
  AdminSummarySelection,
  FinanceConfig,
  PricesStateMap,
  ServiceGroupsMap,
} from '@/types';

interface AdminControlPanelProps {
  financeConfig: FinanceConfig;
  onFinanceChange: (dollarRate: string, vatRate: string) => void;
  selectedDevice: string;
  selectedBrand: string;
  selectedSummary: AdminSummarySelection | null;
  pricesState: PricesStateMap;
  onResetSummary: () => void;
  categories: readonly string[];
  serviceGroups: ServiceGroupsMap;
  onAddDevice: (brand: string, name: string) => boolean;
  onAddQuality: (groupName: string, qualityName: string) => boolean;
  onAddGroup: (groupName: string) => boolean;
  onAddBrand: (brandName: string) => boolean;
}

type AddTab = 'device' | 'quality' | 'group' | 'brand';

const fieldLabel = 'text-xs font-medium leading-none text-muted-foreground';
const fieldInput = 'h-10 bg-[var(--bg-elevated)] text-base sm:h-9 sm:text-[13px]';
const fieldSelect =
  'h-10 w-full min-w-0 bg-[var(--bg-elevated)] text-base data-[size=default]:h-10 sm:h-9 sm:text-[13px] sm:data-[size=default]:h-9';

export function AdminControlPanel({
  financeConfig,
  onFinanceChange,
  selectedDevice,
  selectedBrand,
  selectedSummary,
  pricesState,
  onResetSummary,
  categories,
  serviceGroups,
  onAddDevice,
  onAddQuality,
  onAddGroup,
  onAddBrand,
}: AdminControlPanelProps) {
  const groupKeys = Object.keys(serviceGroups);

  const [tab, setTab] = useState<AddTab>('device');
  const [deviceBrand, setDeviceBrand] = useState(selectedBrand || categories[0] || '');
  const [newDeviceName, setNewDeviceName] = useState('');
  const [qualityGroup, setQualityGroup] = useState(groupKeys[0] || '');
  const [newQualityName, setNewQualityName] = useState('');
  const [newGroupName, setNewGroupName] = useState('');
  const [newBrandName, setNewBrandName] = useState('');

  const prevSelectedBrandRef = useRef(selectedBrand);

  useEffect(() => {
    const selectedBrandChanged = prevSelectedBrandRef.current !== selectedBrand;
    prevSelectedBrandRef.current = selectedBrand;

    setDeviceBrand((prev) => {
      if (selectedBrandChanged && selectedBrand && categories.includes(selectedBrand)) {
        return selectedBrand;
      }
      if (prev && categories.includes(prev)) return prev;
      if (selectedBrand && categories.includes(selectedBrand)) return selectedBrand;
      return categories[0] || '';
    });
  }, [categories, selectedBrand]);

  useEffect(() => {
    if (!groupKeys.includes(qualityGroup)) {
      setQualityGroup(groupKeys[0] || '');
    }
  }, [groupKeys, qualityGroup]);

  const hasMatchingSummary = Boolean(
    selectedSummary &&
      selectedSummary.brand === selectedBrand &&
      selectedSummary.device === selectedDevice,
  );

  let serviceText = 'Seçilmedi';
  let priceText = '— ₺';

  if (hasMatchingSummary && selectedSummary) {
    serviceText = `${selectedSummary.group} · ${selectedSummary.quality}`;
    const { usd, labor } = readItemPriceFromState(
      pricesState,
      selectedSummary.brand,
      selectedSummary.device,
      selectedSummary.group,
      selectedSummary.quality,
    );
    const calc = calculatePrice(
      usd,
      labor,
      financeConfig.rate,
      financeConfig.vatRate,
      financeConfig.roundingMode,
    );
    priceText = calc.hasPrice ? formatTry(calc.finalPrice) : '— ₺';
  }

  const submitDevice = (e: FormEvent) => {
    e.preventDefault();
    if (onAddDevice(deviceBrand, newDeviceName)) setNewDeviceName('');
  };
  const submitQuality = (e: FormEvent) => {
    e.preventDefault();
    if (onAddQuality(qualityGroup, newQualityName)) setNewQualityName('');
  };
  const submitGroup = (e: FormEvent) => {
    e.preventDefault();
    if (onAddGroup(newGroupName)) setNewGroupName('');
  };
  const submitBrand = (e: FormEvent) => {
    e.preventDefault();
    if (onAddBrand(newBrandName)) setNewBrandName('');
  };

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-12">
      {/* 1. Kur ve KDV */}
      <Card
        aria-label="Kur ve KDV"
        className="flex flex-col justify-between gap-2.5 rounded-xl border bg-[var(--bg-surface)] p-3.5 shadow-none xl:col-span-3"
      >
        <div className="text-[13px] font-semibold text-foreground">Kur ve KDV</div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="v3DollarRate" className={fieldLabel}>
              Dolar kuru (₺)
            </Label>
            <Input
              id="v3DollarRate"
              type="number"
              step="0.01"
              min="0"
              inputMode="decimal"
              value={String(financeConfig.rate)}
              onChange={(e) => onFinanceChange(e.target.value, String(financeConfig.vatRate))}
              className={`${fieldInput} mono-nums text-right font-medium`}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="v3VatRate" className={fieldLabel}>
              KDV (%)
            </Label>
            <Input
              id="v3VatRate"
              type="number"
              step="1"
              min="0"
              max="100"
              inputMode="decimal"
              value={String(financeConfig.vatRate)}
              onChange={(e) => onFinanceChange(String(financeConfig.rate), e.target.value)}
              className={`${fieldInput} mono-nums text-right font-medium`}
            />
          </div>
        </div>
      </Card>

      {/* 2. Seçili İşlem Özeti */}
      <Card
        aria-label="Seçili işlem özeti"
        className="flex flex-col justify-between gap-2.5 rounded-xl border bg-[var(--bg-surface)] p-3.5 shadow-none xl:col-span-3"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-semibold text-foreground">Seçili işlem</span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onResetSummary}
            disabled={!hasMatchingSummary}
            aria-label="Seçimi sıfırla"
            title="Seçimi sıfırla"
            className="size-7 shrink-0"
          >
            <RotateCcw className="size-3.5" />
          </Button>
        </div>

        <div className="flex items-center justify-between gap-2.5 rounded-lg border bg-[var(--bg-elevated)] px-3 py-2">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-foreground">
              {selectedDevice || 'Cihaz seçilmedi'}
            </div>
            <div className="truncate text-xs text-muted-foreground">{serviceText}</div>
          </div>
          <span className="mono-nums shrink-0 rounded-md border border-[var(--price-border)] bg-[var(--price-bg)] px-2.5 py-1 text-[13px] font-semibold text-[var(--price-text)]">
            {priceText}
          </span>
        </div>
      </Card>

      {/* 3. Kataloğa Ekle */}
      <Card
        aria-label="Katalog ekle"
        className="flex flex-col justify-between gap-2.5 rounded-xl border bg-[var(--bg-surface)] p-3.5 shadow-none md:col-span-2 xl:col-span-6"
      >
        <Tabs value={tab} onValueChange={(v) => setTab(v as AddTab)}>
          <TabsList className="grid !h-auto w-full grid-cols-4 gap-1 rounded-lg bg-[var(--bg-elevated)] p-1">
            {(
              [
                ['device', 'Cihaz'],
                ['quality', 'Kalite'],
                ['group', 'Hizmet'],
                ['brand', 'Sınıf'],
              ] as const
            ).map(([value, label]) => (
              <TabsTrigger
                key={value}
                value={value}
                className="h-8.5 w-full px-2 text-[13px] font-medium sm:h-8 sm:text-xs"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {tab === 'device' && (
          <form
            onSubmit={submitDevice}
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-end"
          >
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="v3QuickDeviceBrand" className={fieldLabel}>
                Cihaz sınıfı
              </Label>
              <Select value={deviceBrand} onValueChange={setDeviceBrand}>
                <SelectTrigger id="v3QuickDeviceBrand" className={fieldSelect}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="v3QuickDeviceName" className={fieldLabel}>
                Cihaz adı
              </Label>
              <Input
                id="v3QuickDeviceName"
                value={newDeviceName}
                onChange={(e) => setNewDeviceName(e.target.value)}
                className={fieldInput}
              />
            </div>
            <Button type="submit" className="h-10 shrink-0 px-3.5 text-xs sm:h-9">
              + Cihaz
            </Button>
          </form>
        )}

        {tab === 'quality' && (
          <form
            onSubmit={submitQuality}
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-end"
          >
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="v3QuickQualityGroup" className={fieldLabel}>
                Ana grup
              </Label>
              <Select value={qualityGroup} onValueChange={setQualityGroup}>
                <SelectTrigger id="v3QuickQualityGroup" className={fieldSelect}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {groupKeys.map((grp) => (
                    <SelectItem key={grp} value={grp}>
                      {grp}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="v3QuickQualityName" className={fieldLabel}>
                Kalite adı
              </Label>
              <Input
                id="v3QuickQualityName"
                value={newQualityName}
                onChange={(e) => setNewQualityName(e.target.value)}
                className={fieldInput}
              />
            </div>
            <Button
              type="submit"
              className="h-10 shrink-0 bg-emerald-600 px-3.5 text-xs text-white hover:bg-emerald-700 sm:h-9"
            >
              + Kalite
            </Button>
          </form>
        )}

        {tab === 'group' && (
          <form
            onSubmit={submitGroup}
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"
          >
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="v3QuickGroupName" className={fieldLabel}>
                Yeni hizmet
              </Label>
              <Input
                id="v3QuickGroupName"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                className={fieldInput}
              />
            </div>
            <Button
              type="submit"
              className="h-10 shrink-0 bg-indigo-600 px-3.5 text-xs text-white hover:bg-indigo-700 sm:h-9"
            >
              + Hizmet
            </Button>
          </form>
        )}

        {tab === 'brand' && (
          <form
            onSubmit={submitBrand}
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"
          >
            <div className="flex min-w-0 flex-col gap-1.5">
              <Label htmlFor="v3QuickBrandName" className={fieldLabel}>
                Yeni sınıf
              </Label>
              <Input
                id="v3QuickBrandName"
                value={newBrandName}
                onChange={(e) => setNewBrandName(e.target.value)}
                className={fieldInput}
              />
            </div>
            <Button
              type="submit"
              variant="outline"
              className="h-10 shrink-0 border-[var(--warning-border)] bg-[var(--warning-soft)] px-3.5 text-xs text-[var(--warning)] hover:opacity-90 sm:h-9"
            >
              + Sınıf
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}
