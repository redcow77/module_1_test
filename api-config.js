// API Configuration
// 무료 API 키 발급 방법:
// 1. Alpha Vantage: https://www.alphavantage.co/support/#api-key (무료)
// 2. Finnhub: https://finnhub.io/register (무료)

const API_CONFIG = {
    // Alpha Vantage API (주식 데이터) - 무료 티어: 25 requests/day
    ALPHA_VANTAGE_KEY: 'demo', // 'demo' 또는 https://www.alphavantage.co/support/#api-key 에서 발급받은 키

    // Finnhub API (주식 데이터) - 무료 티어: 60 calls/minute
    FINNHUB_KEY: 'demo', // https://finnhub.io/register 에서 무료 키 발급

    // CoinGecko API (암호화폐) - API 키 불필요, 완전 무료
    COINGECKO_BASE: 'https://api.coingecko.com/api/v3',

    // Frankfurter API (환율) - API 키 불필요, 완전 무료
    FRANKFURTER_BASE: 'https://api.frankfurter.app',

    // ExchangeRate-API (환율 백업) - API 키 불필요, 무료
    EXCHANGERATE_BASE: 'https://open.er-api.com/v6'
};

// CORS 프록시 (필요시 사용)
const CORS_PROXY = 'https://corsproxy.io/?';

// API 호출 헬퍼 함수
async function fetchWithTimeout(url, timeout = 5000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        return response;
    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    }
}

// 에러 핸들링 헬퍼
function handleAPIError(error, apiName) {
    console.error(`${apiName} API Error:`, error);
    return null;
}
