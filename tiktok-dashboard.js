// グローバル設定
Chart.defaults.font.family = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

// アカウント定義
const ACCOUNTS = [
    { id: 1, name: 'さや姉@美容', color: '#FE2C55' },
    { id: 2, name: 'ゆあ💕', color: '#25F4EE' },
    { id: 3, name: '頑張るジャンヌダルク🚨', color: '#FFD700' },
    { id: 4, name: 'Unknown', color: '#9B59B6' }
];

// モックデータ生成
function generateMockData() {
    const videos = [];
    const startDate = new Date('2024-12-01');
    const endDate = new Date('2025-01-07');
    let videoId = 1;

    // 動画タイトルのテンプレート
    const titleTemplates = {
        1: [
            'まじで色々試したけど、結局...',
            '【検証】1週間で肌が変わる方法',
            '知らなきゃ損！美容の裏技',
            'プチプラでここまで変わる',
            '美容部員が教える秘密のテク'
        ],
        2: [
            '今日のコーデ💕',
            'みんな聞いて！これヤバい',
            '彼氏の反応がwww',
            'これ買ってよかった〜',
            'ついにやっちゃった😂'
        ],
        3: [
            '【拡散希望】これは知っておいて',
            '緊急！みんな気をつけて',
            '意外と知らない真実',
            'これマジで大事だから',
            '今すぐ確認して！'
        ],
        4: [
            'Test Video',
            'Demo Content',
            'Sample Upload'
        ]
    };

    // 各アカウントごとに動画を生成
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        ACCOUNTS.forEach(account => {
            // アカウントごとの投稿頻度を調整
            let postsPerDay = 0;
            if (account.id === 1) postsPerDay = Math.random() > 0.3 ? Math.floor(Math.random() * 3) + 1 : 0;
            else if (account.id === 2) postsPerDay = Math.random() > 0.4 ? Math.floor(Math.random() * 2) + 1 : 0;
            else if (account.id === 3) postsPerDay = Math.random() > 0.5 ? 1 : 0;
            else postsPerDay = Math.random() > 0.8 ? 1 : 0;

            for (let i = 0; i < postsPerDay; i++) {
                const titles = titleTemplates[account.id];
                const title = titles[Math.floor(Math.random() * titles.length)];
                
                // アカウントごとの再生数レンジ
                let viewsRange = { min: 0, max: 0 };
                if (account.id === 1) viewsRange = { min: 500000, max: 2000000 };
                else if (account.id === 2) viewsRange = { min: 100000, max: 800000 };
                else if (account.id === 3) viewsRange = { min: 50000, max: 500000 };
                else viewsRange = { min: 10000, max: 100000 };

                const views = Math.floor(Math.random() * (viewsRange.max - viewsRange.min) + viewsRange.min);
                const engagementRate = Math.random() * 5 + 1; // 1-6%
                const likes = Math.floor(views * (engagementRate / 100) * 0.7);
                const comments = Math.floor(views * (engagementRate / 100) * 0.2);
                const shares = Math.floor(views * (engagementRate / 100) * 0.1);

                videos.push({
                    id: `video_${videoId++}`,
                    account: account.name,
                    accountId: account.id,
                    title: title,
                    views: views,
                    likes: likes,
                    comments: comments,
                    shares: shares,
                    posted_at: new Date(d).toISOString().split('T')[0],
                    engagement_rate: parseFloat(engagementRate.toFixed(2))
                });
            }
        });
    }

    return videos;
}

// グローバル変数
let allVideos = generateMockData();
let filteredVideos = [...allVideos];
let selectedAccounts = [1, 2, 3, 4];
let currentPage = 1;
let perPage = 10;
let sortConfig = { key: 'views', direction: 'desc' };

// チャートインスタンス
let viewsChart, postsChart, accountChart, engagementChart;

// 初期化
document.addEventListener('DOMContentLoaded', function() {
    initializeFilters();
    updateDashboard();
    setupEventListeners();
});

