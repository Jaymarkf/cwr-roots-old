$( document ).ready(function() {
    /*$('.search-box-header').hide();
    
    $(".header-search-icon").hover(function(){
        $('.search-box-header').show();
    },function(){
        if($('.search-box-header').hover(function(){
           $('.search-box-header').show();
        })) { 
            $('.search-box-header').show();
        } else {
            $('.search-box-header').delay(3000).hide();
        }
    });*/
    
    /*$(".header-search-icon .submenu-search").hide();

    $(".header-search-icon i.icon").click(function(){
        $(".header-search-icon .submenu-search").hide('fast');
        $(this).parent().find("ul").toggle('fast');
    });*/
    
    /*$('.header-nav-wsearch li > .submenu-search').parent().hover(function() {
      var submenu = $(this).children('.submenu-search');
      if ( $(submenu).is(':hidden') ) {
        $(submenu).slideDown(200);
      } else {
        $(submenu).slideUp(200);
      }
    });*/
    
    $(window).scroll(function(){
      var sticky = $('.header'),
          scroll = $(window).scrollTop();

      if (scroll >= 100) sticky.addClass('sticky-fixed');
      else sticky.removeClass('fixed');
    });
    
    function myFunction() {
      var x = document.getElementById("myLinks");
      if (x.style.display === "block") {
        x.style.display = "none";
      } else {
        x.style.display = "block";
      }
    }
    
    //burger menu
    /*$('.menu-toggle').click(function() {

      $('ul').toggleClass('opening');
      $(this).toggleClass('open');

    });*/
});
