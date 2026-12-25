// header
$(function () {
    $(document).on('click', '[data-menu-toggle]', function (e) {
        e.stopPropagation();
        const $btn = $(this);
        const $nav = $('[data-menu-nav]');
        const $list = $('[data-menu-list]');

        $btn.toggleClass('is-active');
        $nav.toggleClass('is-open');
        $list.toggleClass('is-open');
    });

    // Закриття меню при кліку поза [data-menu-list]
    $(document).on('click', function (e) {
        const $list = $('[data-menu-list]');
        if (
            $list.hasClass('is-open') &&
            !$(e.target).closest('[data-menu-list]').length &&
            !$(e.target).closest('[data-menu-toggle]').length
        ) {
            $('[data-menu-toggle]').removeClass('is-active');
            $('[data-menu-nav]').removeClass('is-open');
            $list.removeClass('is-open');
        }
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

    // Cookie overlay handler
    const COOKIE_STORAGE_KEY = 'cookieAccepted';
    const $overlay = $('.overlay');

    if (!localStorage.getItem(COOKIE_STORAGE_KEY)) {
        $overlay.show(); // показуємо тільки якщо немає запису
        $('body').css('overflow', 'hidden');
    } else {
        $('body').css('overflow', '');
    }


    $(document).on('click', '.cookie_close, .cookie_accept, .cookie_reject', function () {
        localStorage.setItem(COOKIE_STORAGE_KEY, 'true');
        $overlay.fadeOut(300, function () {
            $(this).hide();
        });
        $('body').css('overflow', '');
    });
});


// list slider
function initListSliders() {
    $('[data-list-slider]').each(function () {
        const $slider = $(this);

        if ($(window).width() <= 768) {
            if (!$slider.hasClass('slick-initialized')) {
                $slider.slick({
                    mobileFirst: true,
                    slidesToShow: 1.25,
                    slidesToScroll: 1,
                    arrows: false,
                    dots: false,
                    infinite: false,
                    responsive: [
                        {
                            breakpoint: 768,
                            settings: 'unslick'
                        }
                    ]
                });
            }
        } else {
            if ($slider.hasClass('slick-initialized')) {
                $slider.slick('unslick');
            }
        }
    });
}

$(document).ready(function () {
    initListSliders();
});

$(window).on('resize', function () {
    initListSliders();
});

// feauter slider
$(document).ready(function () {
    $('[data-featured]').each(function () {
        const $section = $(this);
        const $slider = $section.find('[data-featured-slider]');
        const $nums = $section.find('[data-slide-to]');

        $slider.slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            dots: false,
            fade: true, // плавна зміна слайдів як у редакційних проєктах
            speed: 400
        });

        // Оновлення активного номера при зміні слайду
        $slider.on('beforeChange', function (event, slick, currentSlide, nextSlide) {
            $nums.each(function () {
                $(this).toggleClass('active', $(this).data('slide-to') === nextSlide);
            });
        });

    });

    // Клік по стрілці "Назад"
    $(document).on('click', '[data-featured-prev]', function () {
        $(this).closest('[data-featured]').find('[data-featured-slider]').slick('slickPrev');
    });

    // Клік по стрілці "Вперед"
    $(document).on('click', '[data-featured-next]', function () {
        $(this).closest('[data-featured]').find('[data-featured-slider]').slick('slickNext');
    });

    // Клік по номеру слайду (01, 02, 03, 04)
    $(document).on('click', '[data-slide-to]', function () {
        const index = $(this).data('slide-to');
        $(this).closest('[data-featured]').find('[data-featured-slider]').slick('slickGoTo', index);
    });
});

// secelction slider
$(document).ready(function () {
    $('[data-selection-slider]').each(function () {
        const $slider = $(this);

        // Встановлюємо активний клас при ініціалізації
        $slider.on('init', function (event, slick) {
            setActiveSlides($slider, slick.currentSlide, slick.slideCount);
        });

        // Синхронно перемикаємо клас на реальному слайді і на клонах до початку руху
        $slider.on('beforeChange', function (event, slick, currentSlide, nextSlide) {
            setActiveSlides($slider, nextSlide, slick.slideCount);
        });

        $slider.slick({
            centerMode: true,
            centerPadding: '28%',
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            autoplay: true,
            autoplaySpeed: 3000,
            speed: 600,
            arrows: false,
            dots: false,
            focusOnSelect: true,
            pauseOnHover: false,
            pauseOnFocus: false,
            responsive: [
                {
                    breakpoint: 992,
                    settings: {
                        centerPadding: '18%'
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        centerPadding: '12%'
                    }
                }
            ]
        });

        $slider.slick('slickPlay');
    });

    function setActiveSlides($slider, targetIndex, count) {
        $slider.find('.selection_slide').each(function () {
            const idx = $(this).data('slick-index');
            // Вираховуємо реальний індекс навіть для від'ємних та дубльованих клонів Slick
            const normalizedIdx = ((idx % count) + count) % count;
            $(this).toggleClass('is-active', normalizedIdx === targetIndex);
        });
    }
});

