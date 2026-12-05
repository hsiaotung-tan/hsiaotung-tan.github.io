(function () {
    "use strict";

    // 防止重复初始化
    if (window.__analyticsInitialized) {
        return;
    }

    // 读取统计配置
    const configElement = document.getElementById("analytics-config");

    if (!configElement) {
        return;
    }

    let config;

    try {
        config = JSON.parse(configElement.textContent);
    } catch (error) {
        console.warn("[Analytics] Invalid configuration:", error);
        return;
    }

    if (!config.enabled) {
        return;
    }

    window.__analyticsInitialized = true;

    // 通用异步脚本加载函数
    function loadScript(src, attributes = {}) {
        const script = document.createElement("script");

        script.src = src;
        script.async = true;

        Object.keys(attributes).forEach(function (key) {
            script.setAttribute(key, attributes[key]);
        });

        script.onerror = function () {
            console.warn("[Analytics] Failed to load:", src);
        };

        document.head.appendChild(script);

        return script;
    }

    // Counter.dev
    function initCounter() {
        const counter = config.counter;

        if (!counter || !counter.enabled || !counter.id) {
            return;
        }

        loadScript(
            "https://cdn.counter.dev/script.js",
            {
                "data-id": counter.id,
                "data-utcoffset": counter.utcoffset ?? 8
            }
        );
    }

    // Google Analytics 4
    function initGoogleAnalytics() {
        const ga = config.google_analytics;

        if (!ga || !ga.enabled || !ga.id) {
            return;
        }

        window.dataLayer = window.dataLayer || [];

        window.gtag = window.gtag || function () {
            window.dataLayer.push(arguments);
        };

        window.gtag("js", new Date());
        window.gtag("config", ga.id);

        loadScript(
            "https://www.googletagmanager.com/gtag/js?id=" +
            encodeURIComponent(ga.id)
        );
    }

    // Google Tag Manager
    function initGoogleTagManager() {
        const gtm = config.google_tag_manager;

        if (!gtm || !gtm.enabled || !gtm.id) {
            return;
        }

        window.dataLayer = window.dataLayer || [];

        window.dataLayer.push({
            "gtm.start": Date.now(),
            event: "gtm.js"
        });

        loadScript(
            "https://www.googletagmanager.com/gtm.js?id=" +
            encodeURIComponent(gtm.id)
        );
    }

    // 初始化所有已启用的统计服务
    function initAnalytics() {
        initCounter();
        initGoogleAnalytics();
        initGoogleTagManager();
    }

    // 延迟加载统计脚本
    function scheduleAnalytics() {
        const delay = Math.max(
            0,
            Number(config.delay) || 0
        );

        setTimeout(initAnalytics, delay);
    }

    // 等待页面完全加载
    if (document.readyState === "complete") {
        scheduleAnalytics();
    } else {
        window.addEventListener(
            "load",
            scheduleAnalytics,
            { once: true }
        );
    }

})();