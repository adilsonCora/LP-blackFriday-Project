APP.controller.LandingPageBf = ClassMaster.extend({
  init () {
    this.setup()
    this.start()
    this.bind()
  },

  setup () {
    this.options = {
      classSlickShelf: 'home-products .main-shelf',
      classSlickMarcas: 'container-texto-brands-bf .av-col-xs-24',
      classSlickCupom: 'container-texto-cupons-bf .av-col-xs-24',
      classSlickCategory: 'container-texto-pos-marcas .av-col-xs-24',
      classSlickDeals: 'av-col-xs-24 .deals-container',
      
    }
  },

  start () {
    this.formCaptacaoLeads()
    this.accordionTexts()
    this.startSlickShelf()
    this.startSlickBrands()
    this.startSlickCupom()
    this.startSlickCategory()
    this.startSlickDeals()
  },

  formCaptacaoLeads() {
  
    function validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email.toLowerCase());
    }
  
    function formatPhone(value) {
      value = value.replace(/\D/g, '');
      if (value.length === 0) return '';
      if (value.length > 11) value = value.slice(0, 11);
    
      if (value.length > 6) {
        return `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
      } else if (value.length > 2) {
        return `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length > 0) {
        return `(${value}`;
      }
      return value;
    }

    function validatePhone(phone) {
      const re = /^\(\d{2}\) \d{4,5}-\d{4}$/;
      return re.test(phone);
    }

    $('#inputPhone').on('input', function(event) {
      const currentValue = $(this).val();
      
      const isDeleting = event.originalEvent.inputType === 'deleteContentBackward';
    
      if (!isDeleting) {
        const formattedValue = formatPhone(currentValue);
        $(this).val(formattedValue);
      }
    });    
  
    $('#formPreBf').submit(function(event) {
      event.preventDefault();
  
      let name = $('#inputName').val();
      let email = $('#inputEmail').val();
      let phone = $('#inputPhone').val();
      let acceptNews = $('#inputAcceptNews').is(':checked');
      let acceptPrivacy = $('#inputAcceptPrivacy').is(':checked');
  
      let formErrors = {
        name: name ? '' : 'Nome é obrigatório',
        email: validateEmail(email) ? '' : 'Email inválido',
        phone: validatePhone(phone) ? '' : 'Telefone inválido. Use o formato (xx) xxxxx-xxxx',
        acceptPrivacy: acceptPrivacy ? '' : 'Você deve aceitar as políticas de privacidade'
      };
  
      $('#errorName').text(formErrors.name);
      $('#errorEmail').text(formErrors.email);
      $('#errorPhone').text(formErrors.phone);
      $('#errorAcceptPrivacy').text(formErrors.acceptPrivacy);
  
      if (Object.values(formErrors).some(error => error !== '')) return;
  
      const formData = {
        name,
        email,
        phone,
        acceptNews,
        acceptPrivacy
      };
  
      fetch('/api/dataentities/BF/documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/vnd.vtex.ds.v10+json'
        },
        body: JSON.stringify(formData)
      })
      .then(response => {
        if (!response.ok) {
          throw new Error('Erro ao enviar dados');
        }
        return response.json();
      })
      .then(data => {
        alert('Cadastro realizado com sucesso!');
        $('#inputName').val('');
        $('#inputEmail').val('');
        $('#inputPhone').val('');
        $('#inputAcceptNews').prop('checked', false);
        $('#inputAcceptPrivacy').prop('checked', false);
        $('.error').text('');
      })
      .catch(error => {
        alert('Houve um erro ao enviar os dados. Tente novamente.');
        console.error('Erro ao enviar dados:', error);
      });
    });
  },
  
  accordionTexts() {
    $('.accordion-title').on('click', function() {
      $(this).toggleClass('opened');
      const content = $(this).next('.accordion-content');
      content.slideToggle()
    });
  },

  startSlickShelf () {
    const { classSlickShelf } = this.options

    const slickOptions = {
      autoplay: false,
      slidesToScroll: 1,
      slidesToShow: 2,
      dots: true,
      arrows: false,
      mobileFirst: true,
      infinite: true,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToScroll: 3,
            slidesToShow: 3,
            dots: true,
            arrows: true
          }
        },
        {
          breakpoint: 992,
          settings: {
            slidesToScroll: 4,
            slidesToShow: 4,
            dots: true,
            arrows: true
          }
        }
      ]
    }

    $(`.${classSlickShelf} > ul`).slick(slickOptions)
    window.addEventListener('resize', () => {
      setTimeout(() => $(`.${classSlickShelf} > ul`).slick('resize'), 500)
    }, { passive: true })
  },

  startSlickBrands () {
    const { classSlickMarcas } = this.options

    const slickOptions = {
      autoplay: false,
      slidesToScroll: 1,
      slidesToShow: 2,
      dots: true,
      arrows: false,
      mobileFirst: true,
      infinite: true,
      centerMode: false,
      variableWidth: true,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToScroll: 3,
            slidesToShow: 3,
            dots: false,
            arrows: true,
            centerMode: false,
            variableWidth: false,
          }
        },
        {
          breakpoint: 992,
          settings: {
            slidesToScroll: 3,
            slidesToShow: 6,
            dots: false,
            arrows: true,
            centerMode: false,
            variableWidth: false,
          }
        }
      ]
    }

    $(`.${classSlickMarcas} > ul`).slick(slickOptions)
    window.addEventListener('resize', () => {
      setTimeout(() => $(`.${classSlickMarcas} > ul`).slick('resize'), 500)
    }, { passive: true })
  },

  startSlickCupom () {
    const { classSlickCupom } = this.options

    const slickOptions = {
      autoplay: false,
      slidesToScroll: 1,
      slidesToShow: 1,
      dots: true,
      arrows: false,
      mobileFirst: true,
      infinite: true,
      centerMode: false,
      variableWidth: true,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToScroll: 1,
            slidesToShow: 1,
            dots: false,
            arrows: true,
            centerMode: false,
            variableWidth: false,
          }
        },
        {
          breakpoint: 992,
          settings: {
            slidesToScroll: 1,
            slidesToShow: 3,
            dots: false,
            arrows: true,
            centerMode: false,
            variableWidth: false,
          }
        }
      ]
    }

    $(`.${classSlickCupom} > ul`).slick(slickOptions)
    window.addEventListener('resize', () => {
      setTimeout(() => $(`.${classSlickCupom} > ul`).slick('resize'), 500)
    }, { passive: true })
  },

  startSlickCategory () {
    const { classSlickCategory } = this.options

    const slickOptions = {
      autoplay: false,
      slidesToScroll: 1,
      slidesToShow: 2,
      dots: true,
      arrows: false,
      mobileFirst: true,
      infinite: true,
      centerMode: false,
      variableWidth: true, 
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToScroll: 1,
            slidesToShow: 3,
            dots: false,
            arrows: false,
            centerMode: false,
            variableWidth: false, 
          }
        },
        {
          breakpoint: 992,
          settings: {
            slidesToScroll: 1,
            slidesToShow: 5,
            dots: false,
            arrows: false,
            centerMode: false,
            variableWidth: false, 
          }
        }
      ]
    }

    $(`.${classSlickCategory} > ul`).slick(slickOptions)
    window.addEventListener('resize', () => {
      setTimeout(() => $(`.${classSlickCategory} > ul`).slick('resize'), 500)
    }, { passive: true })
  },

  startSlickDeals () {
    const { classSlickDeals } = this.options

    const slickOptions = {
      autoplay: false,
      slidesToScroll: 1,
      slidesToShow: 1,
      dots: true,
      arrows: false,
      mobileFirst: true,
      infinite: true,
      centerMode: false,
      variableWidth: true, 
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToScroll: 1,
            slidesToShow: 4,
            dots: false,
            arrows: false,
            centerMode: false,
            variableWidth: false
          }
        },
        {
          breakpoint: 992,
          settings: {
            slidesToScroll: 1,
            slidesToShow: 5,
            centerMode: false,
            variableWidth: false,
            dots: false,
            arrows: false
          }
        }
      ]
    }

    $(`.${classSlickDeals} > ul`).slick(slickOptions)
    window.addEventListener('resize', () => {
      setTimeout(() => $(`.${classSlickDeals} > ul`).slick('resize'), 500)
    }, { passive: true })
  },

  bind () {

  },


})
