$(document).ready(function(){
/*  $(".vimeo-vid").hide();*/
    
  $('.testimonial-slick').slick({
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 1900,
    autoplaySpeed: 1900,
    adaptiveHeight: true
  });
    
  $(".open").on("click", function(){
    $(".popup, .popup-content").addClass("active");
  });
    
  $(".close, .popup").on("click", function(){
    $(".popup, .popup-content").removeClass("active");
  });
    
 /* $(".Play-button").click(function(){
      $(".Video-text").hide();
      $(".vimeo-vid").show();
      
  })*/
});
