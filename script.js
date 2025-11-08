/* ==============================================
   グローバル変数と定数
   ============================================== */
const SNOWFLAKE_COUNT = 50; // 降雪する雪の結晶の数
const FADE_IN_THRESHOLD = 0.1; // フェードイン開始の閾値

/* ==============================================
   降雪エフェクト
   ============================================== */
/**
 * 降雪エフェクトを生成する関数
 * 指定された数の雪の結晶をランダムな位置、サイズ、速度で生成
 */
function createSnowfall() {
    const snowflakesContainer = document.querySelector('.snowflakes');
    
    // 既存の雪の結晶をクリア
    snowflakesContainer.innerHTML = '';
    
    // 指定された数の雪の結晶を生成
    for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.textContent = '❄';
        snowflake.setAttribute('aria-hidden', 'true');
        
        // ランダムな初期位置を設定
        const startPositionX = Math.random() * 100;
        snowflake.style.left = `${startPositionX}%`;
        
        // ランダムなサイズを設定（0.5em〜1.5em）
        const size = Math.random() * 1 + 0.5;
        snowflake.style.fontSize = `${size}em`;
        
        // ランダムな落下速度を設定（10秒〜20秒）
        const duration = Math.random() * 10 + 10;
        snowflake.style.animationDuration = `${duration}s`;
        
        // ランダムな遅延時間を設定（0秒〜5秒）
        const delay = Math.random() * 5;
        snowflake.style.animationDelay = `${delay}s`;
        
        // 透明度をランダムに設定
        const opacity = Math.random() * 0.5 + 0.3;
        snowflake.style.opacity = opacity;
        
        snowflakesContainer.appendChild(snowflake);
    }
}

/* ==============================================
   スクロールフェードインアニメーション
   ============================================== */
/**
 * Intersection Observer APIを使用したフェードインアニメーション
 * 要素が画面内に入ったときに'visible'クラスを追加
 */
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    // Intersection Observerの設定
    const observerOptions = {
        root: null, // ビューポートをルートとして使用
        rootMargin: '0px',
        threshold: FADE_IN_THRESHOLD // 要素の10%が表示されたら発火
    };
    
    // オブザーバーのコールバック関数
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 要素が画面内に入ったら'visible'クラスを追加
                entry.target.classList.add('visible');
                // 一度アニメーションが実行されたら監視を解除（パフォーマンス向上）
                observer.unobserve(entry.target);
            }
        });
    };
    
    // オブザーバーを作成
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // 各要素を監視対象に追加
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

/* ==============================================
   メニューアコーディオン機能
   ============================================== */
/**
 * メニューのアコーディオン開閉機能
 */
function initMenuAccordion() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menuContent = document.querySelector('.menu-content');
    
    if (!menuToggle || !menuContent) return;
    
    menuToggle.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        
        // aria-expanded属性を切り替え
        this.setAttribute('aria-expanded', !isExpanded);
        
        // メニューコンテンツの表示/非表示を切り替え
        menuContent.classList.toggle('open');
    });
}

/* ==============================================
   スムーススクロール機能
   ============================================== */
/**
 * アンカーリンクをクリックした際のスムーススクロール
 * （将来的に内部リンクを追加する場合に備えて実装）
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // ハッシュのみのリンク（#）の場合はページトップへ
            if (targetId === '#') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ==============================================
   パフォーマンス最適化: 画像の遅延読み込み
   ============================================== */
/**
 * Intersection Observer APIを使用した画像の遅延読み込み
 * ネイティブのloading="lazy"をサポートしないブラウザ用のフォールバック
 */
function initLazyLoading() {
    // ネイティブの遅延読み込みをサポートしているかチェック
    if ('loading' in HTMLImageElement.prototype) {
        // ネイティブサポートがある場合は何もしない
        return;
    }
    
    // フォールバック実装
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

/* ==============================================
   ユーザー設定の確認: アニメーション削減
   ============================================== */
/**
 * ユーザーがアニメーション削減を設定している場合の処理
 * prefers-reduced-motionメディアクエリをJavaScriptで確認
 */
function checkReducedMotion() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        // アニメーション削減が有効な場合は降雪エフェクトを無効化
        const snowflakesContainer = document.querySelector('.snowflakes');
        if (snowflakesContainer) {
            snowflakesContainer.style.display = 'none';
        }
    }
}

/* ==============================================
   初期化処理
   ============================================== */
/**
 * DOMが完全に読み込まれた後に各機能を初期化
 */
document.addEventListener('DOMContentLoaded', () => {
    // アニメーション削減設定の確認
    checkReducedMotion();
    
    // 降雪エフェクトの生成
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!prefersReducedMotion.matches) {
        createSnowfall();
    }
    
    // スクロールアニメーションの初期化
    initScrollAnimations();
    
    // メニューアコーディオンの初期化
    initMenuAccordion();
    
    // スムーススクロールの初期化
    initSmoothScroll();
    
    // 画像の遅延読み込み初期化
    initLazyLoading();
});

/* ==============================================
   ウィンドウリサイズ時の処理
   ============================================== */
/**
 * ウィンドウサイズ変更時の処理
 * デバウンス処理で過度な再計算を防ぐ
 */
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // リサイズ時に必要な処理があればここに記述
        // 現在は特になし（CSSのメディアクエリで対応）
    }, 250);
});

/* ==============================================
   パフォーマンス監視（開発用）
   ============================================== */
/**
 * ページ読み込みパフォーマンスの測定
 * 本番環境では削除またはコメントアウト推奨
 */
window.addEventListener('load', () => {
    // Performance APIを使用してページ読み込み時間を測定
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        
        // 開発環境でのみコンソールに出力
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            console.log(`ページ読み込み時間: ${pageLoadTime}ms`);
        }
    }
});
