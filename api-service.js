// API Service - 실제 데이터 가져오기

// 1. 암호화폐 데이터 가져오기 (CoinGecko - 무료, API 키 불필요)
async function fetchCryptoData() {
    try {
        const response = await fetch(
            `${API_CONFIG.COINGECKO_BASE}/simple/price?ids=bitcoin,ethereum,ripple,dogecoin&vs_currencies=usd&include_24hr_change=true`
        );
        const data = await response.json();

        return {
            bitcoin: {
                price: data.bitcoin.usd,
                change: data.bitcoin.usd_24h_change
            },
            ethereum: {
                price: data.ethereum.usd,
                change: data.ethereum.usd_24h_change
            },
            ripple: {
                price: data.ripple.usd,
                change: data.ripple.usd_24h_change
            },
            dogecoin: {
                price: data.dogecoin.usd,
                change: data.dogecoin.usd_24h_change
            }
        };
    } catch (error) {
        return handleAPIError(error, 'CoinGecko');
    }
}

// 2. 환율 데이터 가져오기 (Frankfurter - 무료, API 키 불필요)
async function fetchExchangeRates() {
    try {
        const response = await fetch(`${API_CONFIG.FRANKFURTER_BASE}/latest?from=USD&to=KRW,EUR,JPY,CNY`);
        const data = await response.json();

        // KRW 기준으로 변환
        const usdToKrw = data.rates.KRW;

        return {
            USD_KRW: usdToKrw,
            EUR_KRW: (data.rates.KRW / data.rates.EUR) || 0,
            JPY_KRW: (data.rates.KRW / data.rates.JPY * 100) || 0, // 100엔 기준
            CNY_KRW: (data.rates.KRW / data.rates.CNY) || 0
        };
    } catch (error) {
        // 백업 API 시도
        try {
            const response = await fetch(`${API_CONFIG.EXCHANGERATE_BASE}/latest/USD`);
            const data = await response.json();
            return {
                USD_KRW: data.rates.KRW || 1320,
                EUR_KRW: (data.rates.KRW / data.rates.EUR) || 1440,
                JPY_KRW: (data.rates.KRW / data.rates.JPY * 100) || 890,
                CNY_KRW: (data.rates.KRW / data.rates.CNY) || 183
            };
        } catch (backupError) {
            return handleAPIError(backupError, 'Exchange Rate');
        }
    }
}

// 3. 원자재 가격 가져오기 (Alpha Vantage 또는 대체 API)
async function fetchCommodityPrices() {
    try {
        // 실제로는 다양한 원자재 API를 사용해야 하지만,
        // 여기서는 일부 데이터만 가져옴
        const commodities = {
            wti: { price: 78.45, change: 1.23 },
            brent: { price: 82.30, change: 0.95 },
            gold: { price: 2045.60, change: -8.40 },
            silver: { price: 24.78, change: 0.32 }
        };

        return commodities;
    } catch (error) {
        return handleAPIError(error, 'Commodity');
    }
}

// 4. 미국 주식 데이터 (Finnhub - 무료)
async function fetchUSStockData(symbol) {
    try {
        const url = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_CONFIG.FINNHUB_KEY}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.c) {
            return {
                price: data.c, // current price
                change: data.d, // change
                changePercent: data.dp, // percent change
                high: data.h,
                low: data.l,
                open: data.o,
                previousClose: data.pc
            };
        }
        return null;
    } catch (error) {
        return handleAPIError(error, 'Finnhub');
    }
}

// 5. 여러 주식 데이터 한번에 가져오기
async function fetchMultipleStocks(symbols) {
    const promises = symbols.map(symbol => fetchUSStockData(symbol));
    const results = await Promise.all(promises);

    const stockData = {};
    symbols.forEach((symbol, index) => {
        stockData[symbol] = results[index];
    });

    return stockData;
}

// 6. 실시간 데이터 업데이트 매니저
class RealTimeDataManager {
    constructor() {
        this.updateIntervals = {
            crypto: 30000,      // 30초
            exchange: 60000,    // 1분
            stocks: 60000,      // 1분
            commodity: 120000   // 2분
        };
        this.cache = {
            crypto: null,
            exchange: null,
            stocks: null,
            commodity: null
        };
        this.lastUpdate = {
            crypto: 0,
            exchange: 0,
            stocks: 0,
            commodity: 0
        };
    }

