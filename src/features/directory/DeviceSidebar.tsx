import { useState, type RefObject } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  MoreHorizontal,
  Search,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import type { DevicesByBrand } from '@/types';
import { cn } from '@/utils/cn';

interface DeviceSidebarProps {
  categories: readonly string[];
  devicesMap: DevicesByBrand;
  activeBrandFilter: string;
  onChangeBrandFilter: (brand: string) => void;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
  selectedBrand: string;
  selectedDevice: string;
  onSelectDevice: (brand: string, device: string) => void;
  isCustomerMode: boolean;
  onMoveDevice: (brand: string, device: string, delta: -1 | 1) => void;
  onSortBrandDevices: (brand: string) => void;
  onRemoveDevice: (brand: string, device: string) => void;
  searchInputRef?: RefObject<HTMLInputElement | null>;
}

export function DeviceSidebar({
  categories,
  devicesMap,
  activeBrandFilter,
  onChangeBrandFilter,
  searchQuery,
  onChangeSearchQuery,
  selectedBrand,
  selectedDevice,
  onSelectDevice,
  isCustomerMode,
  onMoveDevice,
  onSortBrandDevices,
  onRemoveDevice,
  searchInputRef,
}: DeviceSidebarProps) {
  const { isMobile, setOpenMobile } = useSidebar();
  const [pendingDelete, setPendingDelete] = useState<{ brand: string; device: string } | null>(
    null,
  );
  if (isMobile) return null;
  const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
  const targetBrands = activeBrandFilter === 'ALL' ? categories : [activeBrandFilter];
  const canReorder = !isCustomerMode && !q;

  const grouped = targetBrands
    .map((brand) => {
      const list = (devicesMap[brand] || []).filter((dev) => {
        if (!q) return true;
        return (
          dev.toLocaleLowerCase('tr-TR').includes(q) ||
          brand.toLocaleLowerCase('tr-TR').includes(q)
        );
      });
      return { brand, devices: list };
    })
    .filter((entry) => entry.devices.length > 0);

  return (
    <Sidebar variant="floating" className="no-print">
      <SidebarHeader className="gap-2.5 p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              onClick={() => {
                onChangeBrandFilter('ALL');
                onChangeSearchQuery('');
              }}
              className="h-12 data-[active=true]:bg-transparent"
            >
              <div className="flex aspect-square size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Wrench className="size-4" />
              </div>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="text-[15px] font-semibold tracking-tight">KONGORU</span>
                <span className="text-xs text-muted-foreground">
                  {isCustomerMode ? 'Fiyat Listesi' : 'Yönetici Paneli'}
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 size-3.5 text-muted-foreground" />
          <Input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearchQuery(e.target.value)}
            placeholder="Model veya marka ara"
            className="h-9 bg-background pr-9 pl-8.5 text-sm md:text-[13px]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearchQuery('')}
              aria-label="Aramayı temizle"
              className="absolute right-2 inline-flex size-6 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <Select value={activeBrandFilter} onValueChange={onChangeBrandFilter}>
          <SelectTrigger className="h-9 w-full bg-background text-[13px] data-[size=default]:h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Tüm markalar</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          {grouped.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-muted-foreground">
              Aramayla eşleşen cihaz bulunamadı.
            </div>
          ) : (
            <SidebarMenu className="gap-1.5">
              {grouped.map(({ brand, devices }) => (
                <SidebarMenuItem key={brand}>
                  <div className="flex items-center justify-between gap-1 px-2 py-0.5">
                    <div className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-sidebar-foreground">
                      <span className="truncate">{brand}</span>
                      <span className="mono-nums font-normal text-muted-foreground">
                        {devices.length}
                      </span>
                    </div>
                    {canReorder && devices.length > 1 && (
                      <button
                        type="button"
                        title="Nesle göre sırala"
                        aria-label={`${brand} cihazlarını nesle göre sırala`}
                        onClick={() => onSortBrandDevices(brand)}
                        className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      >
                        <ArrowUpDown className="size-3.5" />
                      </button>
                    )}
                  </div>

                  <SidebarMenuSub className="mr-0 ml-2.5 pr-0">
                    {devices.map((dev, idx) => {
                      const isActive = brand === selectedBrand && dev === selectedDevice;
                      return (
                        <SidebarMenuSubItem
                          key={`${brand}-${dev}`}
                          className="group/sub-item flex items-center"
                        >
                          <SidebarMenuSubButton
                            asChild
                            isActive={isActive}
                            className="h-auto min-h-8 flex-1 py-1.5 text-[13px] leading-snug"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                onSelectDevice(brand, dev);
                                setOpenMobile(false);
                              }}
                              className="w-full text-left"
                            >
                              <span className="min-w-0 flex-1 break-words whitespace-normal">
                                {dev}
                              </span>
                              {isActive && (
                                <Check className="size-3.5 shrink-0 text-[var(--quality-accent)]" />
                              )}
                            </button>
                          </SidebarMenuSubButton>

                          {!isCustomerMode && (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <button
                                  type="button"
                                  aria-label={`${dev} işlemleri`}
                                  className={cn(
                                    'ml-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-opacity hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:opacity-100 data-[state=open]:opacity-100',
                                    'opacity-100 md:opacity-0 md:group-hover/sub-item:opacity-100 md:group-focus-within/sub-item:opacity-100',
                                  )}
                                >
                                  <MoreHorizontal className="size-3.5" />
                                </button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-44">
                                {canReorder && (
                                  <>
                                    <DropdownMenuItem
                                      disabled={idx === 0}
                                      onClick={() => onMoveDevice(brand, dev, -1)}
                                    >
                                      <ArrowUp /> Yukarı taşı
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      disabled={idx === devices.length - 1}
                                      onClick={() => onMoveDevice(brand, dev, 1)}
                                    >
                                      <ArrowDown /> Aşağı taşı
                                    </DropdownMenuItem>
                                  </>
                                )}
                                <DropdownMenuItem
                                  variant="destructive"
                                  onClick={() => setPendingDelete({ brand, device: dev })}
                                >
                                  <Trash2 /> Cihazı sil
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                        </SidebarMenuSubItem>
                      );
                    })}
                  </SidebarMenuSub>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          )}
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />

      <AlertDialog
        open={pendingDelete !== null}
        onOpenChange={(next) => {
          if (!next) setPendingDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cihazı Sil</AlertDialogTitle>
            <AlertDialogDescription>
              {pendingDelete
                ? `"${pendingDelete.device}" (${pendingDelete.brand}) cihazını ve bu cihaza ait fiyat kayıtlarını silmek istiyor musunuz?`
                : ''}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>İptal</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (!pendingDelete) return;
                onRemoveDevice(pendingDelete.brand, pendingDelete.device);
                setPendingDelete(null);
              }}
            >
              Cihazı Sil
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Sidebar>
  );
}
