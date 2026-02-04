document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Display username
    const username = localStorage.getItem('username') || 'Admin User';
    const userInfoSpan = document.querySelector('.user-info span');
    if (userInfoSpan) {
        userInfoSpan.textContent = username;
    }

    // Navigation
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    const pageTitle = document.getElementById('page-title');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));

            // Add active class to clicked item
            this.classList.add('active');

            // Hide all pages
            pages.forEach(page => page.classList.remove('active'));

            // Show selected page
            const pageName = this.getAttribute('data-page');
            const selectedPage = document.getElementById(pageName + '-page');
            if (selectedPage) {
                selectedPage.classList.add('active');
            }

            // Update page title
            const titleText = this.textContent.trim().replace(/^[^\w]+/, '');
            pageTitle.textContent = titleText;
        });
    });

    // Logout button
    const logoutBtn = document.querySelector('.btn-logout');
    logoutBtn.addEventListener('click', function() {
        if (confirm('로그아웃 하시겠습니까?')) {
            // Clear session
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('username');
            localStorage.removeItem('rememberMe');

            // Redirect to login page
            window.location.href = 'login.html';
        }
    });

    // Add User button
    const addUserBtn = document.getElementById('add-user-btn');
    if (addUserBtn) {
        addUserBtn.addEventListener('click', function() {
            const name = prompt('사용자 이름:');
            const email = prompt('이메일:');

            if (name && email) {
                addUserToTable(name, email);
            }
        });
    }

    // Add Product button
    const addProductBtn = document.getElementById('add-product-btn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', function() {
            const name = prompt('제품 이름:');
            const price = prompt('가격:');
            const stock = prompt('재고:');

            if (name && price && stock) {
                addProductToTable(name, price, stock);
            }
        });
    }

    // Edit and Delete buttons for users
    document.getElementById('users-table-body').addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-edit')) {
            const row = e.target.closest('tr');
            const name = row.cells[1].textContent;
            alert('사용자 편집: ' + name);
        }

        if (e.target.classList.contains('btn-delete')) {
            if (confirm('이 사용자를 삭제하시겠습니까?')) {
                e.target.closest('tr').remove();
            }
        }
    });

    // Edit and Delete buttons for products
    document.getElementById('products-table-body').addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-edit')) {
            const row = e.target.closest('tr');
            const name = row.cells[1].textContent;
            alert('제품 편집: ' + name);
        }

        if (e.target.classList.contains('btn-delete')) {
            if (confirm('이 제품을 삭제하시겠습니까?')) {
                e.target.closest('tr').remove();
            }
        }
    });

    // Settings form
    const settingsForm = document.querySelector('.settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('설정이 저장되었습니다!');
        });
    }

    // Helper function to add user to table
    function addUserToTable(name, email) {
        const tbody = document.getElementById('users-table-body');
        const newId = tbody.children.length + 1;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${newId}</td>
            <td>${name}</td>
            <td>${email}</td>
            <td><span class="badge">User</span></td>
            <td>
                <button class="btn-small btn-edit">Edit</button>
                <button class="btn-small btn-delete">Delete</button>
            </td>
        `;

        tbody.appendChild(row);
    }

    // Helper function to add product to table
    function addProductToTable(name, price, stock) {
        const tbody = document.getElementById('products-table-body');
        const newId = tbody.children.length + 1;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${newId}</td>
            <td>${name}</td>
            <td>$${price}</td>
            <td>${stock}</td>
            <td>
                <button class="btn-small btn-edit">Edit</button>
                <button class="btn-small btn-delete">Delete</button>
            </td>
        `;

        tbody.appendChild(row);
    }

    // Simulate real-time updates for dashboard stats
    setInterval(function() {
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
            const currentValue = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
            const change = Math.floor(Math.random() * 10) - 5;
            const newValue = currentValue + change;

            if (stat.textContent.includes('$')) {
                stat.textContent = '$' + newValue.toLocaleString();
            } else {
                stat.textContent = newValue.toLocaleString();
            }
        });
    }, 10000);

    // Stock market data update function
    function updateStockIndices() {
        const indexValues = document.querySelectorAll('.index-value');
        indexValues.forEach(valueEl => {
            const currentValue = parseFloat(valueEl.textContent.replace(/,/g, ''));
            const changePercent = (Math.random() - 0.5) * 0.5;
            const newValue = currentValue * (1 + changePercent / 100);

            valueEl.textContent = newValue.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

            const changeEl = valueEl.nextElementSibling;
            if (changeEl && changeEl.classList.contains('index-change')) {
                const changeValue = newValue - currentValue;
                const changePercentValue = (changeValue / currentValue) * 100;

                if (changeValue > 0) {
                    changeEl.classList.remove('negative');
                    changeEl.classList.add('positive');
                    changeEl.textContent = `+${changeValue.toFixed(2)} (+${changePercentValue.toFixed(2)}%)`;
                } else {
                    changeEl.classList.remove('positive');
                    changeEl.classList.add('negative');
                    changeEl.textContent = `${changeValue.toFixed(2)} (${changePercentValue.toFixed(2)}%)`;
                }
            }
        });
    }

    function updateStockPrices(tableId) {
        const tbody = document.getElementById(tableId);
        if (!tbody) return;

        const rows = tbody.querySelectorAll('tr');
        rows.forEach(row => {
            const priceCell = row.cells[2];
            const changeCell = row.cells[3];

            const currentPrice = parseInt(priceCell.textContent.replace(/,/g, ''));
            const changePercent = (Math.random() - 0.5) * 2;
            const newPrice = Math.round(currentPrice * (1 + changePercent / 100));

            priceCell.textContent = newPrice.toLocaleString();

            if (tableId === 'top-gainers') {
                const gainPercent = 5 + Math.random() * 25;
                changeCell.textContent = `+${gainPercent.toFixed(2)}%`;
                changeCell.className = 'change-positive';
            } else {
                const lossPercent = 5 + Math.random() * 15;
                changeCell.textContent = `-${lossPercent.toFixed(2)}%`;
                changeCell.className = 'change-negative';
            }

            const volumeCell = row.cells[4];
            const currentVolume = parseInt(volumeCell.textContent.replace(/,/g, ''));
            const volumeChange = (Math.random() - 0.5) * 0.3;
            const newVolume = Math.round(currentVolume * (1 + volumeChange));
            volumeCell.textContent = newVolume.toLocaleString();
        });
    }

    // Update stock data every 5 seconds
    setInterval(function() {
        updateStockIndices();
        updateStockPrices('top-gainers');
        updateStockPrices('top-losers');
    }, 5000);

    // News detail modal
    const modal = document.getElementById('news-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalSummary = document.getElementById('modal-summary');
    const modalClose = document.querySelector('.modal-close');

    // Open modal when clicking detail button
    document.querySelectorAll('.news-detail-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const newsItem = this.closest('.news-item');
            const title = newsItem.querySelector('.news-title').textContent;
            const summary = newsItem.getAttribute('data-summary');

            modalTitle.textContent = title;
            modalSummary.textContent = summary;
            modal.classList.add('show');
        });
    });

    // Close modal
    modalClose.addEventListener('click', function() {
        modal.classList.remove('show');
    });

    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
        }
    });

    // Update exchange rates with REAL DATA
    async function updateExchangeRates() {
        const exchangeData = await dataManager.getData('exchange');
        if (!exchangeData) return;

        const exchangeItems = document.querySelectorAll('.info-card:first-child .info-item');
        const rates = [
            { key: 'USD_KRW', value: exchangeData.USD_KRW },
            { key: 'EUR_KRW', value: exchangeData.EUR_KRW },
            { key: 'JPY_KRW', value: exchangeData.JPY_KRW },
            { key: 'CNY_KRW', value: exchangeData.CNY_KRW }
        ];

        exchangeItems.forEach((item, index) => {
            if (index < rates.length) {
                const valueEl = item.querySelector('.info-value');
                const changeEl = item.querySelector('.info-change');

                if (valueEl) {
                    const currentValue = parseFloat(valueEl.textContent.replace(/,/g, '')) || rates[index].value;
                    const newValue = rates[index].value;
                    const changeValue = newValue - currentValue;

                    valueEl.textContent = newValue.toFixed(2);

                    if (changeEl) {
                        if (changeValue > 0) {
                            changeEl.classList.remove('negative');
                            changeEl.classList.add('positive');
                            changeEl.textContent = `+${changeValue.toFixed(2)}`;
                        } else {
                            changeEl.classList.remove('positive');
                            changeEl.classList.add('negative');
                            changeEl.textContent = changeValue.toFixed(2);
                        }
                    }
                }
            }
        });
    }

    // Update commodities prices
    function updateCommodities() {
        const commodityCard = document.querySelectorAll('.info-card')[1];
        if (!commodityCard) return;

        const items = commodityCard.querySelectorAll('.info-item');
        items.forEach(item => {
            const valueEl = item.querySelector('.info-value');
            const changeEl = item.querySelector('.info-change');

            if (valueEl && changeEl) {
                const currentValue = parseFloat(valueEl.textContent.replace(/[$,]/g, ''));
                const changePercent = (Math.random() - 0.5) * 2;
                const changeValue = changePercent;
                const newValue = currentValue + changeValue;

                valueEl.textContent = `$${newValue.toFixed(2)}`;

                if (changeValue > 0) {
                    changeEl.classList.remove('negative');
                    changeEl.classList.add('positive');
                    changeEl.textContent = `+${changeValue.toFixed(2)}`;
                } else {
                    changeEl.classList.remove('positive');
                    changeEl.classList.add('negative');
                    changeEl.textContent = changeValue.toFixed(2);
                }
            }
        });
    }

    // Update crypto prices with REAL DATA
    async function updateCryptoMarket() {
        const cryptoData = await dataManager.getData('crypto');
        if (!cryptoData) return;

        const cryptoCard = document.querySelectorAll('.info-card')[2];
        if (!cryptoCard) return;

        const items = cryptoCard.querySelectorAll('.info-item');
        const cryptos = [
            { key: 'bitcoin', data: cryptoData.bitcoin },
            { key: 'ethereum', data: cryptoData.ethereum },
            { key: 'ripple', data: cryptoData.ripple },
            { key: 'dogecoin', data: cryptoData.dogecoin }
        ];

        items.forEach((item, index) => {
            if (index < cryptos.length) {
                const valueEl = item.querySelector('.info-value');
                const changeEl = item.querySelector('.info-change');
                const crypto = cryptos[index].data;

                if (valueEl && crypto) {
                    const price = crypto.price;

                    if (price < 1) {
                        valueEl.textContent = `$${price.toFixed(4)}`;
                    } else if (price < 100) {
                        valueEl.textContent = `$${price.toFixed(2)}`;
                    } else {
                        valueEl.textContent = `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
                    }

                    if (changeEl) {
                        const changePercent = crypto.change;
                        if (changePercent > 0) {
                            changeEl.classList.remove('negative');
                            changeEl.classList.add('positive');
                            changeEl.textContent = `+${changePercent.toFixed(2)}%`;
                        } else {
                            changeEl.classList.remove('positive');
                            changeEl.classList.add('negative');
                            changeEl.textContent = `${changePercent.toFixed(2)}%`;
                        }
                    }
                }
            }
        });
    }

    // 실제 데이터 초기 로드
    setTimeout(function() {
        updateExchangeRates();
        updateCommodities();
        updateCryptoMarket();
    }, 1000);

    // Update market info every 30 seconds (실제 API 데이터 사용)
    setInterval(function() {
        updateExchangeRates();
        updateCommodities();
        updateCryptoMarket();
    }, 30000);

    // Domestic Market - Mini Charts
    function drawMiniChart(canvasId, data, color) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Calculate points
        const max = Math.max(...data);
        const min = Math.min(...data);
        const range = max - min || 1;
        const step = width / (data.length - 1);

        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;

        data.forEach((value, index) => {
            const x = index * step;
            const y = height - ((value - min) / range) * height;

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // Fill area under curve
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fillStyle = color + '20';
        ctx.fill();
    }

    // Initialize charts for trending stocks
    function initTrendingCharts() {
        const generateData = (trend) => {
            const data = [];
            let value = 50;
            for (let i = 0; i < 20; i++) {
                value += (Math.random() - 0.5) * 10 + trend;
                data.push(Math.max(10, Math.min(90, value)));
            }
            return data;
        };

        drawMiniChart('chart-samsung', generateData(0.5), '#e74c3c');
        drawMiniChart('chart-ecopro', generateData(1), '#e74c3c');
        drawMiniChart('chart-kakao', generateData(-0.3), '#3498db');
        drawMiniChart('chart-lg', generateData(0.7), '#e74c3c');
        drawMiniChart('chart-naver', generateData(0.2), '#e74c3c');
        drawMiniChart('chart-hyundai', generateData(-0.1), '#3498db');
    }

    // Initialize charts when domestic market page is loaded
    const domesticMarketNav = document.querySelector('[data-page="domestic-market"]');
    if (domesticMarketNav) {
        domesticMarketNav.addEventListener('click', function() {
            setTimeout(initTrendingCharts, 100);
        });
    }

    // Initialize charts for global market
    function initGlobalCharts() {
        const generateData = (trend) => {
            const data = [];
            let value = 50;
            for (let i = 0; i < 20; i++) {
                value += (Math.random() - 0.5) * 10 + trend;
                data.push(Math.max(10, Math.min(90, value)));
            }
            return data;
        };

        drawMiniChart('chart-tesla', generateData(0.8), '#e74c3c');
        drawMiniChart('chart-nvidia', generateData(1.2), '#e74c3c');
        drawMiniChart('chart-apple', generateData(0.3), '#e74c3c');
        drawMiniChart('chart-alibaba', generateData(-0.4), '#3498db');
        drawMiniChart('chart-microsoft', generateData(0.5), '#e74c3c');
        drawMiniChart('chart-toyota', generateData(0.4), '#e74c3c');
    }

    // Initialize charts when global market page is loaded
    const globalMarketNav = document.querySelector('[data-page="global-market"]');
    if (globalMarketNav) {
        globalMarketNav.addEventListener('click', function() {
            setTimeout(initGlobalCharts, 100);
        });
    }

    // Update trending stock mentions
    function updateTrendingMentions() {
        const mentionElements = document.querySelectorAll('.trending-mentions span:first-child');
        mentionElements.forEach(el => {
            const currentText = el.textContent;
            const match = currentText.match(/(\d+,?\d*)건/);
            if (match) {
                const current = parseInt(match[1].replace(',', ''));
                const change = Math.floor(Math.random() * 20) - 5;
                const newValue = Math.max(100, current + change);
                el.textContent = `💬 ${newValue.toLocaleString()}건 언급`;
            }
        });
    }

    // Update sector performance bars
    function updateSectorBars() {
        const sectorBars = document.querySelectorAll('.sector-bar');
        sectorBars.forEach(bar => {
            const currentWidth = parseInt(bar.style.width);
            const change = (Math.random() - 0.5) * 10;
            const newWidth = Math.max(10, Math.min(100, currentWidth + change));
            bar.style.width = newWidth + '%';
        });

        const sectorMentions = document.querySelectorAll('.sector-mentions');
        sectorMentions.forEach(mention => {
            const current = parseInt(mention.textContent.replace(/[,건]/g, ''));
            const change = Math.floor(Math.random() * 100) - 30;
            const newValue = Math.max(1000, current + change);
            mention.textContent = `${newValue.toLocaleString()}건`;
        });
    }

    // Update trending stock prices
    function updateTrendingPrices() {
        const priceElements = document.querySelectorAll('.trending-price');
        priceElements.forEach(priceEl => {
            const currentPrice = parseInt(priceEl.textContent.replace(/[,원]/g, ''));
            const changePercent = (Math.random() - 0.5) * 1;
            const newPrice = Math.round(currentPrice * (1 + changePercent / 100));
            priceEl.textContent = `${newPrice.toLocaleString()}원`;

            // Update percent
            const percentEl = priceEl.nextElementSibling;
            if (percentEl) {
                const randomChange = ((Math.random() - 0.5) * 4).toFixed(1);
                if (randomChange > 0) {
                    percentEl.classList.remove('negative');
                    percentEl.classList.add('positive');
                    percentEl.textContent = `+${randomChange}%`;
                } else {
                    percentEl.classList.remove('positive');
                    percentEl.classList.add('negative');
                    percentEl.textContent = `${randomChange}%`;
                }
            }
        });
    }

    // Update overview stats
    function updateOverviewStats() {
        const overviewChanges = document.querySelectorAll('.overview-change');
        overviewChanges.forEach(el => {
            const text = el.textContent;
            if (text.includes('건 언급')) {
                const current = parseInt(text.replace(/[+,건 언급]/g, ''));
                const change = Math.floor(Math.random() * 200) - 50;
                const newValue = Math.max(100, current + change);
                el.textContent = `+${newValue.toLocaleString()}건 언급`;
            } else if (text.includes('거래량')) {
                const percent = Math.floor(Math.random() * 500) + 100;
                el.textContent = `거래량 +${percent}%`;
            } else if (text.includes('전일 대비')) {
                const percent = Math.floor(Math.random() * 50) + 10;
                el.textContent = `전일 대비 +${percent}%`;
            }
        });
    }

    // Update domestic market data every 4 seconds
    setInterval(function() {
        const domesticMarketPage = document.getElementById('domestic-market-page');
        if (domesticMarketPage && domesticMarketPage.classList.contains('active')) {
            updateTrendingMentions();
            updateSectorBars();
            updateTrendingPrices();
            updateOverviewStats();
        }
    }, 4000);

    // Update global market trending mentions
    function updateGlobalTrendingMentions() {
        const globalPage = document.getElementById('global-market-page');
        if (!globalPage) return;

        const mentionElements = globalPage.querySelectorAll('.trending-mentions span:first-child');
        mentionElements.forEach(el => {
            const currentText = el.textContent;
            const match = currentText.match(/(\d+,?\d*)건/);
            if (match) {
                const current = parseInt(match[1].replace(',', ''));
                const change = Math.floor(Math.random() * 30) - 10;
                const newValue = Math.max(200, current + change);
                el.textContent = `💬 ${newValue.toLocaleString()}건 언급`;
            }
        });
    }

    // Update global market stock prices with REAL DATA
    async function updateGlobalTrendingPrices() {
        const globalPage = document.getElementById('global-market-page');
        if (!globalPage) return;

        const stocksData = await dataManager.getData('stocks');
        if (!stocksData) return;

        const stockMapping = {
            'Tesla Inc.': 'TSLA',
            'NVIDIA Corp.': 'NVDA',
            'Apple Inc.': 'AAPL',
            'Microsoft Corp.': 'MSFT',
            'Alibaba Group': 'BABA'
        };

        const stockCards = globalPage.querySelectorAll('.trending-stock-card');
        stockCards.forEach(card => {
            const stockName = card.querySelector('h3').textContent;
            const symbol = stockMapping[stockName];

            if (symbol && stocksData[symbol] && stocksData[symbol].price) {
                const data = stocksData[symbol];
                const priceEl = card.querySelector('.trending-price');
                const percentEl = card.querySelector('.trending-percent');

                if (priceEl) {
                    priceEl.textContent = `$${data.price.toFixed(2)}`;
                }

                if (percentEl && data.changePercent !== undefined) {
                    const change = data.changePercent;
                    if (change > 0) {
                        percentEl.classList.remove('negative');
                        percentEl.classList.add('positive');
                        percentEl.textContent = `+${change.toFixed(1)}%`;
                    } else {
                        percentEl.classList.remove('positive');
                        percentEl.classList.add('negative');
                        percentEl.textContent = `${change.toFixed(1)}%`;
                    }
                }
            }
        });

        // Toyota는 더미 데이터 유지 (일본 주식 API 별도 필요)
        const toyotaCard = Array.from(stockCards).find(card =>
            card.querySelector('h3').textContent === 'Toyota Motor'
        );
        if (toyotaCard) {
            const priceEl = toyotaCard.querySelector('.trending-price');
            if (priceEl && priceEl.textContent.includes('¥')) {
                const currentPrice = parseInt(priceEl.textContent.replace(/[¥,]/g, ''));
                const changePercent = (Math.random() - 0.5) * 2;
                const newPrice = Math.round(currentPrice * (1 + changePercent / 100));
                priceEl.textContent = `¥${newPrice.toLocaleString()}`;
            }
        }
    }

    // Update global market sector bars
    function updateGlobalSectorBars() {
        const globalPage = document.getElementById('global-market-page');
        if (!globalPage) return;

        const sectorBars = globalPage.querySelectorAll('.sector-bar');
        sectorBars.forEach(bar => {
            const currentWidth = parseInt(bar.style.width);
            const change = (Math.random() - 0.5) * 8;
            const newWidth = Math.max(15, Math.min(100, currentWidth + change));
            bar.style.width = newWidth + '%';
        });

        const sectorMentions = globalPage.querySelectorAll('.sector-mentions');
        sectorMentions.forEach(mention => {
            const current = parseInt(mention.textContent.replace(/[,건]/g, ''));
            const change = Math.floor(Math.random() * 200) - 80;
            const newValue = Math.max(1000, current + change);
            mention.textContent = `${newValue.toLocaleString()}건`;
        });
    }

    // Update global market overview stats
    function updateGlobalOverviewStats() {
        const globalPage = document.getElementById('global-market-page');
        if (!globalPage) return;

        const overviewChanges = globalPage.querySelectorAll('.overview-change');
        overviewChanges.forEach(el => {
            const text = el.textContent;
            if (text.includes('건 언급')) {
                const current = parseInt(text.replace(/[+,건 언급]/g, ''));
                const change = Math.floor(Math.random() * 300) - 100;
                const newValue = Math.max(500, current + change);
                el.textContent = `+${newValue.toLocaleString()}건 언급`;
            } else if (text.includes('거래량')) {
                const percent = Math.floor(Math.random() * 600) + 200;
                el.textContent = `거래량 +${percent}%`;
            } else if (text.includes('전일 대비')) {
                const percent = Math.floor(Math.random() * 60) + 15;
                el.textContent = `전일 대비 +${percent}%`;
            }
        });
    }

    // Update global market data every 4 seconds
    setInterval(function() {
        const globalMarketPage = document.getElementById('global-market-page');
        if (globalMarketPage && globalMarketPage.classList.contains('active')) {
            updateGlobalTrendingMentions();
            updateGlobalTrendingPrices();
            updateGlobalSectorBars();
            updateGlobalOverviewStats();
        }
    }, 4000);

    // Company Detail Modal
    const companyModal = document.getElementById('company-modal');
    const companyModalClose = document.querySelector('.company-modal-close');
    const companyLoading = document.getElementById('company-loading');
    const companyContent = document.getElementById('company-content');

    // Stock link click handler
    document.addEventListener('click', async function(e) {
        if (e.target.classList.contains('stock-link')) {
            e.preventDefault();
            const companyName = e.target.getAttribute('data-company');
            await showCompanyModal(companyName);
        }
    });

    // Show company modal with real data
    async function showCompanyModal(companyName) {
        // Show modal
        companyModal.classList.add('show');
        companyLoading.style.display = 'block';
        companyContent.style.display = 'none';

        // Get stock symbol
        const stockInfo = getStockSymbol(companyName);

        if (!stockInfo) {
            companyLoading.innerHTML = '<p>해당 종목의 정보를 찾을 수 없습니다.</p>';
            return;
        }

        try {
            // Fetch company details
            const details = await fetchCompanyDetails(stockInfo.symbol);

            if (!details || !details.profile) {
                throw new Error('회사 정보를 불러올 수 없습니다.');
            }

            // Update modal title
            document.getElementById('company-modal-title').textContent = companyName;

            // Update company profile
            if (details.profile.logo) {
                document.getElementById('company-logo').src = details.profile.logo;
                document.getElementById('company-logo').style.display = 'block';
            } else {
                document.getElementById('company-logo').style.display = 'none';
            }

            document.getElementById('company-name').textContent = details.profile.name || companyName;
            document.getElementById('company-ticker').textContent = `${stockInfo.symbol} · ${details.profile.exchange || 'N/A'}`;
            document.getElementById('company-industry').textContent = details.profile.finnhubIndustry || details.profile.industry || 'N/A';
            document.getElementById('company-desc').textContent = details.profile.weburl ?
                `${details.profile.weburl}` : '회사 설명 정보가 없습니다.';

            // Update stock quote
            if (details.quote && details.quote.price) {
                const quote = details.quote;
                const marketCap = details.profile.marketCapitalization || 0;

                document.getElementById('quote-current').textContent = `$${quote.price.toFixed(2)}`;
                document.getElementById('quote-change').textContent = quote.change ? `$${quote.change.toFixed(2)}` : 'N/A';
                document.getElementById('quote-change').className = quote.change > 0 ? 'quote-value positive' : 'quote-value negative';

                document.getElementById('quote-change-percent').textContent = quote.changePercent ? `${quote.changePercent.toFixed(2)}%` : 'N/A';
                document.getElementById('quote-change-percent').className = quote.changePercent > 0 ? 'quote-value positive' : 'quote-value negative';

                document.getElementById('quote-open').textContent = quote.open ? `$${quote.open.toFixed(2)}` : 'N/A';
                document.getElementById('quote-high').textContent = quote.high ? `$${quote.high.toFixed(2)}` : 'N/A';
                document.getElementById('quote-low').textContent = quote.low ? `$${quote.low.toFixed(2)}` : 'N/A';
                document.getElementById('quote-prev-close').textContent = quote.previousClose ? `$${quote.previousClose.toFixed(2)}` : 'N/A';
                document.getElementById('quote-market-cap').textContent = marketCap > 0 ? `$${(marketCap / 1000).toFixed(2)}B` : 'N/A';
            }

            // Update company news
            const newsList = document.getElementById('company-news-list');
            newsList.innerHTML = '';

            if (details.news && details.news.length > 0) {
                details.news.forEach(article => {
                    const articleEl = document.createElement('div');
                    articleEl.className = 'news-article';

                    const date = new Date(article.datetime * 1000);
                    const formattedDate = date.toLocaleDateString('ko-KR', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    });

                    articleEl.innerHTML = `
                        <div class="news-article-header">
                            <div class="news-article-title">${article.headline}</div>
                            <div class="news-article-date">${formattedDate}</div>
                        </div>
                        <div class="news-article-summary">${article.summary || '요약 없음'}</div>
                        <div class="news-article-source">${article.source}</div>
                        <a href="${article.url}" target="_blank" class="news-article-link">원문 보기 →</a>
                    `;

                    newsList.appendChild(articleEl);
                });
            } else {
                newsList.innerHTML = '<p style="color: #7f8c8d; text-align: center; padding: 20px;">최근 뉴스가 없습니다.</p>';
            }

            // Show content
            companyLoading.style.display = 'none';
            companyContent.style.display = 'block';

        } catch (error) {
            console.error('Error fetching company details:', error);
            companyLoading.innerHTML = `
                <div style="color: #e74c3c; padding: 20px; text-align: center;">
                    <p>⚠️ 회사 정보를 불러오는 중 오류가 발생했습니다.</p>
                    <p style="font-size: 14px; margin-top: 10px;">API 키를 확인하거나 잠시 후 다시 시도해주세요.</p>
                    <p style="font-size: 12px; color: #7f8c8d; margin-top: 10px;">
                        Finnhub API 키가 필요합니다.<br>
                        <a href="https://finnhub.io/register" target="_blank" style="color: #3498db;">여기</a>에서 무료로 발급받을 수 있습니다.
                    </p>
                </div>
            `;
        }
    }

    // Close company modal
    companyModalClose.addEventListener('click', function() {
        companyModal.classList.remove('show');
    });

    // Close modal when clicking outside
    companyModal.addEventListener('click', function(e) {
        if (e.target === companyModal) {
            companyModal.classList.remove('show');
        }
    });
});
