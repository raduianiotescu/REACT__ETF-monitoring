import { useEffect, useState } from "react";
import { mockMarket, type ETF } from "../services/mockMarket";

export function useMarket() {
  const [etfs, setEtfs] = useState<ETF[]>(() => mockMarket.getSnapshot());

  useEffect(() => {
    mockMarket.start();
    const unsub = mockMarket.subscribe((update) => {
      setEtfs((prev) =>
        prev.map((e) => (e.symbol === update.symbol ? update : e))
      );
    });
    return () => unsub();
  }, []);

  return etfs;
}
