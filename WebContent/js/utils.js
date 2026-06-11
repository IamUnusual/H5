/**
 * 通用工具函数库
 */

// 获取 URL 参数
function getUrlParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// 检测是否为微信浏览器
function isWeChat() {
    const ua = window.navigator.userAgent.toLowerCase();
    return ua.match(/micromessenger/i) === 'micromessenger';
}

// 检测是否为 Android 设备
function isAndroid() {
    const ua = window.navigator.userAgent.toLowerCase();
    return /android/i.test(ua);
}

// 检测是否为 iOS 设备
function isIOS() {
    const ua = window.navigator.userAgent.toLowerCase();
    return /iphone|ipad|ipod/i.test(ua);
}

// 获取 iOS 版本号
function getIOSVersion() {
    const version = navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/);
    return version ? parseInt(version[1], 10) : 0;
}

// 显示微信遮罩层
function showWeChatCover(elementId) {
    const cover = document.getElementById(elementId);
    if (cover) {
        cover.style.display = 'block';
    }
}

// 隐藏微信遮罩层
function hideWeChatCover(elementId) {
    const cover = document.getElementById(elementId);
    if (cover) {
        cover.style.display = 'none';
    }
}

// 创建隐藏的 iframe 用于唤起 APP
function createHiddenIframe(src) {
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.style.display = 'none';
    document.body.appendChild(iframe);
    return iframe;
}

// 移除 iframe
function removeIframe(iframe) {
    if (iframe && iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
    }
}

// 延迟执行函数
function delayExecute(fn, milliseconds) {
    return setTimeout(fn, milliseconds);
}

// 清除定时器
function clearTimer(timerId) {
    if (timerId) {
        clearTimeout(timerId);
    }
}

// 日志输出（生产环境可禁用）
function log(message, ...args) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log(message, ...args);
    }
}

// 页面跳转
function redirect(url) {
    window.location.href = url;
}

// 新窗口打开
function openInNewWindow(url) {
    window.open(url, '_blank');
}
