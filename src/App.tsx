import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { ErrorState } from '@/components/assistant-ui/elements/error-state';
import { ChevronDown } from 'lucide-react';
import { Toaster } from '@/components/ui/sonner';
import { SidebarInset, SidebarProvider, useSidebar } from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';
import { DeviceSidebar } from '@/features/directory/DeviceSidebar';
import { Topbar } from '@/features/layout/Topbar';
import { BackupDialog } from '@/features/modals/BackupDialog';
import { PasswordDialog } from '@/features/modals/PasswordDialog';
import { GlobalSearchDialog } from '@/features/search/GlobalSearchDialog';
import { MobileQuickSearch } from '@/features/search/MobileQuickSearch';
import { AdminControlPanel } from '@/features/workbench/AdminControlPanel';
import { AdminServiceGrid } from '@/features/workbench/AdminServiceGrid';
import { CustomerQuoteBar } from '@/features/workbench/CustomerQuoteBar';
import { CustomerServiceGrid } from '@/features/workbench/CustomerServiceGrid';
import { DeviceBanner } from '@/features/workbench/DeviceBanner';
import { useKongoruCatalog } from '@/hooks/useKongoruCatalog';
import { useTheme } from '@/hooks/useTheme';
import { getTodayDateKey } from '@/services/csvBackup';
import type { SearchDocument } from '@/services/search';
import { cn } from '@/utils/cn';

