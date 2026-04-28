let tr = [1, 1, 1, 2, 2];
let score = 0;

let b = document.querySelector("button");
b.addEventListener("click", calculscore);

function calculscore() {
    let tqst = document.querySelectorAll(".question");

    score = 0; // reset score

    for (let i = 0; i < tqst.length; i++) {

        let ti = tqst[i].querySelectorAll("input");

        for (let j = 0; j < ti.length; j++) {

            if (ti[j].checked) {

                if (j == tr[i]) {
                    score++;
                    tqst[i].style.backgroundImage =
                        "linear-gradient(to right,#a8ff78,#78ffd6)";
                } else {
                    tqst[i].style.backgroundImage =
                        "linear-gradient(to right,#f5567b,#fd674c)";
                }
            }
        }
    }

    let sp = document.querySelector("span");
    sp.innerText = score + "/" + tqst.length;
}