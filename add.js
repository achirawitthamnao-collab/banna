const t = document.getElementById('t');
const b = document.getElementById('b');
const o = document.getElementById('o');

let f = false;
let num = 0;

b.addEventListener('click', () => {
    if (f) {
        num++;
        t.textContent = num;
    } else if (num >= 20) {
        t.textContent = "";
        o.textContent = "กดสิ";
        b.textContent = "พอก่อน";
        return 0;
    } else {
        t.textContent = "กดอีกสิ";
    }
    f = !f;
})