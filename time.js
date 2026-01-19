function ct(){
var dt = new Date();
document.getElementById("datetime").innerHTML = dt.toLocaleString();
}
setInterval(() => {
    ct();
}, 1000);
