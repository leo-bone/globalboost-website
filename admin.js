// 后台管理系统脚本

// 导航切换
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
        }
    });
});

function showSection(section) {
    // 更新导航高亮
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-section') === section) {
            item.classList.add('active');
        }
    });

    // 显示对应内容
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    const targetSection = document.getElementById(section + '-section');
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // 更新标题
    const titles = {
        'dashboard': '仪表盘',
        'ai-article': 'AI文章生成',
        'articles': '文章管理',
        'settings': '系统设置'
    };
    document.querySelector('.page-title').textContent = titles[section] || '仪表盘';

    // 加载对应数据
    if (section === 'dashboard') loadDashboard();
    if (section === 'articles') loadArticles();
}

// 加载仪表盘数据
function loadDashboard() {
    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    document.getElementById('total-articles').textContent = articles.length;
}

// 加载文章列表
function loadArticles() {
    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    const tbody = document.getElementById('articles-table-body');

    if (articles.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#999;padding:2rem;">暂无文章</td></tr>';
        return;
    }

    tbody.innerHTML = articles.map((article, index) => `
        <tr>
            <td>${article.title}</td>
            <td>${getCategoryName(article.category)}</td>
            <td>
                <button onclick="deleteArticle(${index})" style="padding:0.5rem 1rem;background:#ef4444;color:white;border:none;border-radius:4px;cursor:pointer;">删除</button>
            </td>
        </tr>
    `).join('');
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
    return names[category] || category;
}

// AI生成文章
function generateArticle() {
    const topic = document.getElementById('ai-topic').value.trim();
    const category = document.getElementById('ai-category').value;

    if (!topic) {
        alert('请输入文章主题');
        return;
    }

    const btn = document.getElementById('generate-btn');
    btn.textContent = '⏳ 生成中...';
    btn.disabled = true;

    // 模拟AI生成
    setTimeout(() => {
        const content = generateMockContent(topic, category);
        document.getElementById('preview-content').innerHTML = content;
        document.getElementById('ai-preview').style.display = 'block';
        btn.textContent = '🤖 开始生成';
        btn.disabled = false;
    }, 2000);
}

