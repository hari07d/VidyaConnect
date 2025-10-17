import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

interface OfflineItem {
  id: number;
  type: 'booking' | 'donation';
  data: any;
  timestamp: number;
}

export function useOfflineSync() {
  const [pendingItems, setPendingItems] = useState<OfflineItem[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadPendingItems();

    // Listen for online event to trigger sync
    const handleOnline = () => {
      syncPendingItems();
    };

    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, []);

  const loadPendingItems = async () => {
    try {
      const db = await openDB();
      const bookings = await getAllFromStore(db, 'offlineBookings');
      const donations = await getAllFromStore(db, 'offlineDonations');

      const items: OfflineItem[] = [
        ...bookings.map((b: any) => ({ ...b, type: 'booking' as const })),
        ...donations.map((d: any) => ({ ...d, type: 'donation' as const }))
      ];

      setPendingItems(items);
    } catch (error) {
      console.error('Failed to load pending items:', error);
    }
  };

  const saveOfflineBooking = async (bookingData: any) => {
    try {
      const db = await openDB();
      const item: OfflineItem = {
        id: Date.now(),
        type: 'booking',
        data: bookingData,
        timestamp: Date.now()
      };

      await addToStore(db, 'offlineBookings', item);
      setPendingItems(prev => [...prev, item]);

      toast({
        title: 'Saved Offline',
        description: 'Your booking will be submitted when you\'re back online.',
      });

      // Register background sync if available
      if ('serviceWorker' in navigator && 'SyncManager' in window) {
        try {
          const registration = await navigator.serviceWorker.ready;
          await (registration as any).sync.register('sync-bookings');
        } catch (error) {
          console.log('Background sync not supported or failed:', error);
        }
      }

      return true;
    } catch (error) {
      console.error('Failed to save offline booking:', error);
      toast({
        title: 'Error',
        description: 'Failed to save booking offline.',
        variant: 'destructive',
      });
      return false;
    }
  };

  const saveOfflineDonation = async (donationData: any) => {
    try {
      const db = await openDB();
      const item: OfflineItem = {
        id: Date.now(),
        type: 'donation',
        data: donationData,
        timestamp: Date.now()
      };

      await addToStore(db, 'offlineDonations', item);
      setPendingItems(prev => [...prev, item]);

      toast({
        title: 'Saved Offline',
        description: 'Your donation will be processed when you\'re back online.',
      });

      // Register background sync if available
      if ('serviceWorker' in navigator && 'SyncManager' in window) {
        try {
          const registration = await navigator.serviceWorker.ready;
          await (registration as any).sync.register('sync-donations');
        } catch (error) {
          console.log('Background sync not supported or failed:', error);
        }
      }

      return true;
    } catch (error) {
      console.error('Failed to save offline donation:', error);
      toast({
        title: 'Error',
        description: 'Failed to save donation offline.',
        variant: 'destructive',
      });
      return false;
    }
  };

  const syncPendingItems = async () => {
    if (!navigator.onLine || isSyncing) return;

    setIsSyncing(true);
    const db = await openDB();

    for (const item of pendingItems) {
      try {
        if (item.type === 'booking') {
          const response = await fetch('/api/seva-bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item.data)
          });

          if (response.ok) {
            await deleteFromStore(db, 'offlineBookings', item.id);
            toast({
              title: 'Booking Synced',
              description: 'Your seva booking has been confirmed!',
            });
          }
        } else if (item.type === 'donation') {
          const response = await fetch('/api/donations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item.data)
          });

          if (response.ok) {
            await deleteFromStore(db, 'offlineDonations', item.id);
            toast({
              title: 'Donation Synced',
              description: 'Your donation has been processed!',
            });
          }
        }
      } catch (error) {
        console.error('Sync failed for item:', item.id, error);
      }
    }

    setIsSyncing(false);
    loadPendingItems();
  };

  return {
    pendingItems,
    isSyncing,
    saveOfflineBooking,
    saveOfflineDonation,
    syncPendingItems,
  };
}

// IndexedDB helpers
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('TempleAppDB', 1);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      if (!db.objectStoreNames.contains('offlineBookings')) {
        db.createObjectStore('offlineBookings', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('offlineDonations')) {
        db.createObjectStore('offlineDonations', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('cachedSchedules')) {
        db.createObjectStore('cachedSchedules', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('cachedPrayers')) {
        db.createObjectStore('cachedPrayers', { keyPath: 'id' });
      }
    };
  });
}

function addToStore(db: IDBDatabase, storeName: string, data: any): Promise<void> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([storeName], 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.add(data);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

function getAllFromStore(db: IDBDatabase, storeName: string): Promise<any[]> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([storeName], 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function deleteFromStore(db: IDBDatabase, storeName: string, id: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([storeName], 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}
