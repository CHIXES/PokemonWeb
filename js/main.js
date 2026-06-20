// ==================== 宝可梦数据 ====================
const pokemonData = {
    1: { id:1, name:"妙蛙种子", nationalNo:"0001", category:"种子宝可梦", type:"草/毒", height:"0.7 m", weight:"6.9 kg", desc:"背上有一颗种子，会随着成长而变大。", imgFile:"bulbasaur.png", color:"#78C850", abilities:["茂盛","叶绿素（隐藏）"], genderRatio:{ male:87.5, female:12.5 }, stats:{ hp:45, attack:49, defense:49, spAttack:65, spDefense:65, speed:45 }, evolution:{ next:2, prev:null } },
    2: { id:2, name:"妙蛙草", nationalNo:"0002", category:"种子宝可梦", type:"草/毒", height:"1.0 m", weight:"13.0 kg", desc:"背上的花苞开始散发出香味。", imgFile:"ivysaur.png", color:"#78C850", abilities:["茂盛","叶绿素（隐藏）"], genderRatio:{ male:87.5, female:12.5 }, stats:{ hp:60, attack:62, defense:63, spAttack:80, spDefense:80, speed:60 }, evolution:{ next:3, prev:1 } },
    3: { id:3, name:"妙蛙花", nationalNo:"0003", category:"种子宝可梦", type:"草/毒", height:"2.0 m", weight:"100.0 kg", desc:"背上的花朵能吸收阳光。", imgFile:"venusaur.png", color:"#78C850", abilities:["茂盛","叶绿素（隐藏）"], genderRatio:{ male:87.5, female:12.5 }, stats:{ hp:80, attack:82, defense:83, spAttack:100, spDefense:100, speed:80 }, evolution:{ next:null, prev:2 } },
    4: { id:4, name:"小火龙", nationalNo:"0004", category:"蜥蜴宝可梦", type:"火", height:"0.6 m", weight:"8.5 kg", desc:"尾巴上的火焰代表它的生命。", imgFile:"charmander.png", color:"#F08030", abilities:["猛火","太阳之力（隐藏）"], genderRatio:{ male:87.5, female:12.5 }, stats:{ hp:39, attack:52, defense:43, spAttack:60, spDefense:50, speed:65 }, evolution:{ next:5, prev:null } },
    5: { id:5, name:"火恐龙", nationalNo:"0005", category:"火焰宝可梦", type:"火", height:"1.1 m", weight:"19.0 kg", desc:"会用锋利的爪子无情地攻击对手。", imgFile:"charmeleon.png", color:"#F08030", abilities:["猛火","太阳之力（隐藏）"], genderRatio:{ male:87.5, female:12.5 }, stats:{ hp:58, attack:64, defense:58, spAttack:80, spDefense:65, speed:80 }, evolution:{ next:6, prev:4 } },
    6: { id:6, name:"喷火龙", nationalNo:"0006", category:"火焰宝可梦", type:"火/飞行", height:"1.7 m", weight:"90.5 kg", desc:"能够飞上千米高空，喷出火焰。", imgFile:"charizard.png", color:"#F08030", abilities:["猛火","太阳之力（隐藏）"], genderRatio:{ male:87.5, female:12.5 }, stats:{ hp:78, attack:84, defense:78, spAttack:109, spDefense:85, speed:100 }, evolution:{ next:null, prev:5 } },
    7: { id:7, name:"杰尼龟", nationalNo:"0007", category:"小龟宝可梦", type:"水", height:"0.5 m", weight:"9.0 kg", desc:"会缩进壳里保护自己。", imgFile:"squirtle.png", color:"#6890F0", abilities:["激流","雨盘（隐藏）"], genderRatio:{ male:87.5, female:12.5 }, stats:{ hp:44, attack:48, defense:65, spAttack:50, spDefense:64, speed:43 }, evolution:{ next:8, prev:null } },
    8: { id:8, name:"卡咪龟", nationalNo:"0008", category:"龟甲宝可梦", type:"水", height:"1.0 m", weight:"22.5 kg", desc:"长满绒毛的尾巴十分受欢迎。", imgFile:"wartortle.png", color:"#6890F0", abilities:["激流","雨盘（隐藏）"], genderRatio:{ male:87.5, female:12.5 }, stats:{ hp:59, attack:63, defense:80, spAttack:65, spDefense:80, speed:58 }, evolution:{ next:9, prev:7 } },
    9: { id:9, name:"水箭龟", nationalNo:"0009", category:"甲壳宝可梦", type:"水", height:"1.6 m", weight:"85.5 kg", desc:"甲壳上的水炮威力惊人。", imgFile:"blastoise.png", color:"#6890F0", abilities:["激流","雨盘（隐藏）"], genderRatio:{ male:87.5, female:12.5 }, stats:{ hp:79, attack:83, defense:100, spAttack:85, spDefense:105, speed:78 }, evolution:{ next:null, prev:8 } },
    10: { id:10, name:"皮丘", nationalNo:"0172", category:"小鼠宝可梦", type:"电", height:"0.3 m", weight:"2.0 kg", desc:"脸颊的电力袋还很小，遇到危险时会放出微弱的电流。", imgFile:"pichu.png", color:"#F8D030", abilities:["静电","避雷针（隐藏）"], genderRatio:{ male:50, female:50 }, stats:{ hp:20, attack:40, defense:15, spAttack:35, spDefense:35, speed:60 }, evolution:{ next:11, prev:null } },
    11: { id:11, name:"皮卡丘", nationalNo:"0025", category:"鼠宝可梦", type:"电", height:"0.4 m", weight:"6.0 kg", desc:"脸颊两侧有电囊，会放电。", imgFile:"pikachu.png", color:"#F8D030", abilities:["静电","避雷针（隐藏）"], genderRatio:{ male:50, female:50 }, stats:{ hp:35, attack:55, defense:40, spAttack:50, spDefense:50, speed:90 }, evolution:{ next:12, prev:10 } },
    12: { id:12, name:"雷丘", nationalNo:"0026", category:"鼠宝可梦", type:"电", height:"0.8 m", weight:"30.0 kg", desc:"尾巴能够接地，释放电力。", imgFile:"raichu.png", color:"#F8D030", abilities:["静电","避雷针（隐藏）"], genderRatio:{ male:50, female:50 }, stats:{ hp:60, attack:90, defense:55, spAttack:90, spDefense:80, speed:110 }, evolution:{ next:null, prev:11 } },
    13: { id:13, name:"超梦", nationalNo:"0150", category:"基因宝可梦", type:"超能力", height:"2.0 m", weight:"122.0 kg", desc:"由基因工程创造的传说宝可梦。", imgFile:"mewtwo.png", color:"#F85888", abilities:["压迫感","紧张感（隐藏）"], genderRatio:{ male:0, female:0 }, stats:{ hp:106, attack:110, defense:90, spAttack:154, spDefense:90, speed:130 }, evolution:{ next:null, prev:null } }
};

