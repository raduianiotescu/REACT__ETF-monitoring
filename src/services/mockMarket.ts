export type ETF = {
  symbol: string;
  name: string;
  price: number;
  prevPrice?: number;
  history: number[]; 
};

type Subscriber = (update: ETF) => void;

function clamp(num: number, min = 0.01) {
  return Math.max(min, Math.round(num * 100) / 100);
}

const initialETFs: ETF[] = [
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF', price: 450.12, history: [450.12] },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust', price: 375.5, history: [375.5] },
  { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', price: 230.2, history: [230.2] },
  { symbol: 'IWM', name: 'iShares Russell 2000 ETF', price: 185.45, history: [185.45] },
  { symbol: 'DIA', name: 'SPDR Dow Jones Industrial Average ETF', price: 350.8, history: [350.8] },
];

class MockMarket {
  private etfs = new Map<string, ETF>();
  private subs = new Set<Subscriber>();
  private running = false;

  constructor(init: ETF[]) {
    init.forEach(e => this.etfs.set(e.symbol, { ...e }));
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.scheduleNext();
  }

  stop() {
    this.running = false;
  }

  getSnapshot(): ETF[] {
    return Array.from(this.etfs.values()).map(e => ({ ...e }));
  }

  subscribe(cb: Subscriber): () => void {
    this.subs.add(cb);

    this.getSnapshot().forEach(cb);
    return () => this.subs.delete(cb);
  }

  private notify(updated: ETF) {
    this.subs.forEach(cb => cb({ ...updated }));
  }

  private scheduleNext() {
    if (!this.running) return;
    const delay = 300 + Math.random() * 1200; 
    setTimeout(() => {
      this.mutateRandom();
      this.scheduleNext();
    }, delay);
  }

  private mutateRandom() {
    const keys = Array.from(this.etfs.keys());
    const symbol = keys[Math.floor(Math.random() * keys.length)];
    const e = this.etfs.get(symbol);
    if (!e) return;

    const pct = (Math.random() - 0.5) * 0.01; 
    const newPrice = clamp(e.price * (1 + pct));
    e.prevPrice = e.price;
    e.price = Math.round(newPrice * 100) / 100;
    e.history = [...e.history.slice(-100), e.price]; 
    this.etfs.set(symbol, e);
    this.notify(e);
  }
}

export const mockMarket = new MockMarket(initialETFs);
