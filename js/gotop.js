$(function(){
    $(window).scroll(function(){
        // console.log((window).scrollTop())
        if($(window).scrollTop() >=200) {
            $('.gotop').fadeIn()
        }else{
            $('.gotop').fadeOut()
        }
    })

$('.gotop').click(function(e){
    e.preventDefault() 
    // 이벤트 막기 
    $('html,body').stop().animate({
        scrollTop : 0
    },500)
})

})


 $(function () {
        let lastScroll = 0

        $(window).on("scroll", function () {
            let currentScroll = $(this).scrollTop();

            if (currentScroll > lastScroll && currentScroll > 100) {
                // 아래로 스크롤 + 100px 이상 → 헤더 숨김
                $("header").addClass("hide")
            } else {
                // 위로 스크롤 → 헤더 보임
                $("header").removeClass("hide")
            }

            lastScroll = currentScroll;
        });
    });


