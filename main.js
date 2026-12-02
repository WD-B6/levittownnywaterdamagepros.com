(function(){
var t=document.querySelector(".nav-toggle"),n=document.getElementById("mainnav");
if(t&&n){t.addEventListener("click",function(){var o=n.classList.toggle("open");t.setAttribute("aria-expanded",o?"true":"false");t.setAttribute("aria-label",o?"Close menu":"Open menu");});}
var ds=document.querySelectorAll(".droplabel");
for(var i=0;i<ds.length;i++){ds[i].addEventListener("click",function(e){var li=e.currentTarget.parentNode;li.classList.toggle("open");});}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&n&&n.classList.contains("open")){n.classList.remove("open");t.setAttribute("aria-expanded","false");t.focus();}});
})();
