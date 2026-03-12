// 主页交互脚本

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#contact' || href === '#services' || href === '#kol' || href === '#about' || href === '#blog') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// 导航栏滚动效果
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 4px 30px rgba(212, 175, 55, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// 联系表单处理
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('感谢您的咨询!我们会尽快与您联系。');
        contactForm.reset();
    });
}

// 加载文章数据
function loadArticles() {
    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    const container = document.getElementById('blog-container');

    if (articles.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#999;padding:2rem;">暂无文章</p>';
        return;
    }

    container.innerHTML = articles.map(article => `
        <div class="blog-card">
            <div class="blog-image">${getCategoryEmoji(article.category)}</div>
            <div class="blog-content">
                <span class="blog-category">${getCategoryName(article.category)}</span>
                <h3 class="blog-title">${article.title}</h3>
                <p class="blog-excerpt">${article.excerpt || article.content.substring(0, 100)}...</p>
                <div class="blog-meta">
                    <span>${new Date(article.date).toLocaleDateString()}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryEmoji(category) {
    const emojis = {
        'marketing': '📈',
        'kol': '👥',
        'social': '💬',
        'seo': '🔍',
        'case': '💼',
        'trend': '📊'
    };
    return emojis[category] || '📝';
}

function getCategoryName(category) {
    const names = {
        'marketing': '海外营销',
        'kol': 'KOL营销',
        'social': '社交媒体',
        'seo': 'SEO优化',
        'case': '案例分析',
        'trend': '行业趋势'
    };
    return names[category] || '文章';
}

// 页面加载时获取文章
window.addEventListener('DOMContentLoaded', loadArticles);
