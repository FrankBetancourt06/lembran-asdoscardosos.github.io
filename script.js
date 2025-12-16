$(function () {

    const $imgs = $(".draggable");

    // Guardar posições iniciais
    const positions = [];
    $imgs.each(function (i, el) {
        positions[i] = {
            left: $(el).position().left,
            top: $(el).position().top
        };
    });

    // Tornar as imagens arrastáveis com jQuery UI
    $imgs.draggable({
        containment: ".container"
    });

    // Detectar clique (não arrasto)
    $imgs.on("click", function () {
        const sound = new Audio($(this).data("sound"));
        sound.play();

        // Efeito de brilho
        const $el = $(this);
        $el.addClass("glow");
        setTimeout(() => $el.removeClass("glow"), 300);
    });

    // Botão para repor posições iniciais
    $("#reset").on("click", function () {
        $imgs.each(function (i, el) {
            $(el).css({
                left: positions[i].left,
                top: positions[i].top
            });
        });
    });

});