function SidebarKeyboardBridge({
  searchInputRef,
}: {
  searchInputRef: React.RefObject<HTMLInputElement | null>;
}) {
  const { isMobile } = useSidebar();
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName || '';
      if (e.key === '/' && !isMobile && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
        e.preventDefault();
        setTimeout(() => searchInputRef.current?.focus(), 20);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMobile, searchInputRef]);
  return null;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    catalog,
    financeConfig,
    searchIndex,
    isCustomerMode,
    setMobilePane,
    selectedBrand,
    selectedDevice,
    activeBrandFilter,
    setActiveBrandFilter,
    activeServiceFilter,
    setActiveServiceFilter,
    deviceSearchQuery,
    setDeviceSearchQuery,
    selectedQuoteItems,
    toggleQuoteItem,
    removeQuoteItem,
    clearQuoteSelection,
    selectedAdminSummary,
    setSelectedAdminSummary,
    syncStatus,
    syncText,
    syncError,
    isSyncing,
    dailyBackups,
    backupDirHandle,
    customFolderMsg,
    selectDevice,
    selectBrandFromBanner,
    loginAdmin,
    switchToCustomerMode,
    changeAdminPassword,
    syncFromCloud,
    updateFinance,
    updateItemPrice,
    addBrand,
    addDevice,
    removeDevice,
    moveDevice,
    sortBrandDevices,
    addGroup,
    addQuality,
    removeGroup,
    removeQualityFromGroup,
    restoreFromCsvText,
    takeManualBackupNow,
    downloadCurrentCsv,
    downloadDailyBackup,
    deleteDailyBackup,
    connectBackupFolder,
    disconnectBackupFolder,
  } = useKongoruCatalog();

  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [flashTargetKey, setFlashTargetKey] = useState<string | null>(null);

  const sidebarSearchRef = useRef<HTMLInputElement | null>(null);
  const centerPaneRef = useRef<HTMLElement | null>(null);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.body.setAttribute('data-mode', isCustomerMode ? 'customer' : 'admin');
  }, [isCustomerMode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setGlobalSearchOpen(true);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerFlash = useCallback((key: string) => {
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    setFlashTargetKey(null);
    requestAnimationFrame(() => {
      setFlashTargetKey(key);
      flashTimerRef.current = setTimeout(() => setFlashTargetKey(null), 2200);
    });
  }, []);

  const handleJumpToSearchDocument = useCallback(
    (doc: SearchDocument) => {
      if (activeServiceFilter !== 'ALL') {
        setActiveServiceFilter('ALL');
      }
      if (activeBrandFilter !== 'ALL' && activeBrandFilter !== doc.brand) {
        setActiveBrandFilter('ALL');
      }

      selectDevice(doc.brand, doc.device);
      setMobilePane('stage');

      requestAnimationFrame(() => {
        setTimeout(() => {
          if (doc.kind === 'device') {
            if (centerPaneRef.current) centerPaneRef.current.scrollTop = 0;
            triggerFlash('device');
            return;
          }

          if (doc.kind === 'group') {
            const cardEl = document.querySelector<HTMLElement>(
              `[data-service-group="${CSS.escape(doc.group)}"]`,
            );
            if (cardEl) {
              cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              triggerFlash(`group:${doc.group}`);
            } else {
              if (centerPaneRef.current) centerPaneRef.current.scrollTop = 0;
              toast.info(`${doc.device} · ${doc.group} için henüz fiyat girilmemiş.`);
            }
            return;
          }

          const itemSelector = `[data-service-item="${CSS.escape(`${doc.group}|${doc.quality}`)}"]`;
          const itemEl = document.querySelector<HTMLElement>(itemSelector);
          if (itemEl) {
            itemEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            triggerFlash(`item:${doc.group}|${doc.quality}`);
            if (!isCustomerMode) {
              setSelectedAdminSummary({
                brand: doc.brand,
                device: doc.device,
                group: doc.group,
                quality: doc.quality,
              });
            }
          } else {
            const parentEl = document.querySelector<HTMLElement>(
              `[data-service-group="${CSS.escape(doc.group)}"]`,
            );
            parentEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            toast.info(
              `${doc.device} · ${doc.group} (${doc.quality}) için henüz fiyat girilmemiş.`,
            );
          }
        }, 40);
      });
    },
    [
      activeBrandFilter,
      activeServiceFilter,
      isCustomerMode,
      selectDevice,
      setActiveBrandFilter,
      setActiveServiceFilter,
      setMobilePane,
      setSelectedAdminSummary,
      triggerFlash,
    ],
  );

  const todayKey = getTodayDateKey();
  const hasTodayBackup = Boolean(dailyBackups[todayKey]);
  const backupCount = Object.keys(dailyBackups).length;

  return (
    <TooltipProvider delayDuration={200}>
      <SidebarProvider className="h-[100dvh] min-h-0 overflow-hidden bg-background text-foreground print:h-auto print:overflow-visible">
        <SidebarKeyboardBridge searchInputRef={sidebarSearchRef} />
        <DeviceSidebar
          categories={catalog.categories}
          devicesMap={catalog.devicesMap}
          activeBrandFilter={activeBrandFilter}
          onChangeBrandFilter={setActiveBrandFilter}
          searchQuery={deviceSearchQuery}
          onChangeSearchQuery={setDeviceSearchQuery}
          selectedBrand={selectedBrand}
          selectedDevice={selectedDevice}
          onSelectDevice={selectDevice}
          isCustomerMode={isCustomerMode}
          onMoveDevice={moveDevice}
          onSortBrandDevices={sortBrandDevices}
          onRemoveDevice={removeDevice}
          searchInputRef={sidebarSearchRef}
        />
        <SidebarInset className="min-h-0 min-w-0 overflow-hidden print:overflow-visible">
        <div className="no-print">
          <Topbar
            selectedBrand={selectedBrand}
            selectedDevice={selectedDevice}
            isCustomerMode={isCustomerMode}
            theme={theme}
            onToggleTheme={toggleTheme}
            syncStatus={syncStatus}
            syncText={syncText}
            onSyncCloud={() => void syncFromCloud(true)}
            onOpenGlobalSearch={() => setGlobalSearchOpen(true)}
            onLoginAdmin={loginAdmin}
            onSwitchToCustomerMode={switchToCustomerMode}
            onOpenBackupModal={() => setBackupModalOpen(true)}
            onOpenPasswordModal={() => setPasswordModalOpen(true)}
            hasTodayBackup={hasTodayBackup}
            backupCount={backupCount}
          />
        </div>

        <div className="no-print">
          <MobileQuickSearch
            searchIndex={searchIndex}
            activeBrand={selectedBrand}
            activeDevice={selectedDevice}
            onSelectResult={handleJumpToSearchDocument}
          />
        </div>

          <main
            ref={centerPaneRef}
            className={cn(
              'min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-3.5 pb-6 sm:px-5 print:overflow-visible print:bg-white',
              'flex',
              selectedQuoteItems.size > 0 ? 'pb-28' : 'pb-6',
            )}
          >
            {!isCustomerMode && syncError && (
              <ErrorState
                title="Bulut Senkronizasyonu Hatası"
                detail={syncError}
                retrying={isSyncing}
                onRetry={() => void syncFromCloud(true)}
                className="no-print max-w-full rounded-xl border border-[var(--danger-border)]"
              />
            )}

            {!isCustomerMode && (
              <div className="no-print space-y-2">
                <button
                  type="button"
                  onClick={() => setAdminPanelOpen((v) => !v)}
                  aria-expanded={adminPanelOpen}
                  className="flex min-h-11 w-full items-center justify-between rounded-xl border bg-[var(--bg-surface)] px-4 text-sm font-semibold lg:hidden"
                >
                  Kur, KDV ve katalog yönetimi
                  <ChevronDown
                    className={cn('size-4 transition-transform', adminPanelOpen && 'rotate-180')}
                  />
                </button>
                <div className={cn(!adminPanelOpen && 'max-lg:hidden')}>
                <AdminControlPanel
                  financeConfig={financeConfig}
                  onFinanceChange={updateFinance}
                  selectedDevice={selectedDevice}
                  selectedBrand={selectedBrand}
                  selectedSummary={selectedAdminSummary}
                  pricesState={catalog.pricesState}
                  onResetSummary={() => setSelectedAdminSummary(null)}
                  categories={catalog.categories}
                  serviceGroups={catalog.serviceGroups}
                  onAddDevice={addDevice}
                  onAddQuality={addQuality}
                  onAddGroup={addGroup}
                  onAddBrand={addBrand}
                />
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <div
                className={cn(
                  'min-w-0 flex-1 space-y-3',
                  flashTargetKey === 'device' && 'search-flash rounded-xl',
                )}
              >
                <div className="no-print">
                  <DeviceBanner
                    categories={catalog.categories}
                    devicesMap={catalog.devicesMap}
                    selectedBrand={selectedBrand}
                    selectedDevice={selectedDevice}
                    onSelectBrandFromBanner={selectBrandFromBanner}
                    onSelectDeviceFromBanner={selectDevice}
                    onRemoveDevice={removeDevice}
                    isCustomerMode={isCustomerMode}
                    financeConfig={financeConfig}
                    serviceGroups={catalog.serviceGroups}
                    pricesState={catalog.pricesState}
                    activeServiceFilter={activeServiceFilter}
                    onSelectServiceFilter={setActiveServiceFilter}
                  />
                </div>

                {isCustomerMode ? (
                  <div className="no-print">
                    <CustomerServiceGrid
                      selectedBrand={selectedBrand}
                      selectedDevice={selectedDevice}
                      serviceGroups={catalog.serviceGroups}
                      activeServiceFilter={activeServiceFilter}
                      pricesState={catalog.pricesState}
                      financeConfig={financeConfig}
                      selectedQuoteItems={selectedQuoteItems}
                      onToggleQuoteItem={toggleQuoteItem}
                      flashTargetKey={flashTargetKey}
                    />
                  </div>
                ) : (
                  <AdminServiceGrid
                    selectedBrand={selectedBrand}
                    selectedDevice={selectedDevice}
                    serviceGroups={catalog.serviceGroups}
                    activeServiceFilter={activeServiceFilter}
                    pricesState={catalog.pricesState}
                    financeConfig={financeConfig}
                    selectedAdminSummary={selectedAdminSummary}
                    onSelectAdminSummary={setSelectedAdminSummary}
                    onPriceChange={updateItemPrice}
                    onRemoveGroup={removeGroup}
                    onRemoveQuality={removeQualityFromGroup}
                    onAddQuality={addQuality}
                    flashTargetKey={flashTargetKey}
                  />
                )}
              </div>
            </div>
          </main>

        {isCustomerMode && (
          <CustomerQuoteBar
            items={selectedQuoteItems}
            onRemoveItem={removeQuoteItem}
            onClearAll={clearQuoteSelection}
          />
        )}

        <GlobalSearchDialog
          open={globalSearchOpen}
          onOpenChange={setGlobalSearchOpen}
          searchIndex={searchIndex}
          activeBrand={selectedBrand}
          activeDevice={selectedDevice}
          onSelectResult={handleJumpToSearchDocument}
        />

        <PasswordDialog
          open={passwordModalOpen}
          onOpenChange={setPasswordModalOpen}
          onSubmitPasswordChange={changeAdminPassword}
        />

        <BackupDialog
          open={backupModalOpen}
          onOpenChange={setBackupModalOpen}
          dailyBackups={dailyBackups}
          backupDirHandle={backupDirHandle}
          customFolderMsg={customFolderMsg}
          onTakeManualBackupNow={takeManualBackupNow}
          onConnectFolder={connectBackupFolder}
          onDisconnectFolder={disconnectBackupFolder}
          onDownloadCurrentCsv={downloadCurrentCsv}
          onRestoreCsvText={restoreFromCsvText}
          onDownloadDailyBackup={downloadDailyBackup}
          onDeleteDailyBackup={deleteDailyBackup}
        />

        </SidebarInset>
        <Toaster theme={theme} position="bottom-right" richColors />
      </SidebarProvider>
    </TooltipProvider>
  );
}

export default App;
