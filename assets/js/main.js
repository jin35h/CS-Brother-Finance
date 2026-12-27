/* ==========================================================================
   C. S. Brother Finance — Main jQuery & Vanilla JS Interactions
   ========================================================================== */

(function ($) {
  'use strict';

  $(function () {
    // 1. Sticky header scroll state
    var $header = $('.site-header');
    $(window).on('scroll', function () {
      if ($(window).scrollTop() > 16) {
        $header.addClass('is-scrolled');
      } else {
        $header.removeClass('is-scrolled');
      }
    });

    // 2. Mobile menu toggle
    $('#mobileMenuBtn').on('click', function () {
      var $nav = $('#mainNav');
      var isOpen = $nav.toggleClass('open').hasClass('open');
      $(this).attr('aria-expanded', isOpen ? 'true' : 'false');
    });

    // 3. Service Tabs Switcher
    $('.tab-btn').on('click', function () {
      var target = $(this).data('tab');
      $('.tab-btn').removeClass('active').attr('aria-selected', 'false');
      $(this).addClass('active').attr('aria-selected', 'true');
      $('.tab-panel').removeClass('active');
      $('#' + target).addClass('active');
    });

    // 4. FAQ Accordion
    $('.faq-question').on('click', function () {
      var $item = $(this).closest('.faq-item');
      var isOpen = $item.hasClass('open');
      $('.faq-item').removeClass('open').find('.faq-question').attr('aria-expanded', 'false');
      if (!isOpen) {
        $item.addClass('open').find('.faq-question').attr('aria-expanded', 'true');
      }
    });

    // 5. Card Pointer Spotlight (Desktop only, throttled)
    if (window.matchMedia('(pointer: fine)').matches) {
      $('.card').on('pointermove', function (e) {
        var rect = this.getBoundingClientRect();
        this.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        this.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
    }

    // 6. Scroll Reveal with IntersectionObserver
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      document.querySelectorAll('.reveal').forEach(function (el) {
        observer.observe(el);
      });
    } else {
      $('.reveal').addClass('is-visible');
    }

    // 7. WhatsApp Contact Form Handler (if present)
    $('#waEnquiryForm').on('submit', function (e) {
      e.preventDefault();
      var name = $.trim($('#qName').val());
      var phone = $.trim($('#qPhone').val());
      var service = $('#qService').val();
      var city = $.trim($('#qCity').val()) || 'Vadnagar';
      var note = $.trim($('#qMessage').val());

      var text = 'નમસ્તે C. S. Brother Finance,%0A' +
        'નામ: ' + encodeURIComponent(name) + '%0A' +
        'મોબાઈલ: ' + encodeURIComponent(phone) + '%0A' +
        'સેવા: ' + encodeURIComponent(service) + '%0A' +
        'ગામ/શહેર: ' + encodeURIComponent(city) +
        (note ? '%0Aવિગત: ' + encodeURIComponent(note) : '');

      window.open('https://wa.me/919714336873?text=' + text, '_blank', 'noopener');
    });
  });
})(jQuery);
