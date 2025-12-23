var currentImg = 1;
var prevImg = 1;
var noImgs = 8;
var myTimer;
var interval = 5000;

window.onload = function() {
    /*if (document.getElementById("last-updated") != null) {
        const lastUpdate = localStorage.getItem('last-update')
        resetDate = false
        
        if (!lastUpdate) { resetDate = true }
        else if (new Date().getTime() + (30 * 24 * 60 * 60 * 1000) < new Date(lastUpdate)) { resetDate = true }

        if (resetDate) {
            var d = new Date();
            d.setDate(d.getDate()-7);
            localStorage.setItem('last-update', d.getDate()+'/'+d.getMonth()+'/'+d.getFullYear())
        }
        document.getElementById('last-updated').innerHTML = localStorage.getItem('last-update')
    }*/
    document.getElementById('last-updated').innerHTML = '11/11/2025'
    if (document.getElementById("nextBtn") != null) {
        myTimer = setInterval(function () {document.getElementById("nextBtn").click();}, interval)
    }
};

function scrollTo(hash) {
    location.hash = "#" + hash;
}

function notification() {
    document.getElementById("sent").style.display = "block";
    document.getElementById("sent").style.display = "none";
}

function hideNotify() {
    document.getElementById('notify-banner').style.display = "none";
}

function scrollWheel(increment) {
    clearInterval(myTimer);
    myTimer = setInterval(function () {document.getElementById("nextBtn").click();}, interval);
    document.getElementById("img"+currentImg).classList.remove("active");
    currentImg += increment;
    if (currentImg == 0) {
        currentImg = noImgs
    } else if (currentImg > noImgs) {
        currentImg = 1
    }
    document.getElementById("img"+(currentImg)).classList.add("active");
}