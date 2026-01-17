
      // Funcionalidades para la Navbar de Tienda de Productos Personalizados

// 1. Toggle del menú móvil
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', function() {
        // Alternar visibilidad del menú móvil
        mobileMenu.classList.toggle('hidden');
        
        // Cambiar ícono entre hamburguesa y X
        const icon = this.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// 2. Cerrar menú móvil al hacer clic en un enlace
const mobileLinks = document.querySelectorAll('#mobile-menu a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        if (mobileMenuButton) {
            const icon = mobileMenuButton.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// 3. Funcionalidad básica del dropdown en desktop
const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(dropdown => {
    const button = dropdown.querySelector('button');
    const menu = dropdown.querySelector('.dropdown-menu');
    
    if (button && menu) {
        // Mostrar al hacer hover
        dropdown.addEventListener('mouseenter', () => {
            menu.classList.remove('hidden');
        });
        
        // Ocultar al salir
        dropdown.addEventListener('mouseleave', () => {
            menu.classList.add('hidden');
        });
        
        // Para dispositivos táctiles
        button.addEventListener('click', (e) => {
            if (window.innerWidth < 768) {
                e.preventDefault();
                menu.classList.toggle('hidden');
            }
        });
    }
});

// 4. Funcionalidad básica del buscador
const searchInput = document.querySelector('input[type="text"][placeholder*="Buscar"]');
if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const searchTerm = this.value.trim();
            if (searchTerm) {
                // Simular búsqueda (en una aplicación real, esto redirigiría a una página de resultados)
                alert(`Buscando: "${searchTerm}"\n\nEsta funcionalidad conectaría con el backend en una implementación real.`);
                this.value = ''; // Limpiar campo después de buscar
            }
        }
    });
}

// 5. Simulación del carrito de compras
const cartCountElement = document.querySelector('.cart-count');
let cartCount = 3; // Valor inicial

// Función para actualizar el contador del carrito
function updateCartCount(change) {
    cartCount += change;
    if (cartCount < 0) cartCount = 0;
    
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        
        // Ocultar el contador si está en 0
        if (cartCount === 0) {
            cartCountElement.style.display = 'none';
        } else {
            cartCountElement.style.display = 'flex';
        }
    }
}

// Añadir productos al carrito (simulación)
function addToCart(productName) {
    updateCartCount(1);
    showNotification(`¡${productName} añadido al carrito!`);
}

// Quitar productos del carrito
function removeFromCart() {
    if (cartCount > 0) {
        updateCartCount(-1);
        showNotification('Producto eliminado del carrito');
    }
}

// 6. Notificaciones del sistema
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 transform transition-transform duration-300 translate-y-0';
    notification.textContent = message;
    
    // Añadir a la página
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.classList.add('translate-y-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 7. Simulación de login/logout
const userIcon = document.querySelector('a[href="#"] .fa-user-circle');
if (userIcon) {
    let isLoggedIn = false;
    
    userIcon.closest('a').addEventListener('click', function(e) {
        e.preventDefault();
        
        if (!isLoggedIn) {
            // Simular login
            isLoggedIn = true;
            showNotification('¡Sesión iniciada! Bienvenido/a');
            
            // Cambiar ícono a indicar sesión activa
            userIcon.classList.remove('fa-user-circle');
            userIcon.classList.add('fa-user-check');
            userIcon.classList.add('text-green-500');
        } else {
            // Simular logout
            isLoggedIn = false;
            showNotification('Sesión cerrada. ¡Vuelve pronto!');
            
            // Restaurar ícono original
            userIcon.classList.remove('fa-user-check');
            userIcon.classList.remove('text-green-500');
            userIcon.classList.add('fa-user-circle');
        }
    });
}

// 8. Funcionalidad para añadir productos desde la página de demostración
document.addEventListener('DOMContentLoaded', function() {
    // Añadir event listeners a los productos de ejemplo
    const productCards = document.querySelectorAll('.border.border-gray-200.rounded.p-4');
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const productName = this.querySelector('p').textContent;
            addToCart(productName);
            
            // Efecto visual al añadir al carrito
            this.classList.add('bg-purple-50', 'border-purple-300');
            setTimeout(() => {
                this.classList.remove('bg-purple-50', 'border-purple-300');
            }, 500);
        });
    });
});

// 9. Cerrar menús al hacer clic fuera de ellos
document.addEventListener('click', function(event) {
    // Cerrar dropdowns si se hace clic fuera de ellos
    dropdowns.forEach(dropdown => {
        const menu = dropdown.querySelector('.dropdown-menu');
        if (menu && !dropdown.contains(event.target)) {
            menu.classList.add('hidden');
        }
    });
    
    // Cerrar menú móvil si se hace clic fuera (solo en móvil)
    if (window.innerWidth < 768 && mobileMenu && !mobileMenuButton.contains(event.target) && !mobileMenu.contains(event.target)) {
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuButton.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    }
});

// 10. Función para vaciar el carrito
function emptyCart() {
    const previousCount = cartCount;
    cartCount = 0;
    
    if (cartCountElement) {
        cartCountElement.textContent = '0';
        cartCountElement.style.display = 'none';
    }
    
    showNotification(`Se han eliminado ${previousCount} productos del carrito`);
}

// 11. Navegación activa - Resaltar elemento de menú actual
function setActiveNavItem() {
    const currentPath = window.location.pathname || '/';
    const navLinks = document.querySelectorAll('nav a[href]:not(.dropdown-menu a)');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        // Si es la página actual, añadir clase activa
        if (linkPath === currentPath || (linkPath === '#' && currentPath === '/')) {
            link.classList.add('text-purple-600', 'font-semibold');
            link.classList.remove('text-gray-700', 'hover:text-purple-600');
        }
    });
}

// Inicializar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    setActiveNavItem();
    
    // Añadir botón para vaciar carrito (solo para demostración)
    if (cartCountElement) {
        const emptyCartBtn = document.createElement('button');
        emptyCartBtn.className = 'ml-20 text-xs text-red-500 hover:text-red-700 underline';
        emptyCartBtn.textContent = '(vaciar)';
        emptyCartBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            emptyCart();
        });
        
        cartCountElement.parentNode.parentNode.appendChild(emptyCartBtn);
    }
});

// 12. Optimización para diferentes tamaños de pantalla
window.addEventListener('resize', function() {
    // Cerrar menú móvil al cambiar a pantalla grande
    if (window.innerWidth >= 768 && mobileMenu) {
        mobileMenu.classList.add('hidden');
        if (mobileMenuButton) {
            const icon = mobileMenuButton.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    }
    
    // Asegurar que dropdowns estén cerrados en móvil
    if (window.innerWidth < 768) {
        dropdowns.forEach(dropdown => {
            const menu = dropdown.querySelector('.dropdown-menu');
            if (menu) {
                menu.classList.add('hidden');
            }
        });
    }
});