// グローバル設定
Chart.defaults.font.family = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

// アカウント定義
const ACCOUNTS = [
    { id: 1, name: 'さや姉@美容', color: '#FE2C55', username: 'sayane_beauty' },
    { id: 2, name: 'ゆあ💕', color: '#25F4EE', username: 'yua_kawaii' },
    { id: 3, name: '頑張るジャンヌダルク🚨', color: '#FFD700', username: 'joan_fighter' },
    { id: 4, name: 'Unknown', color: '#9B59B6', username: 'unknown_user' }
];

// TikTok URL生成
function generateTikTokUrl(username, videoId) {
    return `https://www.tiktok.com/@${username}/video/${videoId}`;
}

// サムネイル画像URL生成
function generateThumbnailUrl(videoId, accountId) {
    // Picsum Photosを使用してダミー画像を生成
    // アカウントごとに色調を変える
    const colorFilters = {
        1: 'blur=1', // さや姉@美容: 少しブラー（美容系）
        2: 'grayscale', // ゆあ💕: グレースケール
        3: 'sepia', // 頑張るジャンヌダルク: セピア
        4: 'blur=2' // Unknown: ブラー
    };
    
    const filter = colorFilters[accountId] || '';
    const seed = `tiktok_${videoId}_${accountId}`;
    return `https://picsum.photos/seed/${seed}/180/320?${filter}`;
}

// モックデータ生成（thumbnailUrl付き）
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
            '美容部員が教える秘密のテク',
            'ファンデーション選びで人生変わった',
            '朝のスキンケア5分でできる',
            '【緊急】この化粧水使っちゃダメ',
            'アイメイク失敗しない方法'
        ],
        2: [
            '今日のコーデ💕',
            'みんな聞いて！これヤバい',
            '彼氏の反応がwww',
            'これ買ってよかった〜',
            'ついにやっちゃった😂',
            'お気に入りのカフェ見つけた',
            'この服可愛すぎない？',
            'ダイエット1ヶ月の結果',
            'みんなに相談があります💦'
        ],
        3: [
            '【拡散希望】これは知っておいて',
            '緊急！みんな気をつけて',
            '意外と知らない真実',
            'これマジで大事だから',
            '今すぐ確認して！',
            '【注意喚起】詐欺の手口',
            'みんなを守りたいから投稿',
            'この情報シェアして',
            '危険すぎる新手の詐欺'
        ],
        4: [
            'Test Video 1',
            'Demo Content Sample',
            'Sample Upload Test',
            'Testing New Feature',
            'Placeholder Content'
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

                // TikTok ID生成（17桁の数値）
                const tiktokVideoId = '7' + Math.floor(Math.random() * 999999999999999).toString().padStart(16, '0');
                const tiktokUrl = account.id === 4 && Math.random() > 0.5 ? null : generateTikTokUrl(account.username, tiktokVideoId);
                
                // サムネイルURL生成（一部は意図的にnullに）
                const thumbnailUrl = account.id === 4 && Math.random() > 0.7 ? null : generateThumbnailUrl(videoId, account.id);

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
                    engagement_rate: parseFloat(engagementRate.toFixed(2)),
                    tiktok_url: tiktokUrl,
                    thumbnail_url: thumbnailUrl  // 新しく追加
                });
            }
        });
    }

    return videos;
}

// 日次データ集計
function aggregateDailyData(videos) {
    const dailyData = {};
    
    videos.forEach(video => {
        const date = video.posted_at;
        if (!dailyData[date]) {
            dailyData[date] = {
                date: date,
                totalViews: 0,
                totalPosts: 0,
                postsByAccount: {}
            };
            ACCOUNTS.forEach(acc => {
                dailyData[date].postsByAccount[acc.id] = 0;
            });
        }
        
        dailyData[date].totalViews += video.views;
        dailyData[date].totalPosts += 1;
        dailyData[date].postsByAccount[video.accountId] += 1;
    });
    
    return Object.values(dailyData).sort((a, b) => a.date.localeCompare(b.date));
}

