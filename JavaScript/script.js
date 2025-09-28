const swiper = new Swiper('.swiper', {
    // Optional parameters
    //   direction: 'vertical',　縦方向
    loop: true,
    slidesPerView:3,
    spaceBetween:60,

    // If we need pagination
    pagination: {
        el: '.swiper-pagination',
    },

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});