document.addEventListener('DOMContentLoaded', function () {

  /* ================= NAVBAR SCROLL STYLE ================= */
  var nav = document.getElementById('mainNav');
  function handleNavScroll(){
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll();

  /* ================= ACTIVE NAV LINK ON SCROLL ================= */
  var sections = document.querySelectorAll('section[id], header[id]');
  var navLinks = document.querySelectorAll('.main-nav-links .nav-link');
  function setActiveLink(){
    var currentY = window.scrollY + 140;
    var currentId = '';
    sections.forEach(function(sec){
      if (sec.offsetTop <= currentY) currentId = sec.id;
    });
    navLinks.forEach(function(link){
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) link.classList.add('active');
    });
  }
  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  /* ================= SMOOTH SCROLL (fallback for older browsers) ================= */
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      var targetId = this.getAttribute('href');
      if (targetId.length > 1){
        var target = document.querySelector(targetId);
        if (target){
          e.preventDefault();
          var offset = 90;
          var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ================= SCROLL REVEAL ================= */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window){
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry, i){
        if (entry.isIntersecting){
          setTimeout(function(){ entry.target.classList.add('in-view'); }, i % 6 * 60);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function(el){ observer.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('in-view'); });
  }

  /* ================= ANIMATED COUNTERS ================= */
  var counters = document.querySelectorAll('.stat-num');
  function animateCounter(el){
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var duration = 1400;
    var startTime = null;
    function step(timestamp){
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window){
    var counterObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function(c){ counterObserver.observe(c); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ================= PRODUCT CATEGORY FILTER ================= */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var productCols = document.querySelectorAll('.product-col');
  filterBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      filterBtns.forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');
      productCols.forEach(function(col){
        var cat = col.getAttribute('data-category');
        if (filter === 'all' || cat === filter) col.classList.remove('hide');
        else col.classList.add('hide');
      });
    });
  });

  /* ================= MATERIAL SEARCH SUGGESTIONS ================= */
  var searchIndex = [
    { name: 'Wash Basins', icon: 'bi-droplet-half', target: '#sanitaryware' },
    { name: 'Western Toilets', icon: 'bi-house-gear', target: '#sanitaryware' },
    { name: 'Health Faucets', icon: 'bi-droplet', target: '#sanitaryware' },
    { name: 'Bath Tubs', icon: 'bi-water', target: '#sanitaryware' },
    { name: 'Wall Mixers', icon: 'bi-sliders', target: '#sanitaryware' },
    { name: 'Shower Panels', icon: 'bi-cloud-rain-fill', target: '#sanitaryware' },
    { name: 'Urinals', icon: 'bi-person-standing', target: '#sanitaryware' },
    { name: 'Bidets', icon: 'bi-circle-square', target: '#sanitaryware' },
    { name: 'Concealed Cisterns', icon: 'bi-archive-fill', target: '#sanitaryware' },
    { name: 'Kitchen Sinks', icon: 'bi-cup-hot-fill', target: '#sanitaryware' },
    { name: 'CP Fittings', icon: 'bi-gear-fill', target: '#sanitaryware' },
    { name: 'Bathroom Accessories', icon: 'bi-basket3-fill', target: '#sanitaryware' },
    { name: 'Marine Plywood', icon: 'bi-layers-fill', target: '#plywood' },
    { name: 'BWP Plywood', icon: 'bi-layers-fill', target: '#plywood' },
    { name: 'Blockboard', icon: 'bi-layers-fill', target: '#plywood' },
    { name: 'MDF Board', icon: 'bi-layers-fill', target: '#plywood' },
    { name: 'Particle Board', icon: 'bi-layers-fill', target: '#plywood' },
    { name: 'Flush Doors', icon: 'bi-door-closed-fill', target: '#plywood' },
    { name: 'Laminates', icon: 'bi-grid-3x2-gap-fill', target: '#plywood' },
    { name: 'Veneer Sheets', icon: 'bi-layers', target: '#plywood' },
    { name: 'Tiles & Marble', icon: 'bi-grid-3x3-gap-fill', target: '#categories' },
    { name: 'Waterproofing', icon: 'bi-umbrella-fill', target: '#categories' },
    { name: 'Paints & Finishing', icon: 'bi-palette-fill', target: '#categories' },
    { name: 'Adhesives & Chemicals', icon: 'bi-droplet-fill', target: '#categories' },
    { name: 'Hardware & Fittings', icon: 'bi-tools', target: '#categories' },
    { name: 'Electrical Materials', icon: 'bi-plug-fill', target: '#categories' },
    { name: 'Cement & Building Material', icon: 'bi-bricks', target: '#categories' }
  ];
  var searchInput = document.getElementById('materialSearchInput');
  var suggestionsBox = document.getElementById('searchSuggestions');
  var searchBtn = document.getElementById('materialSearchBtn');

  function renderSuggestions(query){
    var q = query.trim().toLowerCase();
    if (!q){ suggestionsBox.classList.remove('show'); suggestionsBox.innerHTML=''; return; }
    var matches = searchIndex.filter(function(item){ return item.name.toLowerCase().indexOf(q) !== -1; });
    if (matches.length === 0){
      suggestionsBox.innerHTML = '<div class="sugg-empty">No matches. Try "screws", "TMT", "cement"...</div>';
    } else {
      suggestionsBox.innerHTML = matches.slice(0, 8).map(function(item){
        return '<div class="sugg-item" data-target="' + item.target + '"><i class="bi ' + item.icon + '"></i>' + item.name + '</div>';
      }).join('');
    }
    suggestionsBox.classList.add('show');
  }

  if (searchInput){
    searchInput.addEventListener('input', function(){ renderSuggestions(this.value); });
    searchInput.addEventListener('focus', function(){ if (this.value) renderSuggestions(this.value); });
    document.addEventListener('click', function(e){
      if (!e.target.closest('.material-search-bar') && !e.target.closest('.search-suggestions')){
        suggestionsBox.classList.remove('show');
      }
    });
    suggestionsBox.addEventListener('click', function(e){
      var item = e.target.closest('.sugg-item');
      if (item){
        var target = document.querySelector(item.getAttribute('data-target'));
        if (target){
          var top = target.getBoundingClientRect().top + window.pageYOffset - 90;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
        suggestionsBox.classList.remove('show');
        searchInput.value = item.textContent.trim();
      }
    });
  }
  if (searchBtn){
    searchBtn.addEventListener('click', function(){
      var q = searchInput.value.trim().toLowerCase();
      if (!q){ document.querySelector('#categories').scrollIntoView({behavior:'smooth'}); return; }
      var match = searchIndex.find(function(item){ return item.name.toLowerCase().indexOf(q) !== -1; });
      var target = document.querySelector(match ? match.target : '#products');
      var top = target.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  }

  /* ================= GET PRICE -> QUOTE MODAL ================= */
  var quoteModalEl = document.getElementById('quoteModal');
  var quoteModal = quoteModalEl ? new bootstrap.Modal(quoteModalEl) : null;
  var modalProductField = document.getElementById('modalProductField');
  document.querySelectorAll('.get-price-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var product = btn.getAttribute('data-product') || '';
      if (modalProductField) modalProductField.value = product;
      if (quoteModal) quoteModal.show();
    });
  });

  /* ================= FORM VALIDATION (Quote Section Form) ================= */
  function validateForm(form, successEl){
    var valid = true;
    var fields = form.querySelectorAll('input[required], select[required], textarea[required]');
    fields.forEach(function(field){
      field.classList.remove('is-invalid');
      var value = field.value.trim();
      var fieldValid = value !== '';
      if (fieldValid && field.hasAttribute('pattern')){
        var pattern = new RegExp('^(?:' + field.getAttribute('pattern') + ')$');
        fieldValid = pattern.test(value);
      }
      if (fieldValid && field.type === 'email'){
        fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      }
      if (!fieldValid){
        field.classList.add('is-invalid');
        valid = false;
      }
    });
    return valid;
  }

  var quoteForm = document.getElementById('quoteForm');
  var quoteSuccess = document.getElementById('quoteSuccess');
  if (quoteForm){
    quoteForm.addEventListener('submit', function(e){
      e.preventDefault();
      if (validateForm(quoteForm, quoteSuccess)){
        quoteSuccess.classList.add('show');
        quoteForm.reset();
        setTimeout(function(){ quoteSuccess.classList.remove('show'); }, 6000);
      }
    });
    quoteForm.querySelectorAll('input, select, textarea').forEach(function(field){
      field.addEventListener('input', function(){ field.classList.remove('is-invalid'); });
    });
  }

  var modalQuoteForm = document.getElementById('modalQuoteForm');
  var modalQuoteSuccess = document.getElementById('modalQuoteSuccess');
  if (modalQuoteForm){
    modalQuoteForm.addEventListener('submit', function(e){
      e.preventDefault();
      if (validateForm(modalQuoteForm, modalQuoteSuccess)){
        modalQuoteSuccess.classList.add('show');
        var savedProduct = modalProductField.value;
        modalQuoteForm.reset();
        modalProductField.value = savedProduct;
        setTimeout(function(){
          modalQuoteSuccess.classList.remove('show');
          if (quoteModal) quoteModal.hide();
        }, 2200);
      }
    });
    modalQuoteForm.querySelectorAll('input').forEach(function(field){
      field.addEventListener('input', function(){ field.classList.remove('is-invalid'); });
    });
  }

  document.querySelectorAll('.service-request-form').forEach(function(serviceForm){
    var serviceSuccess = serviceForm.querySelector('.service-success');
    serviceForm.addEventListener('submit', function(e){
      e.preventDefault();
      if (validateForm(serviceForm, serviceSuccess)){
        if (serviceSuccess) serviceSuccess.classList.add('show');
        serviceForm.reset();
        setTimeout(function(){
          if (serviceSuccess) serviceSuccess.classList.remove('show');
        }, 6000);
      }
    });
    serviceForm.querySelectorAll('input, select, textarea').forEach(function(field){
      field.addEventListener('input', function(){ field.classList.remove('is-invalid'); });
      field.addEventListener('change', function(){ field.classList.remove('is-invalid'); });
    });
  });

  /* ================= TESTIMONIALS SLIDER ================= */
  var track = document.getElementById('testimonialTrack');
  var slides = track ? track.querySelectorAll('.testimonial-slide') : [];
  var dotsWrap = document.getElementById('testDots');
  var currentSlide = 0;
  var testTimer;

  if (track && slides.length){
    slides.forEach(function(_, i){
      var dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', function(){ goToSlide(i); });
      dotsWrap.appendChild(dot);
    });

    function updateSlide(){
      track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
      dotsWrap.querySelectorAll('span').forEach(function(d, i){
        d.classList.toggle('active', i === currentSlide);
      });
    }
    function goToSlide(i){
      currentSlide = (i + slides.length) % slides.length;
      updateSlide();
      resetTestTimer();
    }
    function resetTestTimer(){
      clearInterval(testTimer);
      testTimer = setInterval(function(){ goToSlide(currentSlide + 1); }, 5500);
    }
    document.getElementById('testPrev').addEventListener('click', function(){ goToSlide(currentSlide - 1); });
    document.getElementById('testNext').addEventListener('click', function(){ goToSlide(currentSlide + 1); });
    resetTestTimer();
  }

  /* ================= BACK TO TOP ================= */
  var backToTop = document.getElementById('backToTop');
  if (backToTop){
    window.addEventListener('scroll', function(){
      if (window.scrollY > 500) backToTop.classList.add('show');
      else backToTop.classList.remove('show');
    });
    backToTop.addEventListener('click', function(){
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