// VideoCell コンポーネント
function createVideoCell(video) {
    const cell = document.createElement('div');
    cell.className = 'video-cell';
    
    // サムネイル部分
    const thumbnail = document.createElement('div');
    thumbnail.className = 'video-thumbnail';
    thumbnail.setAttribute('data-video-id', video.id);
    
    if (video.thumbnail_url) {
        const img = document.createElement('img');
        img.src = video.thumbnail_url;
        img.alt = video.title;
        
        // 画像読み込みエラー処理
        img.onerror = function() {
            this.style.display = 'none';
            thumbnail.innerHTML = `
                <div class="placeholder">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                </div>
            `;
        };
        
        thumbnail.appendChild(img);
    } else {
        thumbnail.innerHTML = `
            <div class="placeholder">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
            </div>
        `;
    }
    
    // ホバープレビュー機能
    if (video.thumbnail_url) {
        thumbnail.addEventListener('mouseenter', showThumbnailPreview);
        thumbnail.addEventListener('mouseleave', hideThumbnailPreview);
        thumbnail.addEventListener('mousemove', updatePreviewPosition);
    }
    
    // タイトル部分
    const title = document.createElement('div');
    title.className = 'video-title';
    title.textContent = video.title;
    
    cell.appendChild(thumbnail);
    cell.appendChild(title);
    
    return cell;
}

// サムネイルプレビュー表示
function showThumbnailPreview(e) {
    const preview = document.getElementById('thumbnailPreview');
    const previewImg = document.getElementById('previewImage');
    const thumbnail = e.currentTarget;
    const img = thumbnail.querySelector('img');
    
    if (img && img.src) {
        previewImg.src = img.src;
        preview.classList.remove('hidden');
    }
}

// サムネイルプレビュー非表示
function hideThumbnailPreview() {
    const preview = document.getElementById('thumbnailPreview');
    preview.classList.add('hidden');
}

// プレビュー位置更新
function updatePreviewPosition(e) {
    const preview = document.getElementById('thumbnailPreview');
    const offsetX = 20;
    const offsetY = -120;
    
    preview.style.left = (e.pageX + offsetX) + 'px';
    preview.style.top = (e.pageY + offsetY) + 'px';
}

// グローバル変数
let allVideos = generateMockData();
let filteredVideos = [...allVideos];
let selectedAccounts = [1, 2, 3, 4];
let currentPage = 1;
let perPage = 10;
let sortConfig = { key: 'views', direction: 'desc' };
let currentPeriod = '7d';

// チャートインスタンス
let combinedChart, accountChart, engagementChart;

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
            currentPeriod = e.target.dataset.period;
            updateCombinedChart();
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
    
    // CSV出力
    document.getElementById('exportCsv').addEventListener('click', exportToCSV);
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
    updateCombinedChart();
    updateAccountChart();
    updateEngagementChart();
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

