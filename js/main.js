$(function () {
  $('.one-time').slick({dots:true,infinite:true,speed:500,slidesToShow:1,adaptiveHeight:true,autoplay:true,autoplaySpeed:6000,arrows:false,fade:true,pauseOnHover:true});
  $('#noticias').slick({infinite:true,arrows:true,autoplay:true,autoplaySpeed:4000,slidesToShow:4,
    responsive:[{breakpoint:992,settings:{slidesToShow:3}},{breakpoint:768,settings:{slidesToShow:2}},{breakpoint:480,settings:{slidesToShow:1,arrows:false}}]});
  $('.anexo').slick({infinite:true,arrows:true,autoplay:true,autoplaySpeed:3500,slidesToShow:4,pauseOnHover:true,
    responsive:[{breakpoint:768,settings:{slidesToShow:2}},{breakpoint:480,settings:{slidesToShow:2,arrows:false}}]});
  var fs=100;
  $('#a-contraste').click(function(){$('body').toggleClass('contraste')});
  $('#a-mas').click(function(){fs=Math.min(fs+10,150);$('html').css('font-size',fs+'%')});
  $('#a-menos').click(function(){fs=Math.max(fs-10,80);$('html').css('font-size',fs+'%')});
  $('#a-normal').click(function(){fs=100;$('html').css('font-size','100%');$('body').removeClass('contraste')});
});

// ---- Modo oscuro: guarda la preferencia en localStorage ----
$(function () {
  function icono() { $('#a-oscuro i').attr('class', 'bi ' + (document.documentElement.dataset.tema === 'oscuro' ? 'bi-sun' : 'bi-moon-stars')); }
  icono();
  $('#a-oscuro').click(function () {
    var t = document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    document.documentElement.dataset.tema = t;
    try { localStorage.setItem('tema', t); } catch (e) {}
    icono();
  });
  // ---- Animación al hacer scroll: las tarjetas aparecen cuando entran en pantalla ----
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }); }, { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
});
