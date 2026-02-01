// 产品页面功能
let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 12;

// 初始化产品页面
document.addEventListener('DOMContentLoaded', async function() {
    await loadAllProducts();
    initFilters();
    displayProducts();
    initPagination();
    
    // 检查URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const productId = urlParams.get('id');
    
    if (category) {
        document.getElementById('categoryFilter').value = category;
        applyFilters();
    }
    
    if (productId) {
        // 可以在这里显示产品详情
        console.log('查看产品:', productId);
    }
});

// 加载所有产品
async function loadAllProducts() {
    try {
        const response = await fetch('data/products.json');
        allProducts = await response.json();
        filteredProducts = [...allProducts];
    } catch (error) {
        console.error('加载产品失败:', error);
    }
}

// 初始化筛选器
function initFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    if (priceFilter) {
        priceFilter.addEventListener('change', applyFilters);
    }
    if (sortFilter) {
        sortFilter.addEventListener('change', applyFilters);
    }
    if (searchBtn) {
        searchBtn.addEventListener('click', applyFilters);
    }
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                applyFilters();
            }
        });
    }
}

// 应用筛选
function applyFilters() {
    const category = document.getElementById('categoryFilter')?.value || 'all';
    const price = document.getElementById('priceFilter')?.value || 'all';
    const sort = document.getElementById('sortFilter')?.value || 'default';
    const search = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    // 筛选
    filteredProducts = allProducts.filter(product => {
        // 分类筛选
        if (category !== 'all' && product.category !== category) {
            return false;
        }
        
        // 价格筛选
        if (price !== 'all') {
            const [min, max] = price === '5000+' 
                ? [5000, Infinity]
                : price.split('-').map(Number);
            if (product.price < min || product.price > max) {
                return false;
            }
        }
        
        // 搜索筛选
        if (search && !product.name.toLowerCase().includes(search) && 
            !product.description.toLowerCase().includes(search)) {
            return false;
        }
        
        return true;
    });
    
    // 排序
    switch(sort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
            break;
        default:
            // 保持原顺序
            break;
    }
    
    currentPage = 1;
    displayProducts();
    initPagination();
}

// 显示产品
function displayProducts() {
    const container = document.getElementById('productGrid');
    if (!container) return;
    
    const start = (currentPage - 1) * productsPerPage;
    const end = start + productsPerPage;
    const pageProducts = filteredProducts.slice(start, end);
    
    if (pageProducts.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                <p style="color: #999; font-size: 1.2rem;">没有找到相关产品</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = pageProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                ${product.image || '📦'}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">¥${product.price.toLocaleString()}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> 加入购物车
                    </button>
                    <a href="products.html?id=${product.id}" class="btn-view">查看详情</a>
                </div>
            </div>
        </div>
    `).join('');
}

// 初始化分页
function initPagination() {
    const container = document.getElementById('pagination');
    if (!container) return;
    
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }
    
    let html = '';
    
    // 上一页按钮
    html += `<button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
        <i class="fas fa-chevron-left"></i>
    </button>`;
    
    // 页码按钮
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            html += `<button onclick="changePage(${i})" class="${i === currentPage ? 'active' : ''}">${i}</button>`;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            html += `<span>...</span>`;
        }
    }
    
    // 下一页按钮
    html += `<button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
        <i class="fas fa-chevron-right"></i>
    </button>`;
    
    container.innerHTML = html;
}

// 切换页面
function changePage(page) {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    displayProducts();
    initPagination();
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

