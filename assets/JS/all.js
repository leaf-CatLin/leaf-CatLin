function log(...msg) {
    console.log(...msg);
    fetch("/log",{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "from": "Website"
        },
        body:JSON.stringify(msg)
    }).catch(null)
}
// 忽略回复

// 获取所有带 .aBackground 的元素
const items = document.querySelectorAll('.aBackground');

items.forEach(item => {
    // 鼠标进入
    item.addEventListener('mouseenter', () => {
        item.classList.add('hovered');
    });

    // 鼠标离开
    item.addEventListener('mouseleave', () => {
        item.classList.remove('hovered');
    });
});