function getPokemonById(id) { return pokemonData[id] || null; }

// ==================== 动态轮播 ====================
function initCarousel() {
    const slidesContainer = document.querySelector('.carousel-slides');
    const dotsContainer = document.querySelector('.carousel-dots');
    if (!slidesContainer) return;
    const finalPokemons = Object.values(pokemonData).filter(p => p.evolution.next === null);
    finalPokemons.sort((a,b) => a.id - b.id);
    slidesContainer.innerHTML = '';
    dotsContainer.innerHTML = '';
    finalPokemons.forEach((p, index) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        if (index === 0) slide.classList.add('active');
        slide.innerHTML = `<div class="slide-bg" style="background: ${p.color}; display:flex; flex-direction:column; align-items:center; justify-content:center;">
            <img src="img/${p.imgFile}" alt="${p.name}" style="width:200px; height:200px; object-fit:contain; filter:drop-shadow(2px 2px 8px rgba(0,0,0,0.3));">
            <span style="font-size:32px; margin-top:10px;">${p.name}</span>
            <span style="font-size:16px;">最终进化型</span>
        </div>`;
        slide.addEventListener('click', () => { window.location.href = `pokemon.html?id=${p.id}`; });
        slidesContainer.appendChild(slide);
        const dot = document.createElement('span');
        dot.className = 'dot';
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', (function(i) { return function() { showSlide(i); startAuto(); }; })(index));
        dotsContainer.appendChild(dot);
    });
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prev = document.querySelector('.prev');
    const next = document.querySelector('.next');
    let current = 0, interval;
    function showSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        current = index;
    }
    function nextSlide() { showSlide(current + 1); }
    function prevSlide() { showSlide(current - 1); }
    function startAuto() { if (interval) clearInterval(interval); interval = setInterval(nextSlide, 4000); }
    if (prev) prev.addEventListener('click', () => { prevSlide(); startAuto(); });
    if (next) next.addEventListener('click', () => { nextSlide(); startAuto(); });
    startAuto();
    window.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') { prevSlide(); startAuto(); }
        else if (e.key === 'ArrowRight') { nextSlide(); startAuto(); }
    });
}

