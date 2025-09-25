const textArea = document.querySelector("textarea");
const btn = document.querySelector("button");


btn.addEventListener("click" , () => {
    if (textArea.value == "") {
        return alert("please write something");
    }

    textArea.select();
    let tetextAreaValue = textArea.value;

    navigator.clipboard.writeText(tetextAreaValue);

    btn.innerText = "copied";
    textArea.style.color = "rgba(255, 255, 255, 0.73)";
    btn.style.backgroundColor = "rgba(0, 126, 115, 0.726)";

    setTimeout(() => {
        btn.innerText = "copy";
        btn.style.backgroundColor = "rgb(0, 126, 115)";
    }, 2000);
});