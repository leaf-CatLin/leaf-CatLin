const title = document.getElementById('title');
let isScreenSmall = null;
const WIDTH_LIMIT = 760;

function checkScreenWidth() {
    const winW = window.innerWidth;
    const nowSmall = winW < WIDTH_LIMIT;
    if (nowSmall === isScreenSmall) return;
    isScreenSmall = nowSmall;
    if (nowSmall) {
        winWSoSmall();
    } else {
        winWSoLange();
    }
}

function winWSoSmall() {
    title.style.top = `50px`;
    title.style.opacity = `0`;
    title.style.visibility = `hidden`;
}

function winWSoLange() {
    title.style.top = `10px`;
    title.style.opacity = `1`;
    title.style.visibility = `visible`;
}

checkScreenWidth();
window.addEventListener('resize', checkScreenWidth);

function initCards() {
    const CardList = document.querySelectorAll('.card');
    CardList.forEach(el => {
        el.style.transition = "all 0.4s ease";
        el.style.maxHeight = "0px";
        el.style.overflow = "hidden";
    });

    document.addEventListener('mousemove', (e) => {
        CardList.forEach(el => {
            el.style.left = e.clientX + 'px';
            el.style.top = e.clientY + 'px';
        });
    });

    const hoverTimer = {};
    const DELAY_TIME = 1000;

    function GetStrFromForCard(__s){
        return Array.from(CardList).filter(card => {
            return card.getAttribute('from') === __s;
        });
    }

    function EverFatherCardTransitionSet(__s){
        let temp = document.getElementById(__s)
        if(!temp) return;

        temp.addEventListener('mouseenter', ()=>{
            if (hoverTimer[__s]) clearTimeout(hoverTimer[__s]);
            hoverTimer[__s] = setTimeout(() => {
                Goto(__s);
            }, DELAY_TIME);
        });

        temp.addEventListener('mouseleave', ()=>{
            if (hoverTimer[__s]) {
                clearTimeout(hoverTimer[__s]);
                delete hoverTimer[__s];
            }
            GoOut(__s);
        });

        GoOut(__s)
    }

    const CardFromList = [...new Set(
        Array.from(CardList)
            .map(item => item.getAttribute('from'))
            .filter(from => from && from.trim() !== '')
    )];

    function EverFatherCardTransitionSetAPI() {
        CardFromList.forEach(val => {
            EverFatherCardTransitionSet(val);
        });
    }

    function hasImageChild(el) {
        if (el.querySelector('img')) return true;
        const children = el.querySelectorAll('*');
        for (let item of children) {
            const bg = getComputedStyle(item).backgroundImage;
            if (bg && bg !== 'none') return true;
        }
        return false;
    }

    function Goto(__s){
        GetStrFromForCard(__s).forEach(card => {
            card.style.color = `rgba(0,0,0,1)`;
            card.style.backgroundColor = `rgba(142, 142, 142, 0.6)`;
            if (card.tagName.toLowerCase() === 'img'){
                card.style.minHeight = '120px';
            }else if(hasImageChild(card)){
                card.style.minHeight = '120px';
            } else{
                card.style.minHeight = '20px';
            }
        });
    }

    function GoOut(__s) {
        GetStrFromForCard(__s).forEach(card => {
            card.style.color = `rgba(0, 0, 0, 0)`;
            card.style.backgroundColor = `rgba(0, 0, 0, 0)`;
            card.style.minHeight = '0';
            card.style.maxHeight = '0px';
        });
    }

    EverFatherCardTransitionSetAPI();
}

document.getElementById('year').textContent = new Date().getFullYear();

window.WorkList = [];

function loadWorkListData() {
    const workFrom = "https://api.crazying-dev.top/work";
    return fetch(workFrom)
        .then(res => res.json())
        .then(list => {
            window.WorkList = list;
            return list;
        })
        .catch(err => {
            console.error("Get error", err);
            return [];
        });
}
window.loadWorkListData = loadWorkListData;

function updateSiteRunningTime() {
    const startDate = new Date('2026-06-22T00:00:00');
    const now = new Date();
    const diff = now - startDate;

    if (diff < 0) {
        const el = document.getElementById('siteRunningTime');
        if (el) el.textContent = '尚未开始';
        return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const totalHours = Math.floor(totalMinutes / 60);
    const hours = totalHours % 24;
    const totalDays = Math.floor(totalHours / 24);

    const years = Math.floor(totalDays / 365);
    const remainingDaysAfterYears = totalDays % 365;
    const months = Math.floor(remainingDaysAfterYears / 30);
    const days = remainingDaysAfterYears % 30;

    const timeStr = `${years}年${months}月${days}日 ${hours}时${minutes}分${seconds}秒`;
    const el = document.getElementById('siteRunningTime');
    if (el) el.textContent = timeStr;
}

function initApp() {
    initCards();
    loadWorkListData();
    updateSiteRunningTime();
    setInterval(updateSiteRunningTime, 1000);
    if (window.initBackgrounds) window.initBackgrounds();
}

document.addEventListener('DOMContentLoaded', initApp);
window.initApp = initApp;