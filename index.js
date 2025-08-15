var a=document.querySelectorAll("button");
for(var i=0;i<a.length;i++)
{
    a[i].addEventListener("click",function(){
        handleclick(this.innerHTML);
        touch(this.innerHTML);
    });
}
document.addEventListener("keydown",function(event){
handleclick(event.key);
touch(event.key);
})
function handleclick( key)
{
    switch(key)
    {
        case 'w':
            var b=new Audio("./sounds/crash.mp3");
            b.play();
            break;
        case 'a':
            var b=new Audio("./sounds/kick-bass.mp3");
            b.play();
            break;
        case 's':
            var b=new Audio("./sounds/snare.mp3");
            b.play();
            break;
        case 'd':
            var b=new Audio("./sounds/tom-1.mp3");
            b.play();
            break;
        case 'j':
            var b=new Audio("./sounds/tom-2.mp3");
            b.play();
            break;
        case 'k':
            var b=new Audio("./sounds/tom-3.mp3");
            b.play();
            break;
        case 'l':
            var b=new Audio("./sounds/tom-4.mp3");
            b.play();

    }
}
function touch(key)
{
var a=document.querySelector("."+key);
a.classList.add("pressed");
setTimeout(function(){
    a.classList.remove("pressed");
},100);
}