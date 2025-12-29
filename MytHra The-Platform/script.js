document.addEventListener("DOMContentLoaded", function () {
  // Hamburger menü için elemanları seç
  const menuToggle = document.getElementById("hamburger");
  const menu = document.getElementById("menu");

  // Menü açma/kapama işlevi
  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      menu.classList.toggle("active");
    });
  } else {
    console.error("Hamburger menü bulunamdadı.");
  }
  // Blog yükleme kodunu sadece blog.html sayfasında değilse çalıştır
  const isBlogPage = window.location.pathname.includes('blog.html');
  
  if (!isBlogPage) {
    const blogContainer = document.getElementById("blog-container");
    if (blogContainer) {
      fetch("data.json")
        .then(response => {
          if (!response.ok) {
            throw new Error("JSON verisi yüklenemedi.");
          }
          return response.json();
        })
        .then(data => {
          data.forEach(blog => {
            const blogCard = document.createElement("div");
            blogCard.className = "card";
            blogCard.innerHTML = `
              <img src="${blog.image}" alt="Blog Resmi">
              <h2>${blog.title}</h2>
              <p>${blog.content.substring(0, 100)}...</p>
              <a href="blog.html?post=${blog.id}">Daha Fazla Oku</a>
            `;
            blogContainer.appendChild(blogCard);
          });
        })
        .catch(error => {
          console.error("Hata:", error);
          if (blogContainer) {
            blogContainer.innerHTML = "<p>Blog yüklenirken bir hata oluştu.</p>";
          }
        });
    }
  } else {
    // Blog detay sayfası için - sadece blog.html'de olmayan elementler varsa çalıştır
    const blogId = new URLSearchParams(window.location.search).get('post');
    const blogTitleElement = document.getElementById('blog-title');
    const blogImageElement = document.getElementById('blog-image');
    const blogContentElement = document.getElementById('blog-content');
    
    // Bu elementler sadece blog.html dışındaki sayfalarda varsa çalıştır
    if (blogId && blogTitleElement && blogImageElement && blogContentElement) {
      fetch('data.json')
        .then(response => response.json())
        .then(data => {
          const blog = data.find(b => b.id === parseInt(blogId));
          if (blog) {
            blogTitleElement.innerText = blog.title;
            blogImageElement.src = blog.image;
            blogContentElement.innerText = blog.content;
          } else {
            blogContentElement.innerText = "Blog bulunamadı.";
          }
        })
        .catch(error => console.error("JSON verisi yüklenemedi.", error));
    }
  }

    const darkModeToggle = document.getElementById("dark-mode-toggle");
    const body = document.body;
  
    // Toggle butonu mevcut mu kontrol et
    if (darkModeToggle) {
      // LocalStorage'dan karanlık mod durumunu al
      const darkMode = localStorage.getItem("darkMode");
    
      if (darkMode === "enabled") {
        body.classList.add("dark-mode");
      }
    
      // Karanlık mod düğmesine tıklandığında durum değiştir
      darkModeToggle.addEventListener("click", function () {
        body.classList.toggle("dark-mode");
        const isDarkMode = body.classList.contains("dark-mode");
    
        if (isDarkMode) {
          localStorage.setItem("darkMode", "enabled");
        } else {
          localStorage.setItem("darkMode", "disabled");
        }
      });
    }

  // Slider functionality
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  const sliderWrapper = document.querySelector('.slider-wrapper');
  let currentSlide = 0;
  let slideInterval;

  // Slider'ın mevcut olup olmadığını kontrol et
  if (slides.length > 0) {
    // Slide göster
    function showSlide(index) {
      slides.forEach((slide) => slide.classList.remove('active'));
      slides[index].classList.add('active');
      if (sliderWrapper) {
        sliderWrapper.style.transform = `translateX(-${index * 100}%)`;
      }

      // Dot'ları güncelle
      dots.forEach((dot, i) => {
        dot.classList.remove('active');
        if (i === index) {
          dot.classList.add('active');
        }
      });

      currentSlide = index;
    }

    // Sonraki slide
    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }

    // Önceki slide
    function prevSlide() {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    }

    // Otomatik geçiş başlat
    function startAutoSlide() {
      slideInterval = setInterval(nextSlide, 5000); // 5 saniyede bir geçiş
    }

    // Otomatik geçişi durdur
    function stopAutoSlide() {
      clearInterval(slideInterval);
    }

    // Buton event listener'ları
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoSlide();
        startAutoSlide();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoSlide();
        startAutoSlide();
      });
    }

    // Dot event listener'ları
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showSlide(index);
        stopAutoSlide();
        startAutoSlide();
      });
    });

    // Mouse hover'da otomatik geçişi durdur
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
      sliderContainer.addEventListener('mouseenter', stopAutoSlide);
      sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }

    // İlk slide'ı göster ve otomatik geçişi başlat
    showSlide(0);
    startAutoSlide();
  }

  });
  