function generateMockContent(topic, category) {
    const titles = {
        'marketing': `海外营销策略深度解析：如何突破文化障碍实现品牌全球化`,
        'kol': `KOL营销实战指南：打造有效的海外KOL合作策略`,
        'seo': `SEO优化秘籍：提升海外网站搜索引擎排名的关键技巧`
    };

    const contents = {
        'marketing': `
            <h2 style="color:#d4af37;font-size:1.5rem;margin-bottom:1rem;">${topic}</h2>
            <p style="margin-bottom:1rem;">在全球化浪潮下,中国品牌出海已经成为不可逆转的趋势。然而,文化差异、市场认知不足等问题常常成为品牌国际化的绊脚石。本文将深入探讨如何通过精准的海外营销策略,帮助品牌成功打开国际市场。</p>
            <h3 style="color:#f4d03f;font-size:1.2rem;margin:1.5rem 0 1rem;">一、市场调研：了解你的目标受众</h3>
            <p style="margin-bottom:1rem;">成功的海外营销始于深入的市场调研。品牌需要全面了解目标市场的文化背景、消费习惯、竞品情况等信息。通过数据分析工具和社交媒体洞察,我们可以精准定位目标受众,制定针对性的营销策略。</p>
            <h3 style="color:#f4d03f;font-size:1.2rem;margin:1.5rem 0 1rem;">二、本地化：超越翻译的深度适配</h3>
            <p style="margin-bottom:1rem;">本地化不仅仅是语言翻译,更是文化适配。从产品设计到营销文案,都需要考虑当地的文化习惯和审美偏好。成功的本地化能够帮助品牌在目标市场建立情感连接,提升品牌认同感。</p>
            <h3 style="color:#f4d03f;font-size:1.2rem;margin:1.5rem 0 1rem;">三、KOL合作：借助意见领袖的力量</h3>
            <p style="margin-bottom:1rem;">与当地知名KOL合作是快速提升品牌知名度的有效方式。KOL拥有忠实的粉丝群体和强大的影响力,能够为品牌带来可观的流量和转化。在选择KOL时,需要考虑其粉丝画像与品牌目标受众的匹配度。</p>
            <p style="margin-top:1.5rem;">品牌出海是一场持久战,需要耐心和策略。通过市场调研、本地化和KOL营销的组合拳,中国品牌完全有能力在国际舞台上大放异彩。</p>
        `,
        'kol': `
            <h2 style="color:#d4af37;font-size:1.5rem;margin-bottom:1rem;">${topic}</h2>
            <p style="margin-bottom:1rem;">在数字营销时代,KOL(关键意见领袖)已经成为品牌推广的重要力量。通过与KOL合作,品牌可以快速触达目标受众,建立信任关系,提升品牌知名度。本文将分享KOL营销的实战技巧。</p>
            <h3 style="color:#f4d03f;font-size:1.2rem;margin:1.5rem 0 1rem;">一、如何选择合适的KOL</h3>
            <p style="margin-bottom:1rem;">选择KOL时,首先要考虑其粉丝群体是否与品牌目标受众匹配。其次,要评估KOL的内容质量和影响力,避免选择粉丝造假或口碑不佳的KOL。最后,还要考虑KOL的合作费用和ROI预期。</p>
            <h3 style="color:#f4d03f;font-size:1.2rem;margin:1.5rem 0 1rem;">二、制定有效的合作策略</h3>
            <p style="margin-bottom:1rem;">与KOL合作需要有明确的策略和目标。是提升品牌知名度,还是促进销售转化?不同的目标需要不同的合作形式和内容创意。同时,要给予KOL足够的创作自由度,让其用自己的方式自然地介绍产品。</p>
            <h3 style="color:#f4d03f;font-size:1.2rem;margin:1.5rem 0 1rem;">三、效果追踪与优化</h3>
            <p style="margin-bottom:1rem;">合作结束后,需要全面追踪KOL推广的效果,包括曝光量、互动率、转化率等指标。通过数据分析,评估合作ROI,为未来的KOL合作提供参考依据。</p>
        `,
        'seo': `
            <h2 style="color:#d4af37;font-size:1.5rem;margin-bottom:1rem;">${topic}</h2>
            <p style="margin-bottom:1rem;">搜索引擎优化(SEO)是提升网站自然流量和品牌曝光的重要手段。通过优化网站结构和内容,可以让网站在搜索引擎结果中获得更高的排名,吸引更多目标用户。本文将分享SEO优化的关键技巧。</p>
            <h3 style="color:#f4d03f;font-size:1.2rem;margin:1.5rem 0 1rem;">一、关键词研究</h3>
            <p style="margin-bottom:1rem;">关键词研究是SEO的基础。通过分析目标受众的搜索习惯和竞争程度,选择合适的关键词进行优化。建议结合长尾关键词,更容易获得排名。同时,要定期监控关键词表现,及时调整策略。</p>
            <h3 style="color:#f4d03f;font-size:1.2rem;margin:1.5rem 0 1rem;">二、内容优化</h3>
            <p style="margin-bottom:1rem;">高质量的内容是SEO成功的关键。网站内容需要有价值、原创、符合用户需求。同时,要在标题、描述、正文等位置合理布局关键词,但要避免关键词堆砌。图片alt标签、内部链接等细节也需要注意。</p>
            <h3 style="color:#f4d03f;font-size:1.2rem;margin:1.5rem 0 1rem;">三、技术优化</h3>
            <p style="margin-bottom:1rem;">网站的技术表现也影响SEO效果。确保网站加载速度快、移动端友好、URL结构清晰。使用结构化数据帮助搜索引擎更好地理解网站内容。定期检查404错误、重定向等问题,保持网站健康。</p>
        `
    };

    return contents[category] || contents['marketing'];
}

// 重新生成
function regenerateArticle() {
    generateArticle();
}

// 发布文章
function publishArticle() {
    const topic = document.getElementById('ai-topic').value.trim();
    const category = document.getElementById('ai-category').value;
    const content = document.getElementById('preview-content').innerHTML;

    if (!topic || !content) {
        alert('请先生成文章内容');
        return;
    }

    const articles = JSON.parse(localStorage.getItem('articles') || '[]');
    const newArticle = {
        id: Date.now(),
        title: topic,
        category: category,
        content: content,
        date: new Date().toISOString(),
        status: 'published'
    };

    articles.unshift(newArticle);
    localStorage.setItem('articles', JSON.stringify(articles));

    alert('文章发布成功!');

    // 清空表单
    document.getElementById('ai-topic').value = '';
    document.getElementById('preview-content').innerHTML = '';
    document.getElementById('ai-preview').style.display = 'none';

    // 刷新数据
    loadDashboard();
}

// 删除文章
function deleteArticle(index) {
    if (confirm('确定要删除这篇文章吗?')) {
        const articles = JSON.parse(localStorage.getItem('articles') || '[]');
        articles.splice(index, 1);
        localStorage.setItem('articles', JSON.stringify(articles));
        loadArticles();
        loadDashboard();
    }
}

// 页面加载
window.addEventListener('DOMContentLoaded', () => {
    loadDashboard();
    loadArticles();
});
