// Si hay internet, cambia las imágenes marcadas con data-real por las del sitio oficial; si no, se queda la copia local.
$(function () {
  $('img[data-real]').each(function () {
    var real = this.getAttribute('data-real'), t = new Image();
    t.onload = function () {
      $('img').filter(function () { return this.getAttribute('data-real') === real; }).attr('src', real);
    };
    t.src = real;
  });
});