// portfolio
$(document).ready(function () {
    $('[data-portfolio]').each(function () {
        const $section = $(this);
        const $bgs = $section.find('.portfolio_bg');
        const $cards = $section.find('.portfolio_card');
        const $tabs = $section.find('[data-portfolio-tab]');
        const $progress = $section.find('[data-portfolio-progress]');
        const total = $tabs.length;
        const duration = 5000;

        let currentIndex = 0;
        let timer = null;

        function restartProgress() {
            $progress.removeClass('is-running');
            void $progress[0].offsetWidth;
            $progress.addClass('is-running');
        }

        function goToSlide(index) {
            currentIndex = (index + total) % total;

            $bgs.removeClass('active').eq(currentIndex).addClass('active');
            $cards.removeClass('active').eq(currentIndex).addClass('active');
            $tabs.removeClass('active').eq(currentIndex).addClass('active');

            restartProgress();
        }

        function startAutoPlay() {
            clearInterval(timer);
            restartProgress();

            timer = setInterval(function () {
                goToSlide(currentIndex + 1);
            }, duration);
        }

        $section.on('click', '[data-portfolio-tab]', function () {
            const index = Number($(this).data('portfolio-tab'));
            goToSlide(index);
            startAutoPlay();
        });

        startAutoPlay();
    });
});

// form

$(function () {
    // Відкриття / закриття кастомного селекту
    $(document).on('click', '[data-select-btn]', function (e) {
        e.stopPropagation();
        const $select = $(this).closest('[data-select]');
        const $text = $select.find('[data-select-text]');
        const $input = $select.find('[data-select-input]');
        const isOpening = !$select.hasClass('is-open');

        // Закриваємо інші селекти, якщо є
        $('[data-select]').not($select).removeClass('is-open');

        $select.toggleClass('is-open');

        if (isOpening) {
            // При відкритті показуємо підказку "Choose Area", як у макеті
            $text.text('Choose Area');
        } else {
            // Якщо закрили без вибору — повертаємо обране значення або дефолтний плейсхолдер
            const currentVal = $input.val();
            $text.text(currentVal || $text.data('placeholder'));
        }
    });

    // Вибір пункту зі списку
    $(document).on('click', '[data-select-item]', function () {
        const $item = $(this);
        const $select = $item.closest('[data-select]');
        const value = $item.text().trim();

        $select.find('[data-select-input]').val(value);
        $select.find('[data-select-text]').text(value);
        $select.removeClass('is-open is-error');
    });

    // Закриття селекту при кліку поза ним
    $(document).on('click', function (e) {
        if (!$(e.target).closest('[data-select]').length) {
            $('[data-select].is-open').each(function () {
                const $select = $(this);
                const $text = $select.find('[data-select-text]');
                const currentVal = $select.find('[data-select-input]').val();

                $select.removeClass('is-open');
                $text.text(currentVal || $text.data('placeholder'));
            });
        }
    });

    // Перевірка порожніх полів при відправці форми (підсвітка червоною рамкою, як у макеті)
    $(document).on('submit', '[data-newsletter-form]', function (e) {
        let isValid = true;
        const $form = $(this);

        $form.find('[required]').each(function () {
            const $field = $(this);
            const $wrapper = $field.closest('.newsletter_field');

            if ($field.attr('type') === 'checkbox') {
                if (!$field.is(':checked')) isValid = false;
            } else if (!$field.val().trim()) {
                $wrapper.addClass('is-error');
                isValid = false;
            } else {
                $wrapper.removeClass('is-error');
            }
        });

        if (!isValid) {
            e.preventDefault();
        }
    });

    // Зняття помилки при введенні тексту
    $(document).on('input', '.newsletter_input', function () {
        $(this).closest('.newsletter_field').removeClass('is-error');
    });
});

// search

$(document).on('input', '[data-search-input]', function () {
    const $input = $(this);
    const $clearBtn = $input.closest('[data-search-form]').find('[data-search-clear]');

    $clearBtn.toggleClass('is-visible', $input.val().trim().length > 0);
});

$(document).on('click', '[data-search-clear]', function () {
    const $form = $(this).closest('[data-search-form]');
    const $input = $form.find('[data-search-input]');

    $input.val('').trigger('input').focus();
});

$(document).on('click', '[data-sort-trigger]', function (e) {
    e.stopPropagation();
    const $select = $(this).closest('[data-sort-select]');
    const isOpen = $select.hasClass('is-open');

    $('[data-sort-select]').removeClass('is-open').find('[data-sort-trigger]').attr('aria-expanded', 'false');

    if (!isOpen) {
        $select.addClass('is-open');
        $(this).attr('aria-expanded', 'true');
    }
});

// select search
$(document).on('click', '[data-sort-option]', function () {
    const $option = $(this);
    const $select = $option.closest('[data-sort-select]');
    const value = $option.data('value');
    const label = $option.text().trim();

    $select.find('[data-sort-current]').text(label);
    $select.find('[data-sort-input]').val(value).trigger('change');
    $select.find('[data-sort-option]').removeClass('is-active');
    $option.addClass('is-active');

    $select.removeClass('is-open').find('[data-sort-trigger]').attr('aria-expanded', 'false');
});


$(document).on('click', function (e) {
    if (!$(e.target).closest('[data-sort-select]').length) {
        $('[data-sort-select]').removeClass('is-open').find('[data-sort-trigger]').attr('aria-expanded', 'false');
    }
});


$(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
        $('[data-sort-select]').removeClass('is-open').find('[data-sort-trigger]').attr('aria-expanded', 'false');
    }
});

// search pagination

function updatePaginationState($pagination) {
    const $links = $pagination.find('[data-pagination-link]');
    const activeIndex = $links.index($links.filter('.is-active'));

    $pagination.find('[data-pagination-prev]').prop('disabled', activeIndex <= 0);
    $pagination.find('[data-pagination-next]').prop('disabled', activeIndex >= $links.length - 1);
}

$(document).on('click', '[data-pagination-link]', function (e) {
    e.preventDefault();
    const $pagination = $(this).closest('[data-pagination]');

    $pagination.find('[data-pagination-link]').removeClass('is-active');
    $(this).addClass('is-active');
    updatePaginationState($pagination);
});

$(document).on('click', '[data-pagination-prev], [data-pagination-next]', function () {
    const $pagination = $(this).closest('[data-pagination]');
    const $links = $pagination.find('[data-pagination-link]');
    const activeIndex = $links.index($links.filter('.is-active'));
    const isNext = $(this).is('[data-pagination-next]');
    const targetIndex = isNext ? activeIndex + 1 : activeIndex - 1;

    if (targetIndex >= 0 && targetIndex < $links.length) {
        $links.removeClass('is-active').eq(targetIndex).addClass('is-active');
        updatePaginationState($pagination);
    }
});

// profile select

$(document).on('click', '[data-tabs-trigger]', function (e) {
    e.stopPropagation();
    const $select = $(this).closest('[data-tabs-select]');
    const isOpen = $select.hasClass('is-open');

    $('[data-tabs-select]').removeClass('is-open').find('[data-tabs-trigger]').attr('aria-expanded', 'false');

    if (!isOpen) {
        $select.addClass('is-open');
        $(this).attr('aria-expanded', 'true');
    }
});

$(document).on('click', '[data-tabs-option]', function () {
    const $option = $(this);
    const $select = $option.closest('[data-tabs-select]');
    const value = $option.data('value');
    const label = $option.text().trim();

    $select.find('[data-tabs-current]').text(label);
    $select.find('[data-tabs-input]').val(value).trigger('change');
    $select.find('[data-tabs-option]').removeClass('is-active');
    $option.addClass('is-active');

    $select.removeClass('is-open').find('[data-tabs-trigger]').attr('aria-expanded', 'false');
});

$(document).on('click', function (e) {
    if (!$(e.target).closest('[data-tabs-select]').length) {
        $('[data-tabs-select]').removeClass('is-open').find('[data-tabs-trigger]').attr('aria-expanded', 'false');
    }
});

$(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
        $('[data-tabs-select]').removeClass('is-open').find('[data-tabs-trigger]').attr('aria-expanded', 'false');
    }
});

















