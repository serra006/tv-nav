// ===== 接口配置（在这里修改你的接口地址）=====
const apiList = [
    {
        name: '我的接口',
        url: 'https://你的接口地址.com/json.json',
        primary: true,  // 主接口会高亮显示
    },
    {
        name: '备用接口1',
        url: 'https://备用接口1地址.com/json.json',
        primary: false,
    },
    {
        name: '备用接口2',
        url: 'https://备用接口2地址.com/json.json',
        primary: false,
    },
    // 可以继续添加更多接口
    // { name: '接口名称', url: 'https://xxx.com/json.json', primary: false },
];

// ===== 渲染接口列表 =====
function renderApiGrid() {
    const grid = document.getElementById('apiGrid');
    if (!grid) return;

    grid.innerHTML = apiList.map(item => {
        const dotClass = item.primary ? 'api-dot primary' : 'api-dot';
        const badgeClass = item.primary ? 'api-badge primary' : 'api-badge';
        const badgeText = item.primary ? '主接口' : '备用';

        return `
            <div class="api-item" data-url="${item.url}" onclick="copyApi(this)">
                <div class="api-left">
                    <span class="${dotClass}"></span>
                    <span class="api-name">${item.name}</span>
                    <span class="${badgeClass}">${badgeText}</span>
                </div>
                <span class="api-url">${item.url}</span>
                <span class="api-copy-hint">点击复制</span>
            </div>
        `;
    }).join('');
}

// ===== 复制接口地址 =====
function copyApi(element) {
    const url = element.getAttribute('data-url');
    if (!url) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
            showToast();
        }).catch(() => {
            fallbackCopy(url);
        });
    } else {
        fallbackCopy(url);
    }
}

// 降级复制方案
function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        showToast();
    } catch (e) {
        // 静默失败
    }
    document.body.removeChild(textarea);
}

// 显示提示
let toastTimer = null;
function showToast() {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
    renderApiGrid();
});
