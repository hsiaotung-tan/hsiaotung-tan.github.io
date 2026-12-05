(function () {
    "use strict";

    // ==========================================
    // 1. 文章目录展开与折叠
    // ==========================================

    function initTOC() {
        const drawer = document.getElementById("drawer");

        if (!drawer) return;

        document.querySelectorAll(".toc h3").forEach(header => {
            header.addEventListener("click", () => {
                drawer.classList.toggle("hidden");
            });
        });
    }

    // ==========================================
    // 2. 视频响应式布局
    // ==========================================

    function initVideos() {
        const selector = [
            'article iframe[src*="youtube.com"]',
            'article iframe[src*="youtube-nocookie.com"]',
            'article iframe[src*="vimeo.com"]',
            'article iframe[src*="bilibili.com"]'
        ].join(",");

        document.querySelectorAll(selector).forEach(video => {
            const width = Number(video.getAttribute("width"));
            const height = Number(video.getAttribute("height"));

            const ratio = width > 0 && height > 0
                ? `${width} / ${height}`
                : "16 / 9";

            video.style.width = "100%";
            video.style.height = "auto";
            video.style.aspectRatio = ratio;
        });
    }

    // ==========================================
    // 3. 图片点击放大
    // ==========================================

    function initImagePopup() {
        const links = Array.from(
            document.querySelectorAll("a[href]")
        ).filter(link => {
            return link.classList.contains("image-popup") ||
                /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(
                    link.pathname
                );
        });

        if (!links.length) return;

        // 不支持 dialog 时保留原始图片链接行为
        if (!("HTMLDialogElement" in window)) return;

        const dialog = document.createElement("dialog");
        dialog.className = "site-lightbox";
        dialog.setAttribute("aria-label", "Image preview");

        const image = document.createElement("img");
        image.alt = "Image preview";

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.className = "site-lightbox-close";
        closeButton.textContent = "×";
        closeButton.setAttribute("aria-label", "Close image");

        dialog.append(image, closeButton);
        document.body.appendChild(dialog);

        let previousFocus = null;

        links.forEach(link => {
            link.addEventListener("click", event => {
                if (
                    event.ctrlKey ||
                    event.metaKey ||
                    event.shiftKey ||
                    event.altKey
                ) {
                    return;
                }

                event.preventDefault();

                previousFocus = link;

                image.src = link.href;
                image.alt =
                    link.querySelector("img")?.alt ||
                    link.title ||
                    "Image preview";

                dialog.showModal();
            });
        });

        closeButton.addEventListener("click", () => {
            dialog.close();
        });

        dialog.addEventListener("click", event => {
            if (event.target === dialog) {
                dialog.close();
            }
        });

        dialog.addEventListener("close", () => {
            image.removeAttribute("src");
            previousFocus?.focus();
        });
    }

    // ==========================================
    // 4. 页面初始化
    // ==========================================

    function init() {
        initTOC();
        initVideos();
        initImagePopup();
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            init,
            { once: true }
        );
    } else {
        init();
    }

})();