// フィルター初期化
function initializeFilters() {
    const accountFilters = document.getElementById('accountFilters');
    ACCOUNTS.forEach(account => {
        const checkbox = document.createElement('div');
        checkbox.className = 'account-checkbox';
        checkbox.innerHTML = `
            <input type="checkbox" id="account_${account.id}" value="${account.id}" checked>
            <label for="account_${account.id}">${account.name}</label>
        `;
        accountFilters.appendChild(checkbox);
    });
}

// イベントリスナー設定
function setupEventListeners() {
    // フィルター適用
    document.getElementById('applyFilter').addEventListener('click', applyFilters);
    
    // アカウントチェックボックス
    document.querySelectorAll('.account-checkbox input').forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            selectedAccounts = Array.from(document.querySelectorAll('.account-checkbox input:checked'))
                .map(cb => parseInt(cb.value));
        });
    });
    
    // チャート期間ボタン
    document.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            updateCharts();
        });
    });
    
    // テーブルソート
    document.querySelectorAll('.sortable').forEach(th => {
        th.addEventListener('click', (e) => {
            const key = e.target.dataset.sort;
            if (sortConfig.key === key) {
                sortConfig.direction = sortConfig.direction === 'asc' ? 'desc' : 'asc';
            } else {
                sortConfig.key = key;
                sortConfig.direction = 'desc';
            }
            updateVideoTable();
        });
    });
    
    // ページあたり表示数
    document.getElementById('perPage').addEventListener('change', (e) => {
        perPage = parseInt(e.target.value);
        currentPage = 1;
        updateVideoTable();
    });
}

// フィルター適用
function applyFilters() {
    const startDate = new Date(document.getElementById('startDate').value);
    const endDate = new Date(document.getElementById('endDate').value);
    
    filteredVideos = allVideos.filter(video => {
        const videoDate = new Date(video.posted_at);
        return videoDate >= startDate && 
               videoDate <= endDate && 
               selectedAccounts.includes(video.accountId);
    });
    
    currentPage = 1;
    updateDashboard();
}

// ダッシュボード更新
function updateDashboard() {
    updateDateDisplay();
    updateSummaryCards();
    updateCharts();
    updateAccountTable();
    updateVideoTable();
}

// 日付表示更新
function updateDateDisplay() {
    const today = new Date();
    document.getElementById('dateDisplay').textContent = 
        `最終更新: ${today.toLocaleDateString('ja-JP')} ${today.toLocaleTimeString('ja-JP')}`;
}

// サマリーカード更新
function updateSummaryCards() {
    // 総再生数
    const totalViews = filteredVideos.reduce((sum, video) => sum + video.views, 0);
    document.getElementById('totalViews').textContent = formatNumber(totalViews);
    
    // 総投稿数
    document.getElementById('totalPosts').textContent = filteredVideos.length.toLocaleString();
    
    // 平均エンゲージメント率
    const avgEngagement = filteredVideos.length > 0 
        ? filteredVideos.reduce((sum, video) => sum + video.engagement_rate, 0) / filteredVideos.length 
        : 0;
    document.getElementById('avgEngagement').textContent = avgEngagement.toFixed(2) + '%';
    
    // アクティブアカウント数
    const activeAccounts = new Set(filteredVideos.map(v => v.accountId)).size;
    document.getElementById('activeAccounts').textContent = activeAccounts;
    
    // 変化率（仮のデータ）
    document.getElementById('viewsChange').textContent = '+15.3%';
    document.getElementById('viewsChange').className = 'card-change positive';
    document.getElementById('postsChange').textContent = '+8動画';
    document.getElementById('postsChange').className = 'card-change positive';
    document.getElementById('engagementChange').textContent = '-0.5%';
    document.getElementById('engagementChange').className = 'card-change negative';
    document.getElementById('accountsChange').textContent = '変化なし';
    document.getElementById('accountsChange').className = 'card-change';
}

// チャート更新
function updateCharts() {
    updateViewsChart();
    updatePostsChart();
    updateAccountChart();
    updateEngagementChart();
}

// 日次再生数推移チャート
function updateViewsChart() {
    const ctx = document.getElementById('viewsChart').getContext('2d');
    
    // 日付ごとのデータを集計
    const dailyData = {};
    filteredVideos.forEach(video => {
        const date = video.posted_at;
        if (!dailyData[date]) {
            dailyData[date] = {};
            ACCOUNTS.forEach(acc => dailyData[date][acc.id] = 0);
        }
        dailyData[date][video.accountId] += video.views;
    });
    
    // チャートデータ準備
    const dates = Object.keys(dailyData).sort();
    const datasets = ACCOUNTS.filter(acc => selectedAccounts.includes(acc.id)).map(account => ({
        label: account.name,
        data: dates.map(date => dailyData[date][account.id] || 0),
        borderColor: account.color,
        backgroundColor: account.color + '20',
        borderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 6,
        tension: 0.2
    }));
    
    if (viewsChart) viewsChart.destroy();
    
    viewsChart = new Chart(ctx, {
        type: 'line',
        data: { labels: dates, datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatNumber(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45
                    }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });
}

// 日次投稿数推移チャート
function updatePostsChart() {
    const ctx = document.getElementById('postsChart').getContext('2d');
    
    // 日付ごとのデータを集計
    const dailyData = {};
    filteredVideos.forEach(video => {
        const date = video.posted_at;
        if (!dailyData[date]) {
            dailyData[date] = {};
            ACCOUNTS.forEach(acc => dailyData[date][acc.id] = 0);
        }
        dailyData[date][video.accountId] += 1;
    });
    
    // チャートデータ準備
    const dates = Object.keys(dailyData).sort();
    const datasets = ACCOUNTS.filter(acc => selectedAccounts.includes(acc.id)).map(account => ({
        label: account.name,
        data: dates.map(date => dailyData[date][account.id] || 0),
        backgroundColor: account.color,
        borderWidth: 0
    }));
    
    if (postsChart) postsChart.destroy();
    
    postsChart = new Chart(ctx, {
        type: 'bar',
        data: { labels: dates, datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                }
            },
            scales: {
                x: {
                    stacked: true,
                    grid: { display: false },
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45
                    }
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

// アカウント別累計パフォーマンス
function updateAccountChart() {
    const ctx = document.getElementById('accountChart').getContext('2d');
    
    // アカウントごとのデータを集計
    const accountData = {};
    ACCOUNTS.forEach(acc => accountData[acc.id] = { views: 0, videos: 0 });
    
    filteredVideos.forEach(video => {
        accountData[video.accountId].views += video.views;
        accountData[video.accountId].videos += 1;
    });
    
    // チャートデータ準備
    const sortedAccounts = ACCOUNTS
        .filter(acc => selectedAccounts.includes(acc.id))
        .sort((a, b) => accountData[b.id].views - accountData[a.id].views);
    
    const labels = sortedAccounts.map(acc => acc.name);
    const data = sortedAccounts.map(acc => accountData[acc.id].views);
    const colors = sortedAccounts.map(acc => acc.color);
    
    if (accountChart) accountChart.destroy();
    
    accountChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: '総再生数',
                data,
                backgroundColor: colors,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        }
                    }
                }
            }
        }
    });
}

// エンゲージメント率分布
function updateEngagementChart() {
    const ctx = document.getElementById('engagementChart').getContext('2d');
    
    // エンゲージメント率の範囲別にカウント
    const ranges = ['0-2%', '2-4%', '4-6%', '6%+'];
    const counts = [0, 0, 0, 0];
    
    filteredVideos.forEach(video => {
        const rate = video.engagement_rate;
        if (rate < 2) counts[0]++;
        else if (rate < 4) counts[1]++;
        else if (rate < 6) counts[2]++;
        else counts[3]++;
    });
    
    if (engagementChart) engagementChart.destroy();
    
    engagementChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ranges,
            datasets: [{
                data: counts,
                backgroundColor: [
                    '#FE2C5520',
                    '#25F4EE40',
                    '#FFD70060',
                    '#9B59B680'
                ],
                borderColor: [
                    '#FE2C55',
                    '#25F4EE',
                    '#FFD700',
                    '#9B59B6'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right'
                }
            }
        }
    });
}

// アカウントテーブル更新
function updateAccountTable() {
    const tbody = document.getElementById('accountTableBody');
    tbody.innerHTML = '';
    
    // アカウントごとのデータを集計
    const accountStats = ACCOUNTS.map(account => {
        const accountVideos = filteredVideos.filter(v => v.accountId === account.id);
        const totalViews = accountVideos.reduce((sum, v) => sum + v.views, 0);
        const totalLikes = accountVideos.reduce((sum, v) => sum + v.likes, 0);
        const totalComments = accountVideos.reduce((sum, v) => sum + v.comments, 0);
        const totalShares = accountVideos.reduce((sum, v) => sum + v.shares, 0);
        const avgEngagement = accountVideos.length > 0 
            ? accountVideos.reduce((sum, v) => sum + v.engagement_rate, 0) / accountVideos.length 
            : 0;
        
        return {
            ...account,
            views: totalViews,
            likes: totalLikes,
            comments: totalComments,
            shares: totalShares,
            videos: accountVideos.length,
            engagement: avgEngagement
        };
    }).filter(acc => selectedAccounts.includes(acc.id));
    
    // ソート
    accountStats.sort((a, b) => b.views - a.views);
    
    // テーブル行を生成
    accountStats.forEach(stat => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td style="color: ${stat.color}; font-weight: 600;">${stat.name}</td>
            <td class="text-right">${formatNumber(stat.views)}</td>
            <td class="text-right">${formatNumber(stat.likes)}</td>
            <td class="text-right">${formatNumber(stat.comments)}</td>
            <td class="text-right">${formatNumber(stat.shares)}</td>
            <td class="text-right">${stat.videos}</td>
            <td class="text-right">${stat.engagement.toFixed(2)}%</td>
        `;
        tbody.appendChild(row);
    });
}

// 動画テーブル更新
function updateVideoTable() {
    const tbody = document.getElementById('videoTableBody');
    tbody.innerHTML = '';
    
    // ソート
    const sorted = [...filteredVideos].sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (sortConfig.direction === 'asc') {
            return aVal > bVal ? 1 : -1;
        } else {
            return aVal < bVal ? 1 : -1;
        }
    });
    
    // ページネーション
    const startIndex = (currentPage - 1) * perPage;
    const endIndex = startIndex + perPage;
    const pageVideos = sorted.slice(startIndex, endIndex);
    
    // テーブル行を生成
    pageVideos.forEach((video, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${startIndex + index + 1}</td>
            <td>${video.title}</td>
            <td style="color: ${ACCOUNTS.find(a => a.id === video.accountId).color}; font-weight: 600;">
                ${video.account}
            </td>
            <td class="text-right">${formatNumber(video.views)}</td>
            <td class="text-right">${video.engagement_rate}%</td>
            <td class="text-right">${formatNumber(video.likes)}</td>
            <td class="text-right">${formatNumber(video.comments)}</td>
            <td class="text-right">${formatNumber(video.shares)}</td>
            <td>${video.posted_at}</td>
        `;
        tbody.appendChild(row);
    });
    
    updatePagination(sorted.length);
}

// ページネーション更新
function updatePagination(totalItems) {
    const totalPages = Math.ceil(totalItems / perPage);
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';
    
    // 前へボタン
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '前へ';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => {
        currentPage--;
        updateVideoTable();
    });
    pagination.appendChild(prevBtn);
    
    // ページ番号
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, startPage + 4);
    
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.textContent = i;
        pageBtn.className = i === currentPage ? 'active' : '';
        pageBtn.addEventListener('click', () => {
            currentPage = i;
            updateVideoTable();
        });
        pagination.appendChild(pageBtn);
    }
    
    // ページ情報
    const pageInfo = document.createElement('span');
    pageInfo.textContent = `${startIndex + 1}-${Math.min(endIndex, totalItems)} / ${totalItems}件`;
    pagination.appendChild(pageInfo);
    
    // 次へボタン
    const nextBtn = document.createElement('button');
    nextBtn.textContent = '次へ';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener('click', () => {
        currentPage++;
        updateVideoTable();
    });
    pagination.appendChild(nextBtn);
    
    const startIndex = (currentPage - 1) * perPage;
    const endIndex = startIndex + perPage;
}

// 数値フォーマット
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}