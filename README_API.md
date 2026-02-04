# 실제 데이터 API 연동 가이드

이 Admin 페이지는 실제 금융 데이터를 사용하도록 설정되었습니다.

## 🎯 현재 적용된 실제 데이터

### ✅ 완전 무료 (API 키 불필요)

1. **암호화폐 가격 - CoinGecko API**
   - Bitcoin, Ethereum, Ripple, Dogecoin
   - 실시간 가격 및 24시간 변동률
   - 제한: 분당 10-50 요청
   - 문서: https://www.coingecko.com/en/api

2. **환율 정보 - Frankfurter API**
   - USD, EUR, JPY, CNY 대 KRW 환율
   - 유럽중앙은행(ECB) 공식 데이터
   - 제한: 없음
   - 문서: https://www.frankfurter.app/docs/

### 🔑 무료 API 키 필요

3. **미국 주식 데이터 - Finnhub API**
   - Tesla, NVIDIA, Apple, Microsoft, Alibaba
   - 실시간 주가 및 변동률
   - 무료 티어: 분당 60 요청
   - 가입: https://finnhub.io/register

## 📝 API 키 설정 방법

### 1단계: API 키 발급

**Finnhub (주식 데이터)**
1. https://finnhub.io/register 접속
2. 이메일로 무료 가입
3. 대시보드에서 API 키 복사

### 2단계: API 키 적용

`api-config.js` 파일을 열고 다음과 같이 수정:

```javascript
const API_CONFIG = {
    // 여기에 발급받은 API 키 입력
    FINNHUB_KEY: '여기에_발급받은_키_입력',
};
```

## 🚀 사용 방법

1. **API 키 없이 테스트**
   ```javascript
   FINNHUB_KEY: 'demo'  // demo 키 사용 (제한적)
   ```

2. **실제 API 키 사용**
   - Finnhub에서 발급받은 키를 `api-config.js`에 입력
   - 페이지를 새로고침하면 실제 데이터가 표시됩니다

3. **데이터 업데이트 주기**
   - 암호화폐: 30초마다 업데이트
   - 환율: 1분마다 업데이트
   - 주식: 1분마다 업데이트

## 📊 지원되는 데이터

### 완전히 실제 데이터로 작동
- ✅ 암호화폐 가격 (Bitcoin, Ethereum, Ripple, Dogecoin)
- ✅ 환율 (USD, EUR, JPY, CNY)
- ✅ 미국 주식 (TSLA, NVDA, AAPL, MSFT, BABA) - API 키 필요

### 더미 데이터 (API 연동 필요)
- ⚠️ 한국 주식 (KOSPI, KOSDAQ 종목)
- ⚠️ 일본 주식 (Toyota 등)
- ⚠️ 원자재 가격 (금, 은, 원유)
- ⚠️ 뉴스 및 토론 내용
- ⚠️ 언급량 및 감성 분석

## 🔧 추가 API 연동 (선택사항)

### 한국 주식 데이터
- **KIS Developers**: https://apiportal.koreainvestment.com/
- 한국투자증권 API (무료 티어 제공)

### 뉴스 데이터
- **News API**: https://newsapi.org/ (무료 티어: 100 requests/day)

### 원자재 가격
- **Metals API**: https://metals-api.com/ (무료 티어 제공)

## ⚠️ 주의사항

1. **API 제한**
   - 무료 티어는 요청 횟수 제한이 있습니다
   - 제한 초과 시 일시적으로 데이터가 업데이트되지 않을 수 있습니다

2. **CORS 이슈**
   - 일부 API는 브라우저에서 직접 호출 시 CORS 에러가 발생할 수 있습니다
   - 필요시 백엔드 프록시 서버 구축을 권장합니다

3. **API 키 보안**
   - 프로덕션 환경에서는 API 키를 환경 변수로 관리하세요
   - GitHub 등에 코드 업로드 시 API 키가 노출되지 않도록 주의하세요

## 🎓 학습 자료

- CoinGecko API: https://www.coingecko.com/en/api/documentation
- Finnhub API: https://finnhub.io/docs/api
- Frankfurter API: https://www.frankfurter.app/docs/

## 🆕 새로운 기능: 회사 상세 정보 모달

### 주식 이름 클릭 시 실제 데이터 표시

모든 페이지의 주식 이름을 클릭하면 다음 **실제 데이터**가 팝업으로 표시됩니다:

#### ✅ 실시간 데이터 (Finnhub API)

1. **회사 프로필**
   - 회사 로고
   - 회사명 및 티커
   - 산업 분류
   - 웹사이트

2. **주가 정보**
   - 현재가
   - 변동가 및 변동률
   - 시가, 고가, 저가
   - 전일 종가
   - 시가총액

3. **최근 뉴스** (실제 뉴스 API)
   - 최근 5개 뉴스 기사
   - 제목, 요약, 출처
   - 발행 시간
   - 원문 링크

### 사용 방법

1. 국내 시장 또는 해외 시장 페이지 방문
2. 트렌딩 종목의 **회사명 클릭**
3. 팝업에서 실시간 회사 정보 확인

### 지원 종목

**해외 주식** (완전 지원)
- ✅ Tesla, NVIDIA, Apple, Microsoft, Alibaba
- 실시간 주가, 회사 프로필, 뉴스

**한국 주식** (부분 지원)
- ⚠️ 삼성전자, 카카오, 네이버 등
- Finnhub API가 한국 주식을 제한적으로 지원

## 💡 팁

1. **개발 중에는 demo 키 사용**
   - API 제한을 피하기 위해 개발 중에는 demo 키 사용

2. **캐싱 활용**
   - 코드에 이미 캐싱 로직이 구현되어 있어 불필요한 API 호출을 줄입니다

3. **에러 처리**
   - API 오류 발생 시 콘솔에 에러 메시지가 표시됩니다
   - 브라우저 개발자 도구(F12)에서 확인 가능합니다

4. **회사 정보 모달**
   - 주식 이름을 클릭하면 실시간 데이터 팝업
   - Finnhub API 키가 필요합니다
   - 최근 뉴스는 실제 뉴스 API에서 가져옵니다
