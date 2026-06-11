# H5 唤醒 APP 项目

## 项目简介

本项目是一个用于通过 H5 页面唤起移动端 APP 的解决方案，支持多种唤起方式（URL Scheme、Intent、Universal Link）。

## 目录结构

```
/workspace
├── WebContent/                 # Web 应用根目录
│   ├── css/                    # 样式文件
│   │   └── style.css          # 全局样式
│   ├── js/                     # JavaScript 文件
│   │   ├── index.umd.js       # CallApp 库
│   │   ├── jquery-3.0.0.min.js # jQuery 库
│   │   └── utils.js           # 工具函数库
│   ├── img/                    # 图片资源
│   ├── WEB-INF/                # Java Web 配置
│   │   └── web.xml            # Web 应用描述符
│   ├── META-INF/               # 元数据
│   ├── index.html             # 首页
│   ├── index2.html            # 备用首页
│   ├── h5.html                # H5 唤醒页面
│   ├── haling.html            # 哈灵游戏页面
│   └── 蚂蚁森林.html           # 蚂蚁森林唤示例
├── H5/                         # H5 资源
├── .classpath                  # Eclipse 类路径配置
├── .project                    # Eclipse 项目配置
└── README.md                   # 项目说明文档
```

## 功能特性

### 1. 多平台支持
- Android: 支持 URL Scheme 和 Intent 唤起
- iOS: 支持 URL Scheme 和 Universal Link

### 2. 浏览器兼容
- 微信浏览器：提供引导在默认浏览器打开的提示
- 普通浏览器：直接尝试唤起 APP

### 3. 主要页面

#### index.html - 首页
提供导航入口，可跳转到不同的唤醒示例页面。

#### 蚂蚁森林.html - 蚂蚁森林示例
演示如何唤起支付宝蚂蚁森林小程序。

#### h5.html - 通用 H5 唤醒页面
支持通过 URL 参数传递 scheme 和 roomId，动态唤起指定 APP。

#### index2.html - 备用首页
提供另一种风格的首页设计。

## 使用方法

### 本地开发

1. 将项目部署到 Tomcat 或其他 Java Web 服务器
2. 访问 `http://localhost:8080/H5/`

### URL 参数说明

对于 `h5.html` 页面，支持以下 URL 参数：

- `scheme`: APP 的 URL Scheme 协议名
- `roomId`: 房间 ID（可选）

示例：
```
http://localhost:8080/H5/h5.html?scheme=yuxing&roomId=12345
```

## 技术栈

- HTML5
- CSS3
- JavaScript (ES6+)
- jQuery 3.0.0
- callapp-lib (CallApp 库)

## 核心 API

### CallApp 配置选项

```javascript
const option = {
    scheme: {
        protocol: 'your-protocol'  // URL Scheme 协议
    },
    intent: {
        package: 'com.example.app',  // Android 包名
        scheme: 'your-scheme',       // Scheme
    },
    fallback: 'https://fallback-url.com',  // 唤醒失败时的回退 URL
    appstore: 'https://appstore-url.com',  // 应用商店地址
    timeout: 2000,  // 超时时间（毫秒）
};

const lib = new CallApp(option);

// 唤起 APP
lib.open({
    path: 'your-path?param=value',
});
```

### 工具函数

项目提供了 `utils.js` 工具库，包含以下常用函数：

- `getUrlParam(name)`: 获取 URL 参数
- `isWeChat()`: 检测是否为微信浏览器
- `isAndroid()`: 检测是否为 Android 设备
- `isIOS()`: 检测是否为 iOS 设备
- `getIOSVersion()`: 获取 iOS 版本号
- `showWeChatCover(elementId)`: 显示微信遮罩层
- `hideWeChatCover(elementId)`: 隐藏微信遮罩层
- `createHiddenIframe(src)`: 创建隐藏的 iframe
- `log(message, ...args)`: 条件日志输出

## 注意事项

1. **iOS 限制**: iOS 11+ 对 URL Scheme 有严格限制，建议使用 Universal Link
2. **微信环境**: 微信内无法直接唤起第三方 APP，需要引导用户在浏览器中打开
3. **Android 兼容性**: 不同 Android 浏览器对 Intent 的支持可能有所不同
4. **HTTPS**: 生产环境建议使用 HTTPS 协议

## 开发规范

### 代码风格

- 使用 ES6+ 语法
- 遵循语义化 HTML 原则
- CSS 采用 BEM 命名规范
- JavaScript 使用模块化组织

### 文件命名

- HTML/CSS/JS 文件使用小写字母
- 多个单词使用连字符分隔（kebab-case）
- 避免使用中文文件名（除特殊需求外）

## 更新日志

### v2.0.0 (当前版本)
- 重构所有 HTML 页面，使用语义化标签
- 提取公共样式到独立的 CSS 文件
- 创建工具函数库 utils.js
- 优化代码结构和可读性
- 添加完善的注释和文档

## 许可证

MIT License
