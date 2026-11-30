var men = document.getElementById("main")

function fnuy () {
    men.setAttribute("data-sus", men.getAttribute("data-sus") === "ture" ? "flase" : "ture")
    console.log("set the funny man thingy to smth else :D")
}

men.addEventListener("click", fnuy)