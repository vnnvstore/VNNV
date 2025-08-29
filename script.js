
let cartCount = 0;

// Loader Management
document.addEventListener('DOMContentLoaded', function() {
  // Show loader for 3 seconds then fade out
  setTimeout(() => {
    const loader = document.getElementById('loader');
    const mainContent = document.getElementById('main-content');
    
    // Fade out loader
    loader.classList.add('fade-out');
    
    // Show main content after loader fades
    setTimeout(() => {
      loader.style.display = 'none';
      mainContent.style.display = 'block';
      mainContent.style.animation = 'fadeIn 0.8s ease-in';
    }, 800);
  }, 3000);
  
  // Initialize other features
  loadWishlist();
});

// Add fade in animation for main content
const fadeInStyles = document.createElement('style');
fadeInStyles.textContent = `
  @keyframes fadeIn {
    from { 
      opacity: 0; 
      transform: translateY(20px); 
    }
    to { 
      opacity: 1; 
      transform: translateY(0); 
    }
  }
`;
document.head.appendChild(fadeInStyles);

// Product modal functionality
let selectedSize = '';
let currentProduct = {};
let selectedWilaya = '';
let selectedCommune = '';

// Algerian Wilayas and Communes data
const algerianLocations = {
  "01": {
    name: "أدرار",
    communes: ["أدرار", "تامست", "شروين", "رقان", "إن زغمير", "تيت", "قصر قدور"]
  },
  "02": {
    name: "الشلف",
    communes: ["الشلف", "تنس", "بنايرية", "الكريمية", "تاجنة", "الصبحة", "حرشون"]
  },
  "03": {
    name: "الأغواط",
    communes: ["الأغواط", "قصر الحيران", "عين ماضي", "تاويالة", "الحويطة", "سيدي مخلوف"]
  },
  "04": {
    name: "أم البواقي",
    communes: ["أم البواقي", "عين البيضاء", "عين الملح", "سيق", "المسكن", "ذهيبة", "الرحبة"]
  },
  "05": {
    name: "باتنة",
    communes: ["باتنة", "عريس", "قايس", "نقاوس", "عزيل عبد القادر", "جرمة", "منعة"]
  },
  "06": {
    name: "بجاية",
    communes: ["بجاية", "أقبو", "خراطة", "سوق الاثنين", "أمالو", "فناية", "تيمزريت"]
  },
  "07": {
    name: "بسكرة",
    communes: ["بسكرة", "طولقة", "أورلال", "جمورة", "ليوة", "زريبة الوادي", "سيدي عقبة"]
  },
  "08": {
    name: "بشار",
    communes: ["بشار", "قنادسة", "العبادلة", "تبلبالة", "إقلي", "كرزاز", "ماشرع الصفا"]
  },
  "09": {
    name: "البليدة",
    communes: ["البليدة", "الأفرون", "بوفاريك", "بني مراد", "المفتاحة", "الشبلي", "وادي العلايق"]
  },
  "10": {
    name: "البويرة",
    communes: ["البويرة", "سور الغزلان", "الأخضرية", "قدارة", "عين بسام", "المعمورة", "العجيبة"]
  },
  "16": {
    name: "الجزائر",
    communes: ["الجزائر الوسطى", "باب الوادي", "القصبة", "وادي قريش", "الحراش", "برج الكيفان", "الدار البيضاء", "رغاية", "خرايسية", "عين طاية"]
  }
};

function openProductPage(button) {
  const product = button.closest('.product');
  const productName = product.querySelector('.product-name').textContent;
  const productPrice = product.querySelector('.product-price').textContent;
  const productImage = product.querySelector('img').src;
  
  currentProduct = {
    name: productName,
    price: productPrice,
    image: productImage
  };
  
  // Set product info in modal
  const titleElement = document.getElementById('product-title');
  const priceElement = document.getElementById('product-price');
  const mainImageElement = document.getElementById('main-product-image');
  
  if (titleElement) titleElement.textContent = productName;
  if (priceElement) priceElement.textContent = productPrice;
  if (mainImageElement) {
    mainImageElement.src = productImage;
    mainImageElement.alt = productName;
  }
  
  // Set individual thumbnail images
  const thumbs = document.querySelectorAll('.thumb-img');
  const productPrefix = currentProduct.image.replace('-1.jpg', '');
  thumbs.forEach((thumb, index) => {
    thumb.src = `${productPrefix}-${index + 1}.jpg`;
    thumb.alt = `${productName} - صورة ${index + 1}`;
  });
  
  // Reset size selection
  selectedSize = '';
  document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('selected'));
  
  // Reset quantity
  const quantityInput = document.getElementById('quantity');
  if (quantityInput) quantityInput.value = 1;
  
  // Show modal
  const modal = document.getElementById('product-modal');
  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeProductModal() {
  document.getElementById('product-modal').style.display = 'none';
  document.body.style.overflow = 'auto';
  selectedSize = '';
  // Product modal closed
}

