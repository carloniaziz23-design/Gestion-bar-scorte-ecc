import React, { useState, useMemo, useEffect } from 'react';
import {
  Bell,
  Send,
  Copy,
  Check,
  Search,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Minus,
  Package,
  Users,
  SlidersHorizontal,
  RotateCcw,
  MessageSquare,
  Sparkles,
  Phone,
  Building2,
  Download,
  Upload
} from 'lucide-react';

const INITIAL_ITEMS = [
  // 1. Distillati Base (5)
  { id: 1, name: 'Gin Base', category: 'Distillati Base', minStock: 10, stock: 12, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 2, name: 'Vodka Base', category: 'Distillati Base', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 3, name: 'Rum Base', category: 'Distillati Base', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 4, name: 'Tequila Base', category: 'Distillati Base', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 5, name: 'Whiskey / Bourbon Base', category: 'Distillati Base', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },

  // 2. Aperitivi, Bitter & Vermouth (5)
  { id: 6, name: 'Aperol', category: 'Aperitivi, Bitter & Vermouth', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 7, name: 'Campari', category: 'Aperitivi, Bitter & Vermouth', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 8, name: 'Vermouth Rosso', category: 'Aperitivi, Bitter & Vermouth', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 9, name: 'Vermouth Dry / Bianco', category: 'Aperitivi, Bitter & Vermouth', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 10, name: 'Bitter / Triple Sec / Liquori Misc.', category: 'Aperitivi, Bitter & Vermouth', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },

  // 3. Amari & Grappe (8)
  { id: 11, name: 'Cynar', category: 'Amari & Grappe', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 12, name: 'Jefferson', category: 'Amari & Grappe', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 13, name: 'Montenegro', category: 'Amari & Grappe', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 14, name: 'Amaro del Capo', category: 'Amari & Grappe', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 15, name: 'Fernet Branca', category: 'Amari & Grappe', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 16, name: 'Branca Menta', category: 'Amari & Grappe', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 17, name: 'Grappa Bianca', category: 'Amari & Grappe', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 18, name: 'Grappa Barrique', category: 'Amari & Grappe', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },

  // 4. Liquori & Creme (4)
  { id: 19, name: 'Limoncello', category: 'Liquori & Creme', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 20, name: 'Kahlúa', category: 'Liquori & Creme', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 21, name: 'Jägermeister', category: 'Liquori & Creme', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 22, name: 'Malibu', category: 'Liquori & Creme', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },

  // 5. Toniche & Lemon (6)
  { id: 23, name: 'Tonica Pistola', category: 'Toniche & Lemon', minStock: 3, stock: 6, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 24, name: 'Tonica 1', category: 'Toniche & Lemon', minStock: 3, stock: 6, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 25, name: 'Tonica 2', category: 'Toniche & Lemon', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 26, name: 'Tonica 3', category: 'Toniche & Lemon', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 27, name: 'Lemon Pistola', category: 'Toniche & Lemon', minStock: 3, stock: 6, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 28, name: 'Lemon Premium', category: 'Toniche & Lemon', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Soft & Acque' },

  // 6. Soft Drink (7)
  { id: 29, name: 'Crodino', category: 'Soft Drink', minStock: 3, stock: 6, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 30, name: 'Coca Cola', category: 'Soft Drink', minStock: 3, stock: 8, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 31, name: 'Coca Zero', category: 'Soft Drink', minStock: 3, stock: 6, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 32, name: 'Cedrata', category: 'Soft Drink', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 33, name: 'Fanta', category: 'Soft Drink', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 34, name: 'Ginger Beer', category: 'Soft Drink', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 35, name: 'Pompelmo Rosa', category: 'Soft Drink', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Soft & Acque' },

  // 7. Acque (4)
  { id: 36, name: 'Acqua Naturale Grande', category: 'Acque', minStock: 3, stock: 12, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 37, name: 'Acqua Naturale Piccola', category: 'Acque', minStock: 3, stock: 10, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 38, name: 'Acqua Frizzante Grande', category: 'Acque', minStock: 3, stock: 12, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 39, name: 'Acqua Frizzante Piccola', category: 'Acque', minStock: 3, stock: 10, unitCost: 0, supplier: 'Fornitore Soft & Acque' },

  // 8. Succhi (4)
  { id: 40, name: 'Succo Arancia', category: 'Succhi', minStock: 3, stock: 6, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 41, name: 'Succo Ananas', category: 'Succhi', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 42, name: 'Succo Mela Verde', category: 'Succhi', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Soft & Acque' },
  { id: 43, name: 'Succo Pesca', category: 'Succhi', minStock: 3, stock: 5, unitCost: 0, supplier: 'Fornitore Soft & Acque' },

  // 9. Sciroppi, Puree & Analcolici (2)
  { id: 44, name: 'Sciroppo Fiori di Sambuco', category: 'Sciroppi, Puree & Analcolici', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 45, name: 'Purea Frutti della Passione', category: 'Sciroppi, Puree & Analcolici', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },

  // 10. Gin Premium (15)
  ...Array.from({ length: 15 }, (_, idx) => ({
    id: 46 + idx,
    name: `Gin Premium ${idx + 1}`,
    category: 'Gin Premium',
    minStock: 1,
    stock: 2,
    unitCost: 0,
    supplier: 'Fornitore Premium & Vini'
  })),

  // 11. Altri Distillati Premium (9)
  ...['Vodka Premium 1', 'Vodka Premium 2', 'Vodka Premium 3', 'Rum Premium 1', 'Rum Premium 2', 'Tequila Premium 1', 'Tequila Premium 2', 'Whiskey / Bourbon Premium 1', 'Whiskey / Bourbon Premium 2'].map(
    (name, idx) => ({
      id: 61 + idx,
      name,
      category: 'Altri Distillati Premium',
      minStock: 1,
      stock: 2,
      unitCost: 0,
      supplier: 'Fornitore Premium & Vini'
    })
  ),

  // 12. Liquori & Amari Premium (2)
  { id: 70, name: 'Liquori & Amari Premium 1', category: 'Liquori & Amari Premium', minStock: 1, stock: 2, unitCost: 0, supplier: 'Fornitore Premium & Vini' },
  { id: 71, name: 'Liquori & Amari Premium 2', category: 'Liquori & Amari Premium', minStock: 1, stock: 2, unitCost: 0, supplier: 'Fornitore Premium & Vini' },

  // 13. Vini (7)
  { id: 72, name: 'Vino Bianco 1', category: 'Vini', minStock: 6, stock: 8, unitCost: 0, supplier: 'Fornitore Premium & Vini' },
  { id: 73, name: 'Vino Bianco 2', category: 'Vini', minStock: 6, stock: 8, unitCost: 0, supplier: 'Fornitore Premium & Vini' },
  { id: 74, name: 'Vino Rosso 1', category: 'Vini', minStock: 6, stock: 8, unitCost: 0, supplier: 'Fornitore Premium & Vini' },
  { id: 75, name: 'Vino Rosso 2', category: 'Vini', minStock: 6, stock: 8, unitCost: 0, supplier: 'Fornitore Premium & Vini' },
  { id: 76, name: 'Prosecco', category: 'Vini', minStock: 6, stock: 8, unitCost: 0, supplier: 'Fornitore Premium & Vini' },
  { id: 77, name: 'Prosecco Mescita', category: 'Vini', minStock: 10, stock: 12, unitCost: 0, supplier: 'Fornitore Premium & Vini' },
  { id: 78, name: 'Rosé', category: 'Vini', minStock: 6, stock: 7, unitCost: 0, supplier: 'Fornitore Premium & Vini' },

  // 14. Birra alla Spina (2)
  { id: 79, name: 'Birra Spina 1', category: 'Birra alla Spina', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' },
  { id: 80, name: 'Birra Spina 2', category: 'Birra alla Spina', minStock: 3, stock: 4, unitCost: 0, supplier: 'Fornitore Beverage Principale' }
];

const INITIAL_SUPPLIERS = {
  'Fornitore Beverage Principale': { phone: '', notes: 'Consegna preferibilmente martedì/venerdì mattina', autoSend: false },
  'Fornitore Soft & Acque': { phone: '', notes: 'Soft drink, toniche, acque e succhi', autoSend: false },
  'Fornitore Premium & Vini': { phone: '', notes: 'Referenze premium e vini/prosecco', autoSend: false }
};

const STORAGE_KEY = 'bar_scorte_2027_v1';

function buildOrderMessage(supplierName, lowItems, barName) {
  const today = new Date().toLocaleDateString('it-IT');
  const lines = lowItems.map((item) => {
    const targetOrder = Math.max(1, Math.ceil((item.minStock * 1.5) - item.stock));
    return `• ${item.name} [${item.category}] — Giacenza: ${item.stock} | Min: ${item.minStock} → Ordinare: ${targetOrder}`;
  });
  return [
    `Buongiorno, ordine rifornimento per ${barName || 'Cocktail Bar'} (${today}):`,
    '',
    ...lines,
    '',
    'Grazie, fatemi sapere conferma e tempi di consegna.'
  ].join('
');
}

export default function App() {
  const [barName, setBarName] = useState('Cocktail Bar 2027');
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.items) && parsed.items.length === 80) return parsed.items;
      }
    } catch {}
    return INITIAL_ITEMS;
  });

  const [suppliers, setSuppliers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.suppliers) return { ...INITIAL_SUPPLIERS, ...parsed.suppliers };
      }
    } catch {}
    return INITIAL_SUPPLIERS;
  });

  const [activeTab, setActiveTab] = useState('alerts');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('TUTTE');
  const [onlyAlerts, setOnlyAlerts] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [sentLog, setSentLog] = useState([]);
  const [webhookUrl, setWebhookUrl] = useState('');
  const [autoAlertBanner, setAutoAlertBanner] = useState(true);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const installedHandler = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', installedHandler);
    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };


  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, suppliers, barName, webhookUrl }));
    } catch {}
  }, [items, suppliers, barName, webhookUrl]);

  const categories = useMemo(() => {
    const order = [];
    items.forEach((it) => {
      if (!order.includes(it.category)) order.push(it.category);
    });
    return ['TUTTE', ...order];
  }, [items]);

  const lowStockItems = useMemo(
    () => items.filter((it) => Number(it.stock) <= Number(it.minStock)),
    [items]
  );

  const criticalItems = useMemo(
    () => items.filter((it) => Number(it.stock) < Number(it.minStock)),
    [items]
  );

  const groupedOrders = useMemo(() => {
    const map = {};
    lowStockItems.forEach((item) => {
      const sup = item.supplier || 'Fornitore Non Assegnato';
      if (!map[sup]) map[sup] = [];
      map[sup].push(item);
    });
    return map;
  }, [lowStockItems]);

  const filteredItems = useMemo(() => {
    return items.filter((it) => {
      const matchesCat = selectedCategory === 'TUTTE' || it.category === selectedCategory;
      const matchesSearch =
        it.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        it.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (it.supplier || '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchesAlert = !onlyAlerts || Number(it.stock) <= Number(it.minStock);
      return matchesCat && matchesSearch && matchesAlert;
    });
  }, [items, selectedCategory, searchQuery, onlyAlerts]);

  const updateStock = (id, delta) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, stock: Math.max(0, Number((Number(it.stock) + delta).toFixed(1))) } : it
      )
    );
  };

  const setExactStock = (id, val) => {
    const num = Math.max(0, Number(val) || 0);
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, stock: num } : it)));
  };

  const setExactMinStock = (id, val) => {
    const num = Math.max(0, Number(val) || 0);
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, minStock: num } : it)));
  };

  const setItemSupplier = (id, supName) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, supplier: supName } : it)));
  };

  const simulateLowStock = () => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.name === 'Gin Base') return { ...it, stock: 4 };
        if (it.name === 'Prosecco Mescita') return { ...it, stock: 5 };
        if (it.name === 'Prosecco') return { ...it, stock: 3 };
        if (it.name === 'Tonica Pistola') return { ...it, stock: 1 };
        if (it.name === 'Succo Ananas') return { ...it, stock: 2 };
        if (it.name === 'Gin Premium 1') return { ...it, stock: 0 };
        return it;
      })
    );
    setActiveTab('alerts');
  };

  const resetDemoData = () => {
    setItems(INITIAL_ITEMS);
    setSuppliers(INITIAL_SUPPLIERS);
    setSentLog([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleCopyMessage = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {}
  };

  const handleSendWhatsApp = async (supplierName, listItems) => {
    const message = buildOrderMessage(supplierName, listItems, barName);
    const phoneClean = (suppliers[supplierName]?.phone || '').replace(/[^0-9]/g, '');

    if (webhookUrl.trim()) {
      try {
        await fetch(webhookUrl.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bar: barName,
            supplier: supplierName,
            phone: phoneClean,
            message,
            items: listItems,
            timestamp: new Date().toISOString()
          })
        });
      } catch {}
    }

    const url = phoneClean
      ? `https://wa.me/${phoneClean}?text=${encodeURIComponent(message)}`
      : `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');

    setSentLog((prev) => [
      {
        id: Date.now() + Math.random(),
        supplier: supplierName,
        count: listItems.length,
        time: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
        channel: webhookUrl.trim() ? 'Webhook + WhatsApp' : 'WhatsApp'
      },
      ...prev
    ]);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ barName, items, suppliers, exportedAt: new Date().toISOString() }, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scorte_bar_2027.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(String(ev.target?.result || ''));
        if (Array.isArray(data.items) && data.items.length > 0) setItems(data.items);
        if (data.suppliers) setSuppliers((prev) => ({ ...prev, ...data.suppliers }));
        if (data.barName) setBarName(data.barName);
      } catch {}
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-900/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400 ring-1 ring-rose-500/30">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white">
                  Avvisi Scorte & Ordini Fornitori
                </h1>
                <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-300 ring-1 ring-slate-700">
                  80 Referenze · 14 Sezioni
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Monitoraggio soglie minime e preparazione automatica messaggi d&apos;ordine per fornitore
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isInstalled && (
              <button
                onClick={handleInstallClick}
                disabled={!deferredPrompt}
                title={
                  deferredPrompt
                    ? 'Installa l\'app sul dispositivo'
                    : 'Su iPhone/Safari usa Condividi → Aggiungi a Home; su Chrome/Edge usa il menu Installa app'
                }
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  deferredPrompt
                    ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                    : 'bg-slate-800/80 text-slate-300 ring-1 ring-slate-700 hover:bg-slate-700'
                }`}
              >
                <Download className="h-3.5 w-3.5" />
                {deferredPrompt ? 'Installa App' : 'Info Installa'}
              </button>
            )}
            <button
              onClick={simulateLowStock}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/30 hover:bg-amber-500/25 transition"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Simula Sotto Scorta
            </button>
            <button
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-700 transition"
            >
              <Download className="h-3.5 w-3.5" />
              Esporta
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-700 transition">
              <Upload className="h-3.5 w-3.5" />
              Importa
              <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
            </label>
            <button
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 ring-1 ring-slate-700 hover:bg-slate-700 transition"
              title="Ripristina valori iniziali"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 space-y-6">
        {/* Alert Banner */}
        {autoAlertBanner && lowStockItems.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-rose-500/30 bg-rose-950/40 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
              <div>
                <p className="text-sm font-semibold text-rose-200">
                  Attenzione: {lowStockItems.length} referenze sono a scorta minima o sotto soglia ({criticalItems.length} sotto scorta minima)
                </p>
                <p className="text-xs text-rose-300/80 mt-0.5">
                  Vai nella scheda <span className="font-semibold">Messaggi Fornitori</span> per inviare subito il riepilogo raggruppato per fornitore.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('orders')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-500 transition"
              >
                <MessageSquare className="h-4 w-4" />
                Prepara Ordini ({Object.keys(groupedOrders).length})
              </button>
              <button
                onClick={() => setAutoAlertBanner(false)}
                className="rounded-lg px-2.5 py-1.5 text-xs text-rose-300/70 hover:bg-rose-900/40"
              >
                Chiudi
              </button>
            </div>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>REFERENZE MONITORATE</span>
              <Package className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-white">{items.length}</p>
            <p className="mt-1 text-xs text-slate-400">14 macro-sezioni attive</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>DA RIORDINARE (≤ SOGLIA)</span>
              <AlertTriangle className="h-4 w-4 text-rose-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-rose-400">{lowStockItems.length}</p>
            <p className="mt-1 text-xs text-slate-400">{criticalItems.length} sotto scorta minima</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>FORNITORI COINVOLTI</span>
              <Building2 className="h-4 w-4 text-amber-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-amber-300">{Object.keys(groupedOrders).length}</p>
            <p className="mt-1 text-xs text-slate-400">Messaggi pronti all&apos;invio</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
              <span>SCORTE REGOLARI</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 text-2xl font-bold text-emerald-400">
              {items.length - lowStockItems.length}
            </p>
            <p className="mt-1 text-xs text-slate-400">Sopra soglia minima</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('alerts')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === 'alerts'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 ring-1 ring-slate-800'
            }`}
          >
            <Bell className="h-4 w-4" />
            Avvisi & Giacenze ({lowStockItems.length})
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === 'orders'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 ring-1 ring-slate-800'
            }`}
          >
            <Send className="h-4 w-4" />
            Messaggi Fornitori ({Object.keys(groupedOrders).length})
          </button>

          <button
            onClick={() => setActiveTab('suppliers')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === 'suppliers'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 ring-1 ring-slate-800'
            }`}
          >
            <Users className="h-4 w-4" />
            Rubrica & Automazione
          </button>
        </div>

        {/* TAB 1: ALERTS & STOCK */}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="relative min-w-[220px] flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cerca referenza, sezione o fornitore..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:border-rose-500 focus:outline-none"
                  />
                </div>

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-rose-500 focus:outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'TUTTE' ? 'Tutte le macro-sezioni (14)' : cat}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => setOnlyAlerts((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    onlyAlerts
                      ? 'bg-rose-600/20 text-rose-300 ring-1 ring-rose-500/40'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Solo in avviso ({lowStockItems.length})
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase tracking-wider text-slate-400">
                    <th className="py-3 px-4">Referenza</th>
                    <th className="py-3 px-4">Macro-Sezione</th>
                    <th className="py-3 px-4">Fornitore</th>
                    <th className="py-3 px-4 text-center">Giacenza</th>
                    <th className="py-3 px-4 text-center">Scorta Min.</th>
                    <th className="py-3 px-4 text-center">Stato</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-sm">
                  {filteredItems.map((item) => {
                    const isCritical = Number(item.stock) < Number(item.minStock);
                    const isLimit = Number(item.stock) === Number(item.minStock);
                    const isAlert = isCritical || isLimit;

                    return (
                      <tr
                        key={item.id}
                        className={isAlert ? 'bg-rose-950/15 hover:bg-rose-950/25' : 'hover:bg-slate-800/40'}
                      >
                        <td className="py-3 px-4 font-semibold text-white">{item.name}</td>
                        <td className="py-3 px-4 text-slate-300 text-xs">{item.category}</td>
                        <td className="py-3 px-4">
                          <select
                            value={item.supplier}
                            onChange={(e) => setItemSupplier(item.id, e.target.value)}
                            className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
                          >
                            {Object.keys(suppliers).map((supName) => (
                              <option key={supName} value={supName}>
                                {supName}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => updateStock(item.id, -1)}
                              className="rounded-lg bg-slate-800 p-1.5 text-slate-300 hover:bg-slate-700"
                              aria-label="Riduci giacenza"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <input
                              type="number"
                              step="0.5"
                              min="0"
                              value={item.stock}
                              onChange={(e) => setExactStock(item.id, e.target.value)}
                              className="w-16 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-center font-bold text-white focus:border-rose-500 focus:outline-none"
                            />
                            <button
                              onClick={() => updateStock(item.id, 1)}
                              className="rounded-lg bg-slate-800 p-1.5 text-slate-300 hover:bg-slate-700"
                              aria-label="Aumenta giacenza"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <input
                            type="number"
                            step="1"
                            min="0"
                            value={item.minStock}
                            onChange={(e) => setExactMinStock(item.id, e.target.value)}
                            className="w-16 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-center text-xs font-semibold text-amber-300 focus:border-amber-500 focus:outline-none"
                          />
                        </td>
                        <td className="py-3 px-4 text-center">
                          {isCritical ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-1 text-xs font-semibold text-rose-300 ring-1 ring-rose-500/40">
                              <AlertTriangle className="h-3 w-3" />
                              Riordino urgente
                            </span>
                          ) : isLimit ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/40">
                              <AlertTriangle className="h-3 w-3" />
                              Al limite
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
                              <CheckCircle2 className="h-3 w-3" />
                              OK
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: SUPPLIER ORDER MESSAGES */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {Object.keys(groupedOrders).length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                <h2 className="mt-3 text-lg font-semibold text-white">Nessun riordino necessario al momento</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Tutte le 80 referenze risultano sopra la rispettiva soglia minima. Puoi cliccare su &ldquo;Simula Sotto Scorta&rdquo; in alto per testare subito l&apos;invio.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {Object.entries(groupedOrders).map(([supplierName, listItems]) => {
                  const messageText = buildOrderMessage(supplierName, listItems, barName);
                  const supPhone = suppliers[supplierName]?.phone || '';

                  return (
                    <div
                      key={supplierName}
                      className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-base font-bold text-white">{supplierName}</h3>
                            <p className="text-xs text-slate-400">
                              {listItems.length} referenze da riordinare · {supPhone ? `Tel: ${supPhone}` : 'Numero WhatsApp non impostato'}
                            </p>
                          </div>
                          <span className="rounded-full bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-300 ring-1 ring-rose-500/30">
                            {listItems.length} voci
                          </span>
                        </div>

                        <textarea
                          readOnly
                          rows={Math.min(12, Math.max(6, listItems.length + 5))}
                          value={messageText}
                          className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs leading-relaxed text-slate-200 focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          onClick={() => handleSendWhatsApp(supplierName, listItems)}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 transition"
                        >
                          <Send className="h-4 w-4" />
                          Invia su WhatsApp
                        </button>
                        <button
                          onClick={() => handleCopyMessage(supplierName, messageText)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2.5 text-sm font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-700 transition"
                        >
                          {copiedId === supplierName ? (
                            <>
                              <Check className="h-4 w-4 text-emerald-400" />
                              Copiato
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              Copia testo
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {sentLog.length > 0 && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
                <h4 className="text-sm font-semibold text-white mb-2">Registro invii sessione</h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {sentLog.map((entry) => (
                    <li key={entry.id} className="flex items-center justify-between rounded-lg bg-slate-950 px-3 py-2">
                      <span>
                        <strong className="text-white">{entry.supplier}</strong> — {entry.count} referenze ({entry.channel})
                      </span>
                      <span className="text-slate-400">{entry.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SUPPLIERS & AUTOMATION */}
        {activeTab === 'suppliers' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-sky-400" />
                <h3 className="text-base font-bold text-white">Contatti WhatsApp Fornitori</h3>
              </div>

              {Object.entries(suppliers).map(([supName, info]) => (
                <div key={supName} className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 space-y-2">
                  <p className="text-sm font-semibold text-white">{supName}</p>
                  <input
                    type="text"
                    value={info.phone}
                    onChange={(e) =>
                      setSuppliers((prev) => ({
                        ...prev,
                        [supName]: { ...prev[supName], phone: e.target.value }
                      }))
                    }
                    placeholder="Numero WhatsApp con prefisso (es. 393331234567)"
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={info.notes}
                    onChange={(e) =>
                      setSuppliers((prev) => ({
                        ...prev,
                        [supName]: { ...prev[supName], notes: e.target.value }
                      }))
                    }
                    placeholder="Note consegna o ordine"
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <h3 className="text-base font-bold text-white">Impostazioni Locale & Webhook</h3>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Nome Locale / Bar</label>
                <input
                  type="text"
                  value={barName}
                  onChange={(e) => setBarName(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">
                  Webhook opzionale (es. Make / Zapier / n8n per invio automatico)
                </label>
                <input
                  type="url"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  placeholder="https://hook.eu1.make.com/..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <p className="text-xs leading-relaxed text-slate-400">
                I dati modificati (giacenze, soglie minime, fornitori e numeri di telefono) vengono salvati automaticamente nel browser e possono essere esportati o importati in formato JSON.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
