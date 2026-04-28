// Generates deterministic-looking realistic price history for any stock
export function generatePriceHistory(symbol, currentPrice, beta = 1.0, days = 365) {
    const seed = symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    let rng = seed;

    const nextRand = () => {
        rng = (rng * 1664525 + 1013904223) & 0xffffffff;
        return (rng >>> 0) / 0xffffffff;
    };

    const history = [];
    const today = new Date("2026-04-24");
    let price = currentPrice;

    // Walk back from current price
    const dailyVol = 0.012 * beta;
    const drift = 0.0003;

    for (let i = 0; i < days; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dateStr = date.toISOString().split("T")[0];

        // Skip weekends
        const dow = date.getDay();
        if (dow === 0 || dow === 6) continue;

        const rand1 = nextRand();
        const rand2 = nextRand();
        const z = Math.sqrt(-2 * Math.log(rand1 + 0.0001)) * Math.cos(2 * Math.PI * rand2);
        const pctChange = z * dailyVol - drift;

        const open = price;
        const close = Math.max(0.01, price * (1 + pctChange));
        const high = Math.max(open, close) * (1 + nextRand() * 0.008);
        const low = Math.min(open, close) * (1 - nextRand() * 0.008);
        const volume = Math.floor(50000000 * (0.5 + nextRand() * beta));

        history.unshift({ date: dateStr, open: +open.toFixed(2), high: +high.toFixed(2), low: +low.toFixed(2), close: +close.toFixed(2), volume });
        price = close;
    }

    return history;
}

// Generate 1-min candles for intraday (last 390 minutes = 1 trading day)
export function generateIntradayData(symbol, currentPrice, beta = 1.0) {
    const seed = symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 100);
    let rng = seed;

    const nextRand = () => {
        rng = (rng * 1664525 + 1013904223) & 0xffffffff;
        return (rng >>> 0) / 0xffffffff;
    };

    const candles = [];
    const open = currentPrice * (1 - 0.005 + nextRand() * 0.01);
    let price = open;
    const minuteVol = (0.012 * beta) / Math.sqrt(390);
    const start = new Date("2026-04-24T09:30:00-04:00");

    for (let m = 0; m < 390; m++) {
        const time = new Date(start.getTime() + m * 60000);
        const rand1 = nextRand() + 0.0001;
        const rand2 = nextRand();
        const z = Math.sqrt(-2 * Math.log(rand1)) * Math.cos(2 * Math.PI * rand2);
        const pct = z * minuteVol;
        const close = Math.max(0.01, price * (1 + pct));
        const high = Math.max(price, close) * (1 + nextRand() * 0.001);
        const low = Math.min(price, close) * (1 - nextRand() * 0.001);
        const volume = Math.floor(100000 * (0.5 + nextRand()));

        candles.push({
            time: time.toISOString(),
            open: +price.toFixed(2), high: +high.toFixed(2), low: +low.toFixed(2), close: +close.toFixed(2), volume,
        });
        price = close;
    }
    return candles;
}

// Compute portfolio performance snapshots over N days
export function generatePortfolioHistory(holdings, stocks, days = 365) {
    const today = new Date("2026-04-24");
    const snapshots = [];

    // Pre-generate stock histories
    const stockHistories = {};
    for (const h of holdings) {
        const s = stocks[h.symbol];
        if (!s) continue;
        const hist = generatePriceHistory(h.symbol, s.price, s.beta, days + 10);
        stockHistories[h.symbol] = hist;
    }

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dow = date.getDay();
        if (dow === 0 || dow === 6) continue;
        const dateStr = date.toISOString().split("T")[0];

        let value = 18340.52; // starting with cash
        for (const h of holdings) {
            const hist = stockHistories[h.symbol];
            if (!hist) continue;
            const bar = hist.find(b => b.date === dateStr) || hist[0];
            value += h.shares * (bar?.close || stocks[h.symbol]?.price || 0);
        }

        // invested cost basis
        const costBasis = holdings.reduce((sum, h) => sum + h.shares * h.avgCost, 0) + 18340.52;
        const pnl = value - costBasis;
        const pnlPct = (pnl / costBasis) * 100;
        snapshots.push({ date: dateStr, value: +value.toFixed(2), pnl: +pnl.toFixed(2), pnlPct: +pnlPct.toFixed(3) });
    }

    return snapshots;
}

// Compute risk metrics
export function computeRiskMetrics(returns) {
    if (!returns.length) return {};
    const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
    const variance = returns.reduce((a, b) => a + (b - mean) ** 2, 0) / returns.length;
    const std = Math.sqrt(variance);
    const annualReturn = mean * 252;
    const annualVol = std * Math.sqrt(252);
    const riskFreeRate = 0.0435;
    const sharpe = (annualReturn - riskFreeRate) / annualVol;

    const sorted = [...returns].sort((a, b) => a - b);
    const var95 = sorted[Math.floor(returns.length * 0.05)];
    const cvar95 = sorted.slice(0, Math.floor(returns.length * 0.05)).reduce((a, b) => a + b, 0) / Math.floor(returns.length * 0.05);

    // Max drawdown
    let peak = -Infinity, maxDd = 0, dd = 0;
    for (const r of returns) {
        peak = Math.max(peak, r);
        dd = (peak - r) / Math.abs(peak);
        maxDd = Math.max(maxDd, dd);
    }

    return {
        annualReturn: +(annualReturn * 100).toFixed(2),
        annualVolatility: +(annualVol * 100).toFixed(2),
        sharpeRatio: +sharpe.toFixed(3),
        var95Daily: +(var95 * 100).toFixed(2),
        cvar95Daily: +(cvar95 * 100).toFixed(2),
        maxDrawdown: +(maxDd * 100).toFixed(2),
        skewness: +computeSkewness(returns).toFixed(3),
        kurtosis: +computeKurtosis(returns).toFixed(3),
    };
}

function computeSkewness(arr) {
    const n = arr.length;
    const mean = arr.reduce((a, b) => a + b, 0) / n;
    const std = Math.sqrt(arr.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
    return arr.reduce((a, b) => a + ((b - mean) / std) ** 3, 0) / n;
}

function computeKurtosis(arr) {
    const n = arr.length;
    const mean = arr.reduce((a, b) => a + b, 0) / n;
    const std = Math.sqrt(arr.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
    return arr.reduce((a, b) => a + ((b - mean) / std) ** 4, 0) / n - 3;
}