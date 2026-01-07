# TikTok Video Analytics Dashboard v3.0

TikTok動画のパフォーマンス分析とモニタリングのための包括的なダッシュボードです。

## ✨ 主要機能

### 📊 データ可視化
- **日次パフォーマンス複合グラフ**: 投稿数（積み上げ棒グラフ）と総再生数（折れ線グラフ）
- **アカウント別累計パフォーマンス**: 横棒グラフで再生数を比較
- **エンゲージメント率分布**: ドーナツチャートで分析

### 🎯 分析機能
- **複数アカウント管理**: 4つのアカウントを統合管理
- **期間フィルタリング**: 7日/30日/全期間での分析
- **リアルタイム統計**: 総再生数、投稿数、エンゲージメント率、アクティブアカウント数

### 🖼️ サムネイル機能 (v3.0新機能)
- **動画サムネイル表示**: 各動画に48x64pxのサムネイル
- **ホバープレビュー**: マウスオーバーで180x240pxに拡大表示
- **エラーハンドリング**: 画像読み込み失敗時のプレースホルダー表示

### 📱 ユーザビリティ
- **レスポンシブデザイン**: デスクトップ/タブレット/モバイル対応
- **TikTokリンク**: 各動画に直接TikTokページへのリンク
- **CSV出力**: 分析データのエクスポート機能
- **ソート機能**: テーブルヘッダークリックでソート

## 🚀 クイックスタート

### 最新版を使用する場合
```bash
# リポジトリをクローン
git clone https://github.com/sushishit/tiktok-dashboard.git
cd tiktok-dashboard

# ブラウザでv3.0を開く
open tiktok-dashboard-v3.html
```

### 直接ダウンロードする場合
1. `tiktok-dashboard-v3.html` をダウンロード
2. ブラウザで開く
3. すぐに使用開始可能

## 📁 ファイル構成

```
tiktok-dashboard/
├── README.md
├── tiktok-dashboard-v3.html      # 最新版 (推奨)
├── tiktok-dashboard-v3.css
├── tiktok-dashboard-v3.js
├── tiktok-dashboard-v2.html      # v2.0
├── tiktok-dashboard-v2.css
├── tiktok-dashboard-v2.js
├── tiktok-dashboard.html         # v1.0
├── tiktok-dashboard.css
└── tiktok-dashboard.js
```

## 🔧 技術仕様

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Charts**: Chart.js v3.x
- **Design**: CSS Grid, Flexbox
- **Mock Data**: Picsum Photos API
- **Browser Support**: Chrome, Firefox, Safari, Edge

## 📈 バージョン履歴

### v3.0 (2025-01-07) - 最新版
- ✅ **サムネイル機能**: 動画テーブルにサムネイル表示
- ✅ **ホバープレビュー**: マウスオーバーでの拡大表示
- ✅ **エラーハンドリング**: 画像読み込み失敗時の対応
- ✅ **レスポンシブ改善**: モバイル表示の最適化

### v2.0
- 🔗 **TikTokリンク機能**: 各動画への直接リンク
- 📊 **複合グラフ**: 投稿数と再生数を1つのグラフに統合
- 🎨 **レイアウト改善**: メインチャートセクションの追加

### v1.0
- 📊 **基本ダッシュボード**: データ可視化とフィルタリング
- 📋 **テーブル機能**: ソート、ページネーション
- 📤 **CSV出力**: データエクスポート

## 🎨 デザインシステム

- **Primary Color**: #FE2C55 (TikTokレッド)
- **Secondary Color**: #25F4EE (TikTokシアン)
- **Font**: システムフォント (-apple-system, BlinkMacSystemFont)
- **Grid**: CSS Grid + Flexbox

## 💡 使用方法

### フィルター操作
1. **期間選択**: 開始日と終了日を設定
2. **アカウント選択**: 分析対象のアカウントを選択
3. **フィルター適用**: ボタンをクリックしてデータを更新

### チャート操作
- **期間切り替え**: 7日/30日/全期間ボタンをクリック
- **ツールチップ**: グラフにマウスオーバーで詳細表示
- **レジェンド**: クリックでデータ系列の表示/非表示

### テーブル操作
- **ソート**: 列ヘッダーをクリック
- **ページネーション**: 下部のページ番号をクリック
- **表示件数**: 10/20/50件から選択
- **CSV出力**: 右上のCSVボタンをクリック

### サムネイル操作
- **基本表示**: 48x64pxで動画タイトル横に表示
- **ホバープレビュー**: サムネイルにマウスオーバーで拡大
- **エラー表示**: 読み込み失敗時は動画アイコンを表示

## 📊 モックデータ

リアルなTikTok分析体験のため、以下のサンプルデータを使用：

### アカウント設定
- **さや姉@美容**: 美容系コンテンツ (50万〜200万再生)
- **ゆあ💕**: ライフスタイル系 (10万〜80万再生)
- **頑張るジャンヌダルク🚨**: 社会問題系 (5万〜50万再生)
- **Unknown**: テスト用アカウント (1万〜10万再生)

### データ範囲
- **期間**: 2024年12月1日 〜 2025年1月7日
- **動画数**: 約150本（アカウントごとに投稿頻度が異なる）
- **サムネイル**: Picsum Photos APIで生成

## 🔧 カスタマイズ

### データソースの変更
`generateMockData()` 関数を編集してリアルデータを接続：

```javascript
// 実際のAPIエンドポイントに変更
async function fetchRealData() {
    const response = await fetch('/api/tiktok-analytics');
    return await response.json();
}
```

### アカウント設定の変更
`ACCOUNTS` 配列を編集：

```javascript
const ACCOUNTS = [
    { id: 1, name: 'あなたのアカウント名', color: '#FF6B6B', username: 'your_username' }
];
```

### カラーテーマの変更
CSS variables で簡単にカスタマイズ：

```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
}
```

## 🌐 ライブデモ

- **GitHub Pages**: https://sushishit.github.io/tiktok-dashboard/tiktok-dashboard-v3.html
- **リポジトリ**: https://github.com/sushishit/tiktok-dashboard

## 📄 ライセンス

MIT License

## 🤝 貢献

プルリクエストやイシューの報告を歓迎します！

---

🚀 **Generated with [Claude Code](https://claude.ai/code)**

**Co-Authored-By: Claude <noreply@anthropic.com>**