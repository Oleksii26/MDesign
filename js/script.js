$(function () {
    $(document).on('click', '[data-menu-toggle]', function () {
        const $btn = $(this);
        const $nav = $('[data-menu-nav]');
        const $list = $('[data-menu-list]');

        $btn.toggleClass('is-active');
        $nav.toggleClass('is-open');
        $list.toggleClass('is-open');
    });

    // Language dropdown (підтримка кількох екземплярів на сторінці)
    $(document).on('click', '[data-lang-toggle]', function (e) {
        e.stopPropagation();
        const $dropdown = $(this).closest('[data-lang-dropdown]');
        const $menu = $dropdown.find('[data-lang-menu]');

        // Закриваємо інші відкриті мовні меню, якщо є
        $('[data-lang-dropdown]').not($dropdown).find('[data-lang-toggle]').removeClass('active');
        $('[data-lang-dropdown]').not($dropdown).find('[data-lang-menu]').removeClass('is-open');

        // Перемикаємо тільки поточний
        $(this).toggleClass('active');
        $menu.toggleClass('is-open');
    });

    $(document).on('click', '[data-lang-value]', function () {
        const selectedLang = $(this).data('lang-value');

        // Синхронізуємо текст і кнопки в усіх перемикачах (і десктоп, і мобілка)
        $('[data-lang-toggle]').text(selectedLang).removeClass('active');

        $('[data-lang-value]').show();
        $(`[data-lang-value="${selectedLang}"]`).hide();

        $('[data-lang-menu]').removeClass('is-open');
    });

    $(document).on('click', function (e) {
        if (!$(e.target).closest('[data-lang-dropdown]').length) {
            $('[data-lang-toggle]').removeClass('active');
            $('[data-lang-menu]').removeClass('is-open');
        }
    });
});
