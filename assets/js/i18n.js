/* ==========================================================================
   C. S. Brother Finance — Bilingual i18n (Gujarati Primary + English Toggle)
   Raw HTML contains accurate Gujarati by default; English is swapped cleanly.
   ========================================================================== */

(function ($) {
  'use strict';

  var EN = {
    'top.addr': 'Sunplaza Shopping Centre, Polytechnic Road, Near New Bus Stop, Vadnagar 384335',
    'top.call': 'Call / WhatsApp:',
    'brand.tag': 'Loans • RTO Services • Vehicle Insurance',

    'nav.home': 'Home',
    'nav.loans': 'Loans',
    'nav.rto': 'RTO Work',
    'nav.insurance': 'Insurance',
    'nav.tools': 'Tools',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.cta': 'Call 9714336873',

    'hero.eyebrow': 'Vadnagar • Mahesana • Satlasana & Nearby Villages',
    'hero.title': 'All Types of <span class="accent">Loans, RTO Work</span> & <span class="accent">Vehicle Insurance</span> Under One Roof',
    'hero.sub': 'At C. S. Brother Finance, we assist you with Vehicle, Personal, Business, Home, Gold, and Dairy/Agri loans along with complete RTO & Vehicle Insurance services with clear guidance.',
    'hero.btnWa': 'WhatsApp Enquiry',
    'hero.btnEmi': 'EMI Calculator',
    'hero.stat1v': '8 Categories',
    'hero.stat1l': 'Loan Advisory Services',
    'hero.stat2v': '5 Services',
    'hero.stat2l': 'RTO & Vehicle Insurance',
    'hero.stat3v': 'Vadnagar',
    'hero.stat3l': 'Sunplaza Shopping Centre',
    'hero.capTitle': 'C. S. Brother Finance — Vadnagar Office',
    'hero.capSub': 'Subhash Thakor • 9714336873',

    'pillars.eyebrow': 'Our Core Services',
    'pillars.title': 'Complete Financial, RTO & Insurance Solutions',
    'pillars.desc': 'Switch between tabs below to explore our loan categories, RTO documentation, and vehicle insurance services.',
    'tab.loans': 'Loan Services (8)',
    'tab.rto': 'RTO Services (4)',
    'tab.ins': 'Vehicle Insurance',

    'loan.v.badge': 'Vehicle Finance',
    'loan.v.title': 'Vehicle Loan (New & Used)',
    'loan.v.desc': 'Financing support for 2-wheelers, 3-wheelers, cars, tractors, and commercial trucks.',
    'loan.p.badge': 'Personal',
    'loan.p.title': 'Personal Loan',
    'loan.p.desc': 'Personal finance assistance for family needs, medical expenses, education, or weddings.',
    'loan.b.badge': 'MSME & Shop',
    'loan.b.title': 'Business & Project Loan',
    'loan.b.desc': 'Working capital and expansion finance for shops, traders, and new industrial projects.',
    'loan.h.badge': 'Housing',
    'loan.h.title': 'Home & Property Loan',
    'loan.h.desc': 'Housing loan support for new/old homes and village properties across Vadnagar & nearby areas.',
    'loan.g.badge': 'Quick Value',
    'loan.g.title': 'Gold Loan',
    'loan.g.desc': 'Fast assistance for gold-backed credit needs with simple KYC documentation.',
    'loan.a.badge': 'Rural & Dairy',
    'loan.a.title': 'Land, Crop & Dairy (Animal Husbandry) Loan',
    'loan.a.desc': 'Dedicated guidance for farmers and dairy/livestock owners on agricultural land & cattle finance.',

    'rto.1.title': 'Vehicle Ownership (RC) Transfer',
    'rto.1.desc': 'Complete assistance for transferring vehicle registration (RC) to the buyer’s name smoothly.',
    'rto.2.title': 'Vehicle Passing & Fitness Renewal',
    'rto.2.desc': 'Timely RTO passing and fitness certificate renewal for commercial and private vehicles.',
    'rto.3.title': 'Hypothecation (HP) Add or Cancel',
    'rto.3.desc': 'Adding bank/financier HP on RC or removing HP after loan closure (NOC & Form 35).',
    'rto.4.title': 'PUC Certificate',
    'rto.4.desc': 'Quick Pollution Under Control (PUC) certification assistance for bikes, cars, and commercial vehicles.',

    'ins.1.title': 'New & Renewal Vehicle Insurance',
    'ins.1.desc': 'Comprehensive and third-party insurance for 2-wheelers, 3-wheelers, private cars, tractors, and commercial trucks.',

    'tools.eyebrow': 'Free Helpful Tools',
    'tools.title': 'Plan Your Loan & Documents Before Visiting',
    'tools.desc': 'Use our free calculators and checklists to estimate EMIs and prepare required documents.',
    'tool.emi.title': 'Loan EMI Calculator',
    'tool.emi.desc': 'Calculate monthly installment (EMI), total interest, and total payable amount.',
    'tool.elig.title': 'Loan Eligibility & Document Checker',
    'tool.elig.desc': 'Check estimated loan eligibility and see the exact KYC/income documents needed.',
    'tool.rto.title': 'RTO & Insurance Document Guide',
    'tool.rto.desc': 'Interactive checklist for RC transfer, HP cancellation, passing renewal, and insurance.',
    'tool.open': 'Open Tool →',

    'office.eyebrow': 'Real Office • Verified Presence',
    'office.title': 'Visit Our Office in Vadnagar',
    'office.desc': 'Meet Subhash Thakor in person at Sunplaza Shopping Centre, Polytechnic Road, Near New Bus Stop, Vadnagar.',
    'office.cap1': 'Storefront Signage — C. S. Brother Finance',
    'office.cap2': 'Direct Consultation Desk — Subhash Thakor',
    'office.cap3': 'Office Entrance & Client Seating',

    'faq.eyebrow': 'Common Questions',
    'faq.title': 'Frequently Asked Questions',
    'faq.q1': 'Where is the C. S. Brother Finance office located?',
    'faq.a1': 'Our office is located at Sunplaza Shopping Centre, Polytechnic Road, Near New Bus Stop, Vadnagar, Mahesana, Gujarat 384335. You can call or WhatsApp 9714336873 before visiting.',
    'faq.q2': 'Which documents are generally required for a loan?',
    'faq.a2': 'Typically, Aadhaar Card, PAN Card, passport-size photos, 6-month bank statement, and income/property/vehicle documents (depending on the loan type) are required.',
    'faq.q3': 'Do you handle HP cancellation and RC transfer for vehicles?',
    'faq.a3': 'Yes. We assist with Vehicle Ownership (RC) Transfer, Passing Renewal, Hypothecation (HP) Addition/Cancellation, PUC, and New/Renewal Vehicle Insurance.',
    'faq.q4': 'Is loan approval guaranteed?',
    'faq.a4': 'Final loan sanction, interest rate, and terms depend on the lending bank/NBFC’s eligibility norms and document verification. We provide transparent guidance and end-to-end paperwork support.',

    'footer.about': 'Trusted local Loan Advisory, RTO Documentation, and Vehicle Insurance desk serving Vadnagar, Mahesana, Satlasana, and nearby villages.',
    'footer.services': 'Services',
    'footer.tools': 'Helpful Tools',
    'footer.contactTitle': 'Office & Contact',
    'footer.disclaimerLink': 'Disclaimer & E-E-A-T Policy',
    'footer.eeat': 'Transparency Notice: C. S. Brother Finance is a local loan & RTO facilitation desk. Final loan sanction, interest rates, and insurance policy terms are subject to the respective bank, NBFC, insurer, and RTO rules.',

    'dock.call': 'Call',
    'dock.wa': 'WhatsApp',
    'dock.emi': 'EMI Tool'
  };

  // Store original Gujarati HTML on first load so toggling back is lossless
  var GU_CACHE = {};

  function applyLanguage(lang) {
    $('[data-i18n]').each(function () {
      var $el = $(this);
      var key = $el.data('i18n');
      if (!GU_CACHE[key]) {
        GU_CACHE[key] = $el.html();
      }
      if (lang === 'en' && EN[key]) {
        $el.html(EN[key]);
      } else if (lang === 'gu' && GU_CACHE[key]) {
        $el.html(GU_CACHE[key]);
      }
    });

    $('html').attr('lang', lang === 'en' ? 'en' : 'gu');
    $('.lang-btn').removeClass('active').attr('aria-pressed', 'false');
    $('.lang-btn[data-lang="' + lang + '"]').addClass('active').attr('aria-pressed', 'true');

    try {
      localStorage.setItem('csbf_lang', lang);
    } catch (err) {}
  }

  $(function () {
    // Cache Gujarati defaults immediately
    $('[data-i18n]').each(function () {
      var key = $(this).data('i18n');
      if (key && !GU_CACHE[key]) {
        GU_CACHE[key] = $(this).html();
      }
    });

    var savedLang = 'gu';
    try {
      var stored = localStorage.getItem('csbf_lang');
      if (stored === 'en' || stored === 'gu') {
        savedLang = stored;
      }
    } catch (err) {}

    if (savedLang === 'en') {
      applyLanguage('en');
    }

    $(document).on('click', '.lang-btn', function () {
      var lang = $(this).data('lang');
      applyLanguage(lang);
    });
  });
})(jQuery);
