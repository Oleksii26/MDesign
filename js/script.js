$(function () {
    $(document).on('click', '[data-menu-toggle]', function () {
        const $btn = $(this);
        const $nav = $('[data-menu-nav]');
        const $list = $('[data-menu-list]'); 

        $btn.toggleClass('is-active');
        $nav.toggleClass('is-open');
        $list.toggleClass('is-open');
    });

    // Language dropdown
    $(document).on('click', '[data-lang-toggle]', function (e) {
        e.stopPropagation();
        $('[data-lang-menu]').toggleClass('is-open');
    });

    $(document).on('click', '[data-lang-value]', function () {
        const lang = $(this).data('lang-value');
        $('[data-lang-toggle]').text(lang);
        $('[data-lang-menu]').removeClass('is-open');
    });

    $(document).on('click', function (e) {
        if (!$(e.target).closest('[data-lang-dropdown]').length) {
            $('[data-lang-menu]').removeClass('is-open');
        }
    });
});