// ==================== 卡片渲染（宝可梦 + 属性标签） ====================
function renderPokemonCards() {
    const container = document.getElementById('pokemonGrid');
    if (!container) return;
    let cards = '';
    // 按 id 排序显示
    const sortedIds = Object.keys(pokemonData).sort((a,b) => a - b);
    for (let id of sortedIds) {
        const p = pokemonData[id];
        const typeColors = {
            '草': '#78C850', '毒': '#A040A0', '火': '#F08030', '水': '#6890F0',
            '电': '#F8D030', '超能力': '#F85888', '飞行': '#A890F0', '一般': '#A8A878'
        };
        const types = p.type.split('/').map(t => t.trim());
        let typeTags = types.map(t => 
            `<span style="background:${typeColors[t] || '#999'}; color:#fff; padding:2px 8px; border-radius:12px; font-size:12px; margin:0 2px;">${t}</span>`
        ).join('');

        cards += `
            <div class="pokemon-card" data-name="${p.name.toLowerCase()}" onclick="location.href='pokemon.html?id=${id}'">
                <div class="card-avatar">
                    <img src="img/${p.imgFile}" alt="${p.name}" style="width:100%; height:100%; object-fit:contain;">
                </div>
                <h3>${p.name}</h3>
                <div style="margin:5px 0;">${typeTags}</div>
            </div>
        `;
    }
    container.innerHTML = cards;
}

// ==================== 搜索过滤 ====================
function initSearchFilter() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    searchInput.addEventListener('input', function(e) {
        const keyword = e.target.value.trim().toLowerCase();
        const cards = document.querySelectorAll('#pokemonGrid .pokemon-card');
        cards.forEach(card => {
            const name = card.getAttribute('data-name');
            if (name && name.includes(keyword)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// ==================== 详情页渲染 ====================
function renderPokemonDetail() {
    const container = document.getElementById('detailContent');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    let id = urlParams.get('id');
    if (!id) { container.innerHTML = '<p>未找到宝可梦。</p>'; return; }
    id = parseInt(id);
    const p = getPokemonById(id);
    if (!p) { container.innerHTML = '<p>宝可梦不存在。</p>'; return; }

    let genderHtml = (p.genderRatio.male===0 && p.genderRatio.female===0) ? '无性别' : `♂ 雄性 ${p.genderRatio.male}% &nbsp;|&nbsp; ♀ 雌性 ${p.genderRatio.female}%`;
    const statNames = { hp:'HP', attack:'攻击', defense:'防御', spAttack:'特攻', spDefense:'特防', speed:'速度' };
    let statsHtml = '';
    for (let [key, label] of Object.entries(statNames)) {
        let value = p.stats[key];
        let percent = (value / 200) * 100;
        statsHtml += `<div class="stat-bar"><div class="stat-name">${label}</div><div class="stat-bar-bg"><div class="stat-bar-fill" style="width: ${percent}%;">${value}</div></div><div class="stat-value">${value}</div></div>`;
    }
    let evolutionHtml = '<div style="margin:15px 0;"><strong>进化链：</strong><br>';
    if (p.evolution.prev) {
        let prevP = getPokemonById(p.evolution.prev);
        if (prevP) evolutionHtml += `<a href="pokemon.html?id=${p.evolution.prev}" class="evolution-link">← ${prevP.name}</a>`;
    }
    if (p.evolution.next) {
        let nextP = getPokemonById(p.evolution.next);
        if (nextP) evolutionHtml += `<a href="pokemon.html?id=${p.evolution.next}" class="evolution-link">${nextP.name} →</a>`;
    }
    if (!p.evolution.prev && !p.evolution.next) evolutionHtml += '无进化形态';
    evolutionHtml += '</div>';
    const abilitiesHtml = p.abilities.join(' / ');

    const totalPokemon = Object.keys(pokemonData).length;

    const html = `
        <div class="detail-container">
            <div class="detail-image">
                <img id="pokemonImg" src="img/${p.imgFile}" alt="${p.name}" style="width:300px; height:300px; object-fit:contain; background: ${p.color}20; border-radius:50%; padding:20px;">
                <div style="margin-top:10px; display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span style="background:#e33535; color:white; padding:4px 12px; border-radius:20px;">全国图鉴 No.${p.nationalNo}</span>
                    <button id="shinyToggleBtn" style="background:#F8D030; color:#333; padding:4px 14px; border:none; border-radius:20px; cursor:pointer; font-weight:bold; box-shadow:0 2px 4px rgba(0,0,0,0.2);">
                        ✨ 闪光形态
                    </button>
                    <span style="font-size:12px; color:#999;">点击切换稀有配色</span>
                </div>
            </div>
            <div class="detail-info">
                <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    <h2 style="margin:0;">${p.name}</h2>
                    <button id="playCryBtn" style="background:none; border:none; font-size:28px; cursor:pointer; padding:0 5px; line-height:1;" title="播放宝可梦叫声">🔊</button>
                </div>
                <table class="info-table">
                    <tr><th>属性</th><td>${p.type}</td></tr>
                    <tr><th>分类</th><td>${p.category}</td></tr>
                    <tr><th>身高</th><td>${p.height}</td></tr>
                    <tr><th>体重</th><td>${p.weight}</td></tr>
                    <tr><th>特性</th><td>${abilitiesHtml}</td></tr>
                    <tr><th>性别比例</th><td>${genderHtml}</td></tr>
                    <tr><th>描述</th><td>${p.desc}</td></tr>
                </table>
                <h3>种族值</h3>
                ${statsHtml}
                ${evolutionHtml}
                
                <div style="margin:20px 0; display:flex; gap:15px; flex-wrap:wrap;">
                    <button onclick="window.location.href='index.html'" style="background:#2c2c2c; padding:8px 16px; border:none; border-radius:4px; color:#fff; cursor:pointer;">🏠 返回首页</button>
                    <button onclick="window.location.href='pokemon.html?id=' + (Math.floor(Math.random() * ${totalPokemon}) + 1)" style="background:#e33535; padding:8px 16px; border:none; border-radius:4px; color:#fff; cursor:pointer;">🎲 随机另一只</button>
                </div>

                <div class="form-group">
                    <label>留下你的评价：</label>
                    <textarea id="comment" rows="3" placeholder="分享你对这只宝可梦的看法..."></textarea>
                    <button onclick="alert('感谢评价！')">提交评价</button>
                </div>
            </div>
        </div>
    `;
    container.innerHTML = html;

    // 绑定闪光切换按钮
    const shinyBtn = document.getElementById('shinyToggleBtn');
    if (shinyBtn) {
        shinyBtn.addEventListener('click', toggleShiny);
    }
    // 绑定叫声播放按钮
    const cryBtn = document.getElementById('playCryBtn');
    if (cryBtn) {
        cryBtn.addEventListener('click', function() {
            const name = p.imgFile.replace('.png', '');
            const audioPath = `audio/${name}.mp3`;
            const audio = new Audio(audioPath);
            audio.volume = 1.0;
            audio.play()
                .then(() => {
                    console.log(`✅ 播放 ${p.name} 叫声成功（本地：${audioPath}）`);
                })
                .catch((err) => {
                    console.warn(`⚠️ 本地叫声加载失败 (${err.message})，尝试播放皮卡丘备用...`);
                    const fallback = new Audio('audio/Pikachu.mp3');
                    fallback.volume = 1.0;
                    fallback.play()
                        .then(() => console.log('✅ 备用叫声（皮卡丘）播放成功'))
                        .catch(() => alert('叫声加载失败，请检查 audio 文件夹是否有对应 mp3 文件。'));
                });
        });
    }
}

// ==================== 本地留言板 ====================
function initMessageBoard() {
    const form = document.getElementById('messageForm');
    if (!form) return;
    function loadMessages() {
        const messages = JSON.parse(localStorage.getItem('pokemon_messages') || '[]');
        const container = document.getElementById('messagesContainer');
        if (!container) return;
        if (messages.length === 0) { container.innerHTML = '<p style="color:#999;">暂无留言，快来写下第一条吧~</p>'; return; }
        let html = '';
        messages.forEach(msg => {
            html += `<div style="border-bottom:1px solid #eee; padding:10px 0;"><strong>${escapeHtml(msg.name)}</strong> <span style="color:#999; font-size:12px;">${msg.time}</span><p style="margin:5px 0 0;">${escapeHtml(msg.content)}</p></div>`;
        });
        container.innerHTML = html;
    }
    function escapeHtml(str) { return str.replace(/[&<>]/g, function(m) { if(m==='&') return '&amp;'; if(m==='<') return '&lt;'; if(m==='>') return '&gt;'; return m; }); }
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const message = document.getElementById('message').value.trim();
        if (!name || !message) { alert('请填写昵称和留言内容'); return; }
        const messages = JSON.parse(localStorage.getItem('pokemon_messages') || '[]');
        messages.push({ name: name, content: message, time: new Date().toLocaleString() });
        localStorage.setItem('pokemon_messages', JSON.stringify(messages));
        alert('留言已保存！');
        form.reset();
        loadMessages();
    });
    loadMessages();
}

// ==================== 回到顶部 ====================
function initGoTopBtn() {
    if (!document.getElementById('goTopBtn')) {
        const btn = document.createElement('button');
        btn.id = 'goTopBtn';
        btn.innerHTML = '↑';
        btn.title = '回到顶部';
        document.body.appendChild(btn);
    }
    const btn = document.getElementById('goTopBtn');
    window.addEventListener('scroll', () => { btn.style.display = window.scrollY > 300 ? 'block' : 'none'; });
    btn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

// ==================== 闪光形态切换 ====================
function toggleShiny() {
    const img = document.getElementById('pokemonImg');
    if (!img) return;
    const currentSrc = img.src;
    if (currentSrc.includes('shiny')) {
        img.src = currentSrc.replace('shiny', '');
    } else {
        img.src = currentSrc.replace('.png', 'shiny.png');
    }
}

// ==================== 启动 ====================
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    renderPokemonCards();
    renderPokemonDetail();
    initMessageBoard();
    initGoTopBtn();
    initSearchFilter();
    document.getElementById('year').textContent = new Date().getFullYear();
});