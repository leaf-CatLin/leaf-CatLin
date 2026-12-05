// 双背景图 自动备用图源
const bgList = {
    pc: [
        "/bg?type=pc",                             // 来自服务器
        "https://img.hk256.top/random?t=webp&o=h",
        "https://api.rls.icu/horizontal",
        "https://random.moejue.cn/randbg?type=pc"
    ],
    mobile: [
        "/bg?type=mobile",                        // 来自服务器
        "https://img.hk256.top/random?t=webp&o=v",
        "https://api.rls.icu/vertical",
        "https://api.sretna.cn/mobile"
    ]
};

function loadImage(urls, element) {
    let index = 0;
    function tryLoad() {
        if (index >= urls.length) return;
        const img = new Image();
        img.src = urls[index];
        img.onload = () => {
            element.style.backgroundImage = `url(${urls[index]})`;
            element.style.opacity = '1';
        };
        img.onerror = () => {
            index++;
            tryLoad();
        };
    }
    tryLoad();
}

function initBackgrounds() {
    const bg1 = document.querySelector('.bg-box-for1');
    const bg2 = document.querySelector('.bg-box-for2');
    if (bg1) {
        bg1.style.opacity = '0';
        bg1.style.transition = 'opacity 0.5s ease';
        loadImage(bgList.pc, bg1);
    }
    if (bg2) {
        bg2.style.opacity = '0';
        bg2.style.transition = 'opacity 0.5s ease';
        loadImage(bgList.mobile, bg2);
    }
}


let Music = {
    "Masquerade":"/assets/audio/Masquerade.mp3",
    "Trouble Maker":"/assets/audio/Trouble-Maker.mp3",
    "Умри если меня не любишь":"/assets/audio/Умри-если-меня-не-любишь.mp3",
    "不知道叫啥的音乐":"/assets/audio/不知道叫啥的音乐.mp3",
    "喵早安1":"/assets/audio/喵早安1.mp3",
    "喵早安2":"/assets/audio/喵早安2.mp3",
    "喵早安3":"/assets/audio/喵早安3.mp3",
    "洛少爷 不知道叫啥":"/assets/audio/洛少爷-不知道叫啥.mp3",
    "王子健 歌名未知":"/assets/audio/王子健-歌名未知.mp3",
    "玫瑰少年":"/assets/audio/玫瑰少年.mp3",
    "魔道祖师翻唱":"/assets/audio/魔道祖师翻唱.mp3"
}