// 複合チャート更新
function updateCombinedChart() {
    const ctx = document.getElementById('combinedChart').getContext('2d');
    
    // 期間フィルター適用
    let chartVideos = [...filteredVideos];
    if (currentPeriod !== 'all') {
        const days = currentPeriod === '7d' ? 7 : 30;
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        chartVideos = filteredVideos.filter(v => new Date(v.posted_at) >= cutoffDate);
    }
    
    const dailyData = aggregateDailyData(chartVideos);
    
    // データセット準備
    const datasets = [];
    
    // 積み上げ棒グラフ: アカウント別投稿数
    ACCOUNTS.filter(acc => selectedAccounts.includes(acc.id)).forEach(account => {
        datasets.push({
            label: account.name,
            type: 'bar',
            data: dailyData.map(d => d.postsByAccount[account.id] || 0),
            backgroundColor: account.color,
            borderWidth: 0,
            yAxisID: 'y-posts',
            stack: 'posts',
            order: 2
        });
    });
    
    // 折れ線グラフ: 総再生数
    datasets.push({
        label: '総再生数',
        type: 'line',
        data: dailyData.map(d => d.totalViews),
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 3,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#EF4444',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        tension: 0.2,
        yAxisID: 'y-views',
        order: 1
    });
    
    if (combinedChart) combinedChart.destroy();
    
    combinedChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: dailyData.map(d => {
                const date = new Date(d.date);
                return `${date.getMonth() + 1}/${date.getDate()}`;
            }),
            datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    titleColor: '#1a1a1a',
                    bodyColor: '#374151',
                    borderColor: '#e5e7eb',
                    borderWidth: 1,
                    callbacks: {
                        title: function(tooltipItems) {
                            const index = tooltipItems[0].dataIndex;
                            return dailyData[index].date;
                        },
                        afterTitle: function(tooltipItems) {
                            const index = tooltipItems[0].dataIndex;
                            const data = dailyData[index];
                            return `総再生数: ${formatNumber(data.totalViews)}\n投稿本数: ${data.totalPosts}本`;
                        },
                        label: function(context) {
                            if (context.dataset.type === 'line') {
                                return `${context.dataset.label}: ${formatNumber(context.parsed.y)}`;
                            } else {
                                return `${context.dataset.label}: ${context.parsed.y}本`;
                            }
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
                'y-posts': {
                    type: 'linear',
                    position: 'right',
                    stacked: true,
                    title: {
                        display: true,
                        text: '投稿本数',
                        color: '#374151',
                        font: { weight: 600 }
                    },
                    grid: { display: false },
                    ticks: {
                        stepSize: 1,
                        color: '#6b7280'
                    }
                },
                'y-views': {
                    type: 'linear',
                    position: 'left',
                    title: {
                        display: true,
                        text: '再生数',
                        color: '#374151',
                        font: { weight: 600 }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return formatNumber(value);
                        },
                        color: '#6b7280'
                    }
                }
            },
            interaction: {
                mode: 'index',
                intersect: false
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
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `総再生数: ${formatNumber(context.parsed.x)}`;
                        }
                    }
                }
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
                    '#FE2C5530',
                    '#25F4EE50',
                    '#FFD70070',
                    '#9B59B690'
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
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.raw / total) * 100).toFixed(1);
                            return `${context.label}: ${context.raw}件 (${percentage}%)`;
                        }
                    }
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
        const account = ACCOUNTS.find(a => a.id === video.accountId);
        
        // TikTokリンクボタン
        const linkButton = video.tiktok_url 
            ? `<a href="${video.tiktok_url}" target="_blank" rel="noopener noreferrer" class="tiktok-link" title="TikTokで見る">
                 <svg class="tiktok-icon" viewBox="0 0 24 24">
                   <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                 </svg>
               </a>`
            : `<div class="tiktok-link disabled">
                 <svg class="tiktok-icon" viewBox="0 0 24 24">
                   <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                 </svg>
               </div>`;
        
        // 動画セル作成
        const videoCell = createVideoCell(video);
        
        row.innerHTML = `
            <td>${startIndex + index + 1}</td>
            <td></td>
            <td style="color: ${account.color}; font-weight: 600;">
                ${video.account}
            </td>
            <td class="text-right">${formatNumber(video.views)}</td>
            <td class="text-right">${video.engagement_rate}%</td>
            <td class="text-right">${formatNumber(video.likes)}</td>
            <td class="text-right">${formatNumber(video.comments)}</td>
            <td class="text-right">${formatNumber(video.shares)}</td>
            <td>${video.posted_at}</td>
            <td class="text-center">${linkButton}</td>
        `;
        
        // 動画セルを2番目のtdに挿入
        row.cells[1].appendChild(videoCell);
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
    const startIndex = (currentPage - 1) * perPage;
    const endIndex = Math.min(startIndex + perPage, totalItems);
    const pageInfo = document.createElement('span');
    pageInfo.textContent = `${startIndex + 1}-${endIndex} / ${totalItems}件`;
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
}

// CSV出力
function exportToCSV() {
    const headers = [
        '動画ID', 'タイトル', 'アカウント', '再生数', 'エンゲージメント率', 
        'いいね数', 'コメント数', 'シェア数', '投稿日', 'TikTokURL', 'サムネイルURL'
    ];
    
    const rows = filteredVideos.map(video => [
        video.id,
        `"${video.title.replace(/"/g, '""')}"`,
        `"${video.account}"`,
        video.views,
        video.engagement_rate,
        video.likes,
        video.comments,
        video.shares,
        video.posted_at,
        video.tiktok_url || '',
        video.thumbnail_url || ''
    ]);
    
    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tiktok_videos_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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