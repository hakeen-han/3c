# 3C电子商城网站

这是一个现代化的3C电子产品商城网站，参考了优秀的3C网站设计，包含完整的前端功能。

## 功能特性

- 🏠 **首页展示** - 轮播横幅、产品分类、热门产品推荐
- 📦 **产品中心** - 产品列表、分类筛选、价格筛选、搜索功能
- 🛒 **购物车功能** - 添加商品到购物车，本地存储
- 📱 **响应式设计** - 完美适配手机、平板、电脑
- 🎨 **现代化UI** - 美观的界面设计，流畅的动画效果
- 📄 **多页面** - 首页、产品页、关于我们、联系我们

## 文件结构

```
3c_electron/
├── index.html          # 首页
├── products.html       # 产品中心页面
├── about.html          # 关于我们页面
├── contact.html        # 联系我们页面
├── css/
│   └── style.css      # 主样式文件
├── js/
│   ├── main.js        # 主要JavaScript功能
│   └── products.js    # 产品页面功能
├── data/
│   └── products.json  # 产品数据
├── scraper.py         # 网站爬虫脚本（可选）
└── README.md          # 说明文档
```

## 使用方法

### 方法一：直接打开（推荐）

1. 直接在浏览器中打开 `index.html` 文件
2. 注意：由于使用了 `fetch` API 加载 JSON 数据，建议使用本地服务器

### 方法二：使用本地服务器

#### Python 3
```bash
cd /home/ubuntu/code/3c_electron
python3 -m http.server 8000
```
然后在浏览器访问 `http://localhost:8000`

#### Node.js (需要安装 http-server)
```bash
npx http-server -p 8000
```

#### PHP
```bash
php -S localhost:8000
```

## 主要功能说明

### 1. 导航栏
- 响应式设计，移动端显示汉堡菜单
- 购物车数量实时显示
- 当前页面高亮显示

### 2. 轮播横幅
- 自动播放（5秒切换）
- 支持手动切换
- 圆点指示器

### 3. 产品展示
- 产品卡片式布局
- 支持分类筛选
- 支持价格筛选
- 支持搜索功能
- 支持排序功能
- 分页显示

### 4. 购物车
- 添加商品到购物车
- 购物车数据本地存储
- 购物车数量实时更新
- 添加成功提示

## 自定义配置

### 修改产品数据
编辑 `data/products.json` 文件，添加或修改产品信息：

```json
{
  "id": 1,
  "name": "产品名称",
  "category": "phone",
  "price": 9999,
  "description": "产品描述",
  "image": "📱",
  "featured": true
}
```

### 修改颜色主题
编辑 `css/style.css` 文件中的 CSS 变量：

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f5576c;
    /* ... */
}
```

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge
- 移动端浏览器

## 技术栈

- HTML5
- CSS3 (Grid, Flexbox, CSS Variables)
- JavaScript (ES6+)
- Font Awesome 图标
- LocalStorage API

## 注意事项

1. 由于使用了 `fetch` API 加载 JSON 数据，需要通过 HTTP 服务器访问，不能直接打开 HTML 文件
2. 购物车数据存储在浏览器的 LocalStorage 中
3. 产品图片目前使用 emoji 占位符，可以替换为实际图片 URL

## 后续开发建议

- [ ] 添加产品详情页面
- [ ] 实现完整的购物车页面
- [ ] 添加用户登录/注册功能
- [ ] 集成后端 API
- [ ] 添加支付功能
- [ ] 添加订单管理
- [ ] 添加产品评论功能
- [ ] 优化 SEO

## 许可证

本项目仅供学习和参考使用。