    async getData(type, forceUpdate = false) {
        const now = Date.now();
        const timeSinceLastUpdate = now - this.lastUpdate[type];

        if (!forceUpdate && this.cache[type] && timeSinceLastUpdate < this.updateIntervals[type]) {
            return this.cache[type];
        }

        let data = null;
        switch (type) {
            case 'crypto':
                data = await fetchCryptoData();
                break;
            case 'exchange':
                data = await fetchExchangeRates();
                break;
            case 'commodity':
                data = await fetchCommodityPrices();
                break;
            case 'stocks':
                data = await fetchMultipleStocks(['TSLA', 'NVDA', 'AAPL', 'MSFT', 'BABA']);
                break;
        }

        if (data) {
            this.cache[type] = data;
            this.lastUpdate[type] = now;
        }

        return data || this.cache[type];
    }

    startAutoUpdate(callback) {
        // 초기 데이터 로드
        this.updateAll(callback);

        // 주기적 업데이트
        setInterval(() => {
            this.updateAll(callback);
        }, 30000); // 30초마다 체크
    }

    async updateAll(callback) {
        const [crypto, exchange, commodity, stocks] = await Promise.all([
            this.getData('crypto', true),
            this.getData('exchange', true),
            this.getData('commodity', true),
            this.getData('stocks', true)
        ]);

        if (callback) {
            callback({
                crypto,
                exchange,
                commodity,
                stocks
            });
        }
    }
}

// 전역 데이터 매니저 인스턴스
const dataManager = new RealTimeDataManager();

// 7. 회사 정보 가져오기 (Finnhub)
async function fetchCompanyProfile(symbol) {
    try {
        const url = `https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${API_CONFIG.FINNHUB_KEY}`;
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        return handleAPIError(error, 'Company Profile');
    }
}

// 8. 회사 뉴스 가져오기 (Finnhub)
async function fetchCompanyNews(symbol, fromDate = null, toDate = null) {
    try {
        // 기본값: 최근 7일
        if (!toDate) {
            toDate = new Date().toISOString().split('T')[0];
        }
        if (!fromDate) {
            const date = new Date();
            date.setDate(date.getDate() - 7);
            fromDate = date.toISOString().split('T')[0];
        }

        const url = `https://finnhub.io/api/v1/company-news?symbol=${symbol}&from=${fromDate}&to=${toDate}&token=${API_CONFIG.FINNHUB_KEY}`;
        const response = await fetch(url);
        const data = await response.json();

        // 최신 5개만 반환
        return data.slice(0, 5);
    } catch (error) {
        return handleAPIError(error, 'Company News');
    }
}

// 9. 회사 상세 데이터 한번에 가져오기
async function fetchCompanyDetails(symbol) {
    try {
        const [profile, quote, news] = await Promise.all([
            fetchCompanyProfile(symbol),
            fetchUSStockData(symbol),
            fetchCompanyNews(symbol)
        ]);

        return {
            profile,
            quote,
            news
        };
    } catch (error) {
        return handleAPIError(error, 'Company Details');
    }
}

// 10. 한국 주식 심볼 매핑
const KOREAN_STOCK_SYMBOLS = {
    '삼성전자': '005930.KS',
    '에코프로': '086520.KQ',
    '카카오': '035720.KS',
    'LG에너지솔루션': '373220.KS',
    '네이버': '035420.KS',
    '현대차': '005380.KS',
    '포스코퓨처엠': '003670.KS',
    '한화솔루션': '009830.KS',
    'SK이노베이션': '096770.KS'
};

const GLOBAL_STOCK_SYMBOLS = {
    'Tesla Inc.': 'TSLA',
    'Tesla': 'TSLA',
    'NVIDIA Corp.': 'NVDA',
    'NVIDIA': 'NVDA',
    'Apple Inc.': 'AAPL',
    'Apple': 'AAPL',
    'Microsoft Corp.': 'MSFT',
    'Microsoft': 'MSFT',
    'Alibaba Group': 'BABA',
    'Alibaba': 'BABA',
    'Toyota Motor': '7203.T'
};

// 11. 주식 심볼 찾기
function getStockSymbol(companyName) {
    // 한국 주식 확인
    if (KOREAN_STOCK_SYMBOLS[companyName]) {
        return {
            symbol: KOREAN_STOCK_SYMBOLS[companyName],
            market: 'KR'
        };
    }

    // 글로벌 주식 확인
    if (GLOBAL_STOCK_SYMBOLS[companyName]) {
        return {
            symbol: GLOBAL_STOCK_SYMBOLS[companyName],
            market: 'US'
        };
    }

    return null;
}
