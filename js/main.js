/**
 * 红运机械官网 - 主脚本文件
 */

document.addEventListener('DOMContentLoaded', function() {
  
  // ========== Header Scroll Effect ==========
  const header = document.querySelector('.header');
  
  // 页面加载时检查滚动位置
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  }
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ========== Hero Carousel ==========
  const slides = document.querySelectorAll('.hero-slide');
  const progressBars = document.querySelectorAll('.hero-progress-bar');
  const pageNum = document.querySelector('.hero-page-num');
  const prevBtn = document.querySelector('.hero-arrow-prev');
  const nextBtn = document.querySelector('.hero-arrow-next');
  const heroTitle = document.querySelector('.hero-title');
  const heroDesc = document.querySelector('.hero-desc');
  
  // 轮播文字数据
  const slideTexts = [
    {
      title: '30年的混合设备研发及<br>产线集成技术的积累与沉淀',
      desc: '红运为客户研发和定制上料、输送、除尘、排空、计量的个性化解决方案'
    },
    {
      title: '打造全球一流<br>混动装备制造基地',
      desc: '红运为客户研发和定制上料、输送、除尘、排空、计量的个性化解决方案'
    },
    {
      title: '高效混合<br>助力新能源与智能制造',
      desc: '专注粉体、液体输送与混合设备，服务新能源、化工、食品等行业'
    }
  ];
  
  let currentIndex = 0;
  const totalSlides = slides.length;
  const slideDuration = 6000; // 6秒切换
  let autoPlayTimer;

  // 切换到指定幻灯片
  function goToSlide(index) {
    // 停止当前视频
    const currentVideo = slides[currentIndex].querySelector('video');
    if (currentVideo) {
      currentVideo.pause();
      currentVideo.currentTime = 0;
    }

    // 移除当前激活状态
    slides[currentIndex].classList.remove('active');
    progressBars[currentIndex].classList.remove('active');

    // 更新索引
    currentIndex = (index + totalSlides) % totalSlides;

    // 激活新幻灯片
    slides[currentIndex].classList.add('active');
    progressBars[currentIndex].classList.remove('active');
    // 强制重绘以重启动画
    void progressBars[currentIndex].offsetWidth;
    progressBars[currentIndex].classList.add('active');

    // 播放新视频
    const newVideo = slides[currentIndex].querySelector('video');
    if (newVideo) {
      newVideo.play();
    }

    // 更新页码
    pageNum.textContent = String(currentIndex + 1).padStart(2, '0');
    
    // 更新文字内容（带动画）
    heroTitle.classList.add('fade-out');
    heroDesc.classList.add('fade-out');
    
    setTimeout(() => {
      heroTitle.innerHTML = slideTexts[currentIndex].title;
      heroDesc.textContent = slideTexts[currentIndex].desc;
      heroTitle.classList.remove('fade-out');
      heroDesc.classList.remove('fade-out');
      heroTitle.classList.add('fade-in');
      heroDesc.classList.add('fade-in');
      
      setTimeout(() => {
        heroTitle.classList.remove('fade-in');
        heroDesc.classList.remove('fade-in');
      }, 400);
    }, 400);
  }

  // 下一张
  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  // 上一张
  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // 自动播放
  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(nextSlide, slideDuration);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
    }
  }

  // 事件绑定
  prevBtn.addEventListener('click', () => {
    prevSlide();
    startAutoPlay();
  });

  nextBtn.addEventListener('click', () => {
    nextSlide();
    startAutoPlay();
  });

  // 点击进度条切换
  progressBars.forEach((bar, index) => {
    bar.addEventListener('click', () => {
      if (index !== currentIndex) {
        goToSlide(index);
        startAutoPlay();
      }
    });
    bar.style.cursor = 'pointer';
  });

  // 初始化
  startAutoPlay();

  // ========== Dropdown Menu ==========
  const dropdownOverlay = document.getElementById('dropdownOverlay');
  let activeDropdown = null;
  let activeNavItem = null;
  let dropdownTimeout = null;
  
  // 关于红运下拉菜单
  const navItemAbout = document.querySelector('.nav-item.has-dropdown:first-child');
  const dropdownAbout = document.getElementById('dropdownAbout');
  
  // 行业解决方案下拉菜单
  const navItemSolutions = document.getElementById('navSolutions');
  const dropdownSolutions = document.getElementById('dropdownSolutions');
  
  // 产品中心下拉菜单
  const navItemProducts = document.getElementById('navProducts');
  const dropdownProducts = document.getElementById('dropdownProducts');
  
  function openDropdown(navItem, dropdown) {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
      dropdownTimeout = null;
    }
    // 关闭其他下拉菜单
    if (activeDropdown && activeDropdown !== dropdown) {
      activeDropdown.classList.remove('active');
      if (activeNavItem) activeNavItem.classList.remove('active');
    }
    dropdown.classList.add('active');
    dropdownOverlay.classList.add('active');
    navItem.classList.add('active');
    header.classList.add('scrolled');
    activeDropdown = dropdown;
    activeNavItem = navItem;
    
    // 产品中心打开时默认显示第二级
    if (dropdown === dropdownProducts) {
      const level2 = document.getElementById('productsLevel2Metering');
      level2.classList.add('visible');
    }
  }
  
  // 联系我们悬停状态
  let contactHovered = false;
  
  function closeAllDropdowns() {
    if (activeDropdown) {
      activeDropdown.classList.remove('active');
    }
    dropdownOverlay.classList.remove('active');
    if (activeNavItem) {
      activeNavItem.classList.remove('active');
    }
    activeDropdown = null;
    activeNavItem = null;
    // 只有在联系我们没有被悬停时才移除scrolled
    if (window.scrollY <= 50 && !contactHovered) {
      header.classList.remove('scrolled');
    }
  }
  
  function scheduleClose() {
    dropdownTimeout = setTimeout(() => {
      closeAllDropdowns();
    }, 150);
  }
  
  function cancelClose() {
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
      dropdownTimeout = null;
    }
  }
  
  // 关于红运
  navItemAbout.addEventListener('mouseenter', () => openDropdown(navItemAbout, dropdownAbout));
  navItemAbout.addEventListener('mouseleave', scheduleClose);
  dropdownAbout.addEventListener('mouseenter', cancelClose);
  dropdownAbout.addEventListener('mouseleave', scheduleClose);
  dropdownAbout.querySelector('.dropdown-close').addEventListener('click', closeAllDropdowns);
  
  // 行业解决方案
  navItemSolutions.addEventListener('mouseenter', () => openDropdown(navItemSolutions, dropdownSolutions));
  navItemSolutions.addEventListener('mouseleave', scheduleClose);
  dropdownSolutions.addEventListener('mouseenter', cancelClose);
  dropdownSolutions.addEventListener('mouseleave', scheduleClose);
  dropdownSolutions.querySelector('.dropdown-close').addEventListener('click', closeAllDropdowns);
  
  // 产品中心
  navItemProducts.addEventListener('mouseenter', () => openDropdown(navItemProducts, dropdownProducts));
  navItemProducts.addEventListener('mouseleave', scheduleClose);
  dropdownProducts.addEventListener('mouseenter', cancelClose);
  dropdownProducts.addEventListener('mouseleave', scheduleClose);
  dropdownProducts.querySelector('.dropdown-close').addEventListener('click', closeAllDropdowns);
  
  // 点击遮罩层关闭
  dropdownOverlay.addEventListener('click', closeAllDropdowns);
  
  // 联系我们 - 悬停效果（无下拉）
  const navItemContact = document.querySelector('.nav-item:last-child');
  
  navItemContact.addEventListener('mouseenter', () => {
    contactHovered = true;
    // 取消下拉菜单的延迟关闭
    if (dropdownTimeout) {
      clearTimeout(dropdownTimeout);
      dropdownTimeout = null;
    }
    // 关闭所有下拉菜单但保持header白色
    if (activeDropdown) {
      activeDropdown.classList.remove('active');
      dropdownOverlay.classList.remove('active');
      if (activeNavItem) activeNavItem.classList.remove('active');
      activeDropdown = null;
      activeNavItem = null;
    }
    header.classList.add('scrolled');
  });
  
  navItemContact.addEventListener('mouseleave', () => {
    contactHovered = false;
    if (window.scrollY <= 50 && !activeDropdown) {
      header.classList.remove('scrolled');
    }
  });
  
  // 关于红运 - 下拉菜单项交互
  const dropdownItemsLeft = dropdownAbout.querySelectorAll('.dropdown-col-left .dropdown-item');
  const dropdownColMiddle = dropdownAbout.querySelector('.dropdown-col-middle');
  const firstItem = dropdownItemsLeft[0]; // 公司介绍
  
  // 悬停到"公司介绍"时显示中间列
  firstItem.addEventListener('mouseenter', () => {
    dropdownColMiddle.classList.add('visible');
    dropdownItemsLeft.forEach(i => i.classList.remove('active'));
    firstItem.classList.add('active');
  });
  
  // 悬停到其他左侧项时隐藏中间列
  dropdownItemsLeft.forEach((item, index) => {
    if (index > 0) {
      item.addEventListener('mouseenter', () => {
        dropdownColMiddle.classList.remove('visible');
        dropdownItemsLeft.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
      });
    }
  });

  // ========== 产品中心 - 多级导航交互 ==========
  const productsLevel1 = document.getElementById('productsLevel1');
  const productsLevel2 = document.getElementById('productsLevel2Metering');
  const productsLevel3 = document.getElementById('productsLevel3Feeding');
  const productsLevel3Sub = document.getElementById('productsLevel3FeedingSub');
  const productsBackBtn = document.getElementById('dropdownProductsBack');
  
  // 第一级项目
  const level1Items = productsLevel1.querySelectorAll('.dropdown-item');
  
  // 悬停第一级项目时显示对应的第二级
  level1Items.forEach(item => {
    item.addEventListener('mouseenter', () => {
      // 移除所有active
      level1Items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      // 显示第二级
      productsLevel2.classList.add('visible');
    });
  });
  
  // 第二级项目 - 点击进入第三级
  const level2Items = productsLevel2.querySelectorAll('.dropdown-item');
  
  level2Items.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // 进入第三级模式
      dropdownProducts.classList.add('level3-active');
      
      // 显示返回按钮
      productsBackBtn.classList.add('visible');
      
      // 显示第三级
      productsLevel3.classList.add('visible');
      productsLevel3Sub.classList.add('visible');
      
      // 设置第三级左列的active状态
      const level3Items = productsLevel3.querySelectorAll('.dropdown-item');
      level3Items.forEach(i => i.classList.remove('active'));
      level3Items[0].classList.add('active');
    });
  });
  
  // 第三级左列项目 - 悬停切换右侧内容
  const level3LeftItems = productsLevel3.querySelectorAll('.dropdown-item');
  
  level3LeftItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      level3LeftItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });
  
  // 返回上级按钮
  productsBackBtn.addEventListener('click', () => {
    // 退出第三级模式
    dropdownProducts.classList.remove('level3-active');
    
    // 隐藏返回按钮
    productsBackBtn.classList.remove('visible');
    
    // 隐藏第三级
    productsLevel3.classList.remove('visible');
    productsLevel3Sub.classList.remove('visible');
  });
  
  // 产品中心下拉菜单关闭时重置状态
  function resetProductsDropdown() {
    dropdownProducts.classList.remove('level3-active');
    productsBackBtn.classList.remove('visible');
    productsLevel3.classList.remove('visible');
    productsLevel3Sub.classList.remove('visible');
    productsLevel2.classList.remove('visible');
    
    // 重置active状态
    level1Items.forEach(i => i.classList.remove('active'));
    level1Items[0].classList.add('active');
  }
  
  // 监听产品中心下拉菜单关闭
  const originalCloseAllDropdowns = closeAllDropdowns;
  closeAllDropdowns = function() {
    resetProductsDropdown();
    originalCloseAllDropdowns();
  };

  // ========== Language Switch ==========
  const langBtns = document.querySelectorAll('.lang-btn');
  
  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // 移除所有active
      langBtns.forEach(b => b.classList.remove('active'));
      // 添加当前active
      btn.classList.add('active');
      
      const lang = btn.dataset.lang;
      console.log('切换语言:', lang);
      // 这里可以添加实际的语言切换逻辑
    });
  });

  // ========== Search Overlay ==========
  const searchBtn = document.querySelector('.btn-search');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = searchOverlay.querySelector('.search-input');

  // 打开搜索
  searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    // 延迟聚焦，等待动画
    setTimeout(() => {
      searchInput.focus();
    }, 100);
  });

  // 关闭搜索
  function closeSearch() {
    searchOverlay.classList.remove('active');
    document.body.style.overflow = '';
    searchInput.value = '';
  }

  searchClose.addEventListener('click', closeSearch);

  // 点击背景关闭
  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
      closeSearch();
    }
  });

  // ESC 键关闭
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
      closeSearch();
    }
  });

  // ========== About Stats Counter Animation ==========
  const aboutSection = document.querySelector('.about');
  const statNumbers = document.querySelectorAll('.about-stat-number');
  let statsAnimated = false;

  function animateNumber(element, target, duration = 2000) {
    const isDecimal = target.toString().includes('.');
    const startTime = performance.now();
    const startValue = 0;
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // easeOutQuart 缓动函数
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const currentValue = startValue + (target - startValue) * easeProgress;
      
      if (isDecimal) {
        element.textContent = currentValue.toFixed(1);
      } else {
        element.textContent = Math.floor(currentValue).toLocaleString();
      }
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        // 确保最终值正确
        if (isDecimal) {
          element.textContent = target.toFixed(1);
        } else {
          element.textContent = target.toLocaleString();
        }
      }
    }
    
    requestAnimationFrame(update);
  }

  function startStatsAnimation() {
    if (statsAnimated) return;
    statsAnimated = true;
    
    statNumbers.forEach(num => {
      const target = parseFloat(num.dataset.target);
      animateNumber(num, target);
    });
  }

  // Intersection Observer 监听
  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startStatsAnimation();
        aboutObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.3
  });

  if (aboutSection) {
    aboutObserver.observe(aboutSection);
  }

  // ========== Strength Stats Counter Animation ==========
  const strengthSection = document.querySelector('.strength');
  const strengthNumbers = document.querySelectorAll('.strength-stat-number');
  let strengthAnimated = false;

  function animateStrengthNumber(element, target, duration = 2000) {
    const startTime = performance.now();
    const startValue = 0;
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // easeOutQuart 缓动函数
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const currentValue = startValue + (target - startValue) * easeProgress;
      
      element.textContent = Math.floor(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target;
      }
    }
    
    requestAnimationFrame(update);
  }

  function startStrengthAnimation() {
    if (strengthAnimated) return;
    strengthAnimated = true;
    
    strengthNumbers.forEach(num => {
      const target = parseInt(num.dataset.target);
      animateStrengthNumber(num, target);
    });
  }

  // Intersection Observer 监听
  const strengthObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startStrengthAnimation();
        strengthObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.3
  });

  if (strengthSection) {
    strengthObserver.observe(strengthSection);
  }

  // ========== Fixed Side Buttons ==========
  const fixedSideBtns = document.querySelector('.fixed-side-btns');
  const backToTopBtn = document.querySelector('.fixed-btn-top');
  const heroHeight = document.querySelector('.hero')?.offsetHeight || 660;
  
  // 页面加载时检查滚动位置
  if (window.scrollY > heroHeight) {
    fixedSideBtns.classList.add('visible');
  }
  
  // 滚动超过第一屏显示按钮
  window.addEventListener('scroll', () => {
    if (window.scrollY > heroHeight) {
      fixedSideBtns.classList.add('visible');
    } else {
      fixedSideBtns.classList.remove('visible');
    }
  });
  
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