function selectSize(button) {
  // Remove previous selection
  document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('selected'));
  
  // Add selection to clicked button
  button.classList.add('selected');
  selectedSize = button.dataset.size;
}

function decreaseQty() {
  const qtyInput = document.getElementById('quantity');
  if (qtyInput.value > 1) {
    qtyInput.value = parseInt(qtyInput.value) - 1;
  }
}

function increaseQty() {
  const qtyInput = document.getElementById('quantity');
  qtyInput.value = parseInt(qtyInput.value) + 1;
}

function changeMainImage(thumbnail) {
  // Remove active class from all thumbnails
  document.querySelectorAll('.thumb-img').forEach(thumb => thumb.classList.remove('active'));
  
  // Add active class to clicked thumbnail
  thumbnail.classList.add('active');
  
  // Change main image
  document.getElementById('main-product-image').src = thumbnail.src;
}

// Image Viewer Functions
let currentImageIndex = 0;
let currentProductImages = [];

function openImageViewer() {
  if (!currentProduct) return;
  
  const imageViewer = document.getElementById('image-viewer');
  const viewerImage = document.getElementById('viewer-image');
  const currentImageIndexEl = document.getElementById('current-image-index');
  const totalImagesEl = document.getElementById('total-images');
  
  // Set up product images array
  const productPrefix = currentProduct.image.replace('-1.jpg', '');
  currentProductImages = [
    `${productPrefix}-1.jpg`,
    `${productPrefix}-2.jpg`,
    `${productPrefix}-3.jpg`,
    `${productPrefix}-4.jpg`
  ];
  
  // Find current image index based on main image
  const mainImage = document.getElementById('main-product-image');
  const currentSrc = mainImage.src.split('/').pop();
  currentImageIndex = currentProductImages.findIndex(img => img.includes(currentSrc.replace(/.*\//g, '')));
  if (currentImageIndex === -1) currentImageIndex = 0;
  
  // Set viewer image and counter
  viewerImage.src = currentProductImages[currentImageIndex];
  currentImageIndexEl.textContent = currentImageIndex + 1;
  totalImagesEl.textContent = currentProductImages.length;
  
  // Show viewer
  imageViewer.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeImageViewer() {
  const imageViewer = document.getElementById('image-viewer');
  imageViewer.style.display = 'none';
  document.body.style.overflow = 'auto';
}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % currentProductImages.length;
  updateViewerImage();
}

function previousImage() {
  currentImageIndex = (currentImageIndex - 1 + currentProductImages.length) % currentProductImages.length;
  updateViewerImage();
}

function updateViewerImage() {
  const viewerImage = document.getElementById('viewer-image');
  const currentImageIndexEl = document.getElementById('current-image-index');
  
  viewerImage.src = currentProductImages[currentImageIndex];
  currentImageIndexEl.textContent = currentImageIndex + 1;
}

// Keyboard navigation for image viewer
document.addEventListener('keydown', function(event) {
  const imageViewer = document.getElementById('image-viewer');
  if (imageViewer && imageViewer.style.display === 'flex') {
    if (event.key === 'ArrowRight') {
      nextImage();
    } else if (event.key === 'ArrowLeft') {
      previousImage();
    } else if (event.key === 'Escape') {
      closeImageViewer();
    }
  }
});

function placeOrder() {
  if (!selectedSize) {
    showNotification('يرجى اختيار المقاس', 'error');
    return;
  }
  
  // Close product modal and open order modal
  closeProductModal();
  openOrderModal();
}

// Order Modal Functions
function openOrderModal() {
  const orderModal = document.getElementById('order-modal');
  if (!orderModal) return;
  
  // Set product info in order modal
  const orderProductImage = document.getElementById('order-product-image');
  const orderProductName = document.getElementById('order-product-name');
  const orderProductPrice = document.getElementById('order-product-price');
  const orderProductSize = document.getElementById('order-product-size');
  const orderProductQty = document.getElementById('order-product-qty');
  const orderTotalPrice = document.getElementById('order-total-price');
  
  const quantity = parseInt(document.getElementById('quantity').value || 1);
  const priceText = currentProduct.price;
  const priceNumber = parseInt(priceText.replace(/[^0-9]/g, ''));
  const totalPrice = priceNumber * quantity;
  
  if (orderProductImage) orderProductImage.src = currentProduct.image;
  if (orderProductName) orderProductName.textContent = currentProduct.name;
  if (orderProductPrice) orderProductPrice.textContent = priceText;
  if (orderProductSize) orderProductSize.textContent = `المقاس: ${selectedSize}`;
  if (orderProductQty) orderProductQty.textContent = `الكمية: ${quantity}`;
  if (orderTotalPrice) orderTotalPrice.textContent = `${totalPrice} DA`;
  
  // Initialize location selectors for order form
  initializeOrderLocationSelectors();
  
  // Show modal
  orderModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
  const orderModal = document.getElementById('order-modal');
  if (!orderModal) return;
  
  orderModal.style.display = 'none';
  document.body.style.overflow = 'auto';
  
  // Reset form
  const form = document.querySelector('.order-form');
  if (form) form.reset();
  
  // Reset location selectors
  const communeSelect = document.getElementById('order-commune');
  if (communeSelect) {
    communeSelect.innerHTML = '<option value="">اختر البلدية</option>';
  }
}

// Initialize location selectors for order form
function initializeOrderLocationSelectors() {
  const wilayaSelect = document.getElementById('order-wilaya');
  if (!wilayaSelect) return;
  
  // Clear existing options except first
  wilayaSelect.innerHTML = '<option value="">اختر الولاية</option>';
  
  // Populate wilaya options
  Object.keys(algerianLocations).forEach(code => {
    const option = document.createElement('option');
    option.value = code;
    option.textContent = algerianLocations[code].name;
    wilayaSelect.appendChild(option);
  });
}

function updateOrderCommunes() {
  const wilayaSelect = document.getElementById('order-wilaya');
  const communeSelect = document.getElementById('order-commune');
  
  if (!wilayaSelect || !communeSelect) return;
  
  const selectedWilayaCode = wilayaSelect.value;
  communeSelect.innerHTML = '<option value="">اختر البلدية</option>';
  
  if (selectedWilayaCode && algerianLocations[selectedWilayaCode]) {
    algerianLocations[selectedWilayaCode].communes.forEach(commune => {
      const option = document.createElement('option');
      option.value = commune;
      option.textContent = commune;
      communeSelect.appendChild(option);
    });
  }
}

function submitOrder(event) {
  event.preventDefault();
  
  const form = event.target;
  const formData = new FormData(form);
  
  const orderData = {
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    phone: formData.get('phone'),
    wilaya: formData.get('wilaya'),
    commune: formData.get('commune'),
    deliveryType: formData.get('deliveryType'),
    notes: formData.get('notes'),
    product: {
      name: currentProduct.name,
      price: currentProduct.price,
      size: selectedSize,
      quantity: parseInt(document.getElementById('quantity').value || 1),
      image: currentProduct.image
    }
  };
  
  // Get wilaya name
  const wilayaName = algerianLocations[orderData.wilaya]?.name || 'غير محدد';
  const deliveryTypeText = orderData.deliveryType === 'home' ? 'توصيل للمنزل' : 'استلام من المكتب';
  
  // Show success message with order details
  const orderSummary = `تم تأكيد طلبك:\n\n` +
    `العميل: ${orderData.firstName} ${orderData.lastName}\n` +
    `الهاتف: ${orderData.phone}\n` +
    `المنتج: ${orderData.product.name}\n` +
    `المقاس: ${orderData.product.size}\n` +
    `الكمية: ${orderData.product.quantity}\n` +
    `الموقع: ${wilayaName}, ${orderData.commune}\n` +
    `التوصيل: ${deliveryTypeText}`;
  
  // Send to Telegram
  sendToTelegram(orderData, wilayaName, deliveryTypeText);
  
  // Show success message
  showNotification('تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً', 'success');
  
  // Close modal
  closeOrderModal();
}

// Telegram Integration
async function sendToTelegram(orderData, wilayaName, deliveryTypeText) {
  const BOT_TOKEN = "8259868430:AAFQ-oqYzk-nd3cx47XqUdYhPCRQ9YDeWmM";
  const CHAT_ID = "5794299315";
  
  const priceText = orderData.product.price;
  const priceNumber = parseInt(priceText.replace(/[^0-9]/g, ''));
  const totalPrice = priceNumber * orderData.product.quantity;
  
  const message = `📦 **طلب جديد من VNNV**\n\n` +
    `👤 **بيانات العميل:**\n` +
    `📇 الاسم: ${orderData.firstName} ${orderData.lastName}\n` +
    `📱 الهاتف: ${orderData.phone}\n\n` +
    `👕 **تفاصيل المنتج:**\n` +
    `🏷️ المنتج: ${orderData.product.name}\n` +
    `📏 المقاس: ${orderData.product.size}\n` +
    `🔢 الكمية: ${orderData.product.quantity}\n` +
    `💰 السعر: ${orderData.product.price}\n` +
    `💸 المجموع: ${totalPrice} DA\n\n` +
    `📍 **معلومات التوصيل:**\n` +
    `🏠 الموقع: ${wilayaName}, ${orderData.commune}\n` +
    `🚚 نوع التوصيل: ${deliveryTypeText}\n` +
    (orderData.notes ? `📝 ملاحظات: ${orderData.notes}\n` : '') +
    `\n🕐 **تاريخ الطلب:** ${new Date().toLocaleString('ar-EG')}`;
  
  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: 'Markdown'
      })
    });
    
    if (response.ok) {
      console.log('تم إرسال الطلب إلى تلغرام بنجاح');
    } else {
      console.error('خطأ في إرسال الطلب إلى تلغرام');
    }
  } catch (error) {
    console.error('خطأ في الاتصال بتلغرام:', error);
  }
}

// Cart functionality
function addToCart() {
  cartCount++;
  updateCartDisplay();
  showNotification('Product added to cart!', 'success');
}

function updateCartDisplay() {
  const cartIcon = document.querySelector('.cart-icon');
  let cartCountElement = cartIcon.querySelector('.cart-count');
  
  if (!cartCountElement) {
    cartCountElement = document.createElement('span');
    cartCountElement.className = 'cart-count';
    cartCountElement.style.cssText = `
      position: absolute;
      top: -8px;
      right: -8px;
      background: #666;
      color: white;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      font-size: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
    `;
    cartIcon.style.position = 'relative';
    cartIcon.appendChild(cartCountElement);
  }
  
  cartCountElement.textContent = cartCount;
  cartCountElement.style.display = cartCount > 0 ? 'flex' : 'none';
}

// Menu functionality
document.addEventListener('DOMContentLoaded', function() {
  const menuButton = document.getElementById("menu-button");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  
  if (menuButton) {
    menuButton.addEventListener("click", function () {
      sidebar.classList.toggle("show");
      overlay.classList.toggle("show");
    });
  }
  
  if (overlay) {
    overlay.addEventListener("click", function () {
      sidebar.classList.remove("show");
      this.classList.remove("show");
    });
  }
});

// Search functionality
function toggleSearch() {
  showNotification('Search functionality coming soon!', 'info');
}

// Cart modal functionality
function showCart() {
  if (cartCount === 0) {
    showNotification('Cart is empty!', 'info');
  } else {
    showNotification(`You have ${cartCount} items in cart`, 'success');
  }
}

// Product filtering
function filterProducts(category) {
  const products = document.querySelectorAll('.product');
  const categories = document.querySelectorAll('.category');
  
  // Remove active class from all categories
  categories.forEach(cat => cat.classList.remove('active'));
  
  // Add active class to clicked category
  event.target.classList.add('active');
  
  products.forEach(product => {
    if (category === 'all' || product.dataset.category === category) {
      product.style.display = 'block';
      product.style.animation = 'fadeIn 0.5s ease-in';
    } else {
      product.style.display = 'none';
    }
  });
}

// Wishlist functionality (placeholder)
let wishlist = [];

function loadWishlist() {
  const saved = localStorage.getItem('vnnv-wishlist');
  if (saved) {
    wishlist = JSON.parse(saved);
  }
}

// Notification system
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#666'};
    color: white;
    padding: 15px 20px;
    border-radius: 6px;
    z-index: 3000;
    animation: slideIn 0.3s ease-in;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    font-weight: bold;
    max-width: 300px;
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add notification animations
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(notificationStyles);

// Smooth scrolling for navigation
document.addEventListener('DOMContentLoaded', function() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

// Initialize active category on load
document.addEventListener('DOMContentLoaded', function() {
  const firstCategory = document.querySelector('.category');
  if (firstCategory) {
    firstCategory.classList.add('active');
  }
});
