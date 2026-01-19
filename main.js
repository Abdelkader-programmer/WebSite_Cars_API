const toggle = document.getElementById('toggle');

toggle.addEventListener('click' , function(){
    let showSlide = document.getElementById('showSlide');

    if(showSlide.style.display === 'block'){
        showSlide.style.display = 'none' ;
    }else{
        showSlide.style.display = 'block' ;
    }
});

toggle.addEventListener('click' , function(){
    let icon = document.getElementById('icon');

    if(icon.classList.contains('fa-x')){
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-x');
        icon.classList.add('iconRotate');
    }else{
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-x');
        icon.classList.add('iconRotate');
    }
});