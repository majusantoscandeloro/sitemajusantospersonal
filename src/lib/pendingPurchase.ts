const STORAGE_KEY = 'maju-santos-pending-purchase';

export interface PendingPurchaseItem {
  itemId: string;
  itemName: string;
  priceCents: number;
  quantity: number;
}

export interface PendingPurchase {
  valueCents: number;
  contentIds: string[];
  contentName: string;
  items?: PendingPurchaseItem[];
}

export function pendingPurchaseFromLine(line: {
  itemId: string;
  itemName: string;
  priceCents: number;
  quantity?: number;
}): PendingPurchase {
  const quantity = line.quantity && line.quantity > 0 ? Math.round(line.quantity) : 1;
  return {
    valueCents: line.priceCents * quantity,
    contentIds: [line.itemId],
    contentName: line.itemName,
    items: [
      {
        itemId: line.itemId,
        itemName: line.itemName,
        priceCents: line.priceCents,
        quantity,
      },
    ],
  };
}

function readPurchaseItems(value: unknown): PendingPurchaseItem[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const items = value.flatMap((entry) => {
    if (!entry || typeof entry !== 'object') return [];
    const item = entry as Partial<PendingPurchaseItem>;
    if (typeof item.itemId !== 'string' || !item.itemId) return [];
    if (typeof item.priceCents !== 'number' || item.priceCents <= 0) return [];
    const quantity = typeof item.quantity === 'number' && item.quantity > 0 ? Math.round(item.quantity) : 1;
    return [
      {
        itemId: item.itemId,
        itemName: typeof item.itemName === 'string' && item.itemName ? item.itemName : item.itemId,
        priceCents: item.priceCents,
        quantity,
      },
    ];
  });
  return items.length > 0 ? items : undefined;
}

export function savePendingPurchase(purchase: PendingPurchase): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(purchase));
  } catch {
    // não bloquear o pagamento se o storage falhar
  }
}

export function readPendingPurchase(): PendingPurchase | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingPurchase;
    if (!parsed || typeof parsed.valueCents !== 'number') return null;
    return {
      valueCents: parsed.valueCents,
      contentIds: Array.isArray(parsed.contentIds) ? parsed.contentIds.filter(Boolean) : [],
      contentName: typeof parsed.contentName === 'string' ? parsed.contentName : '',
      items: readPurchaseItems(parsed.items),
    };
  } catch {
    return null;
  }
}
