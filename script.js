/* ----- NAVIGATION BAR FUNCTION ----- */
function myMenuFunction() {
    var menuBtn = document.getElementById("myNavMenu");

    if (menuBtn.className === "nav-menu") {
        menuBtn.className += " responsive";
    } else {
        menuBtn.className = "nav-menu";
    }
}

/* ----- ADD SHADOW ON NAVIGATION BAR WHILE SCROLLING ----- */
window.onscroll = function () { headerShadow() };

function headerShadow() {
    const navHeader = document.getElementById("header");

    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {

        navHeader.style.boxShadow = "0 1px 6px rgba(0, 0, 0, 0.1)";
        navHeader.style.height = "70px";
        navHeader.style.lineHeight = "70px";

    } else {

        navHeader.style.boxShadow = "none";
        navHeader.style.height = "90px";
        navHeader.style.lineHeight = "90px";

    }
}


/* ----- TYPING EFFECT ----- */
var typingEffect = new Typed(".typedText", {
    strings: [" Chekku Ennai "],
    loop: true,
    typeSpeed: 100,
    backSpeed: 80,
    backDelay: 2000
})


/* ----- ## -- SCROLL REVEAL ANIMATION -- ## ----- */
const sr = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 2000,
    reset: true
})

/* -- HOME -- */
sr.reveal('.featured-text-card', {})
sr.reveal('.featured-name', { delay: 100 })
sr.reveal('.featured-text-info', { delay: 200 })
sr.reveal('.featured-text-btn', { delay: 200 })
sr.reveal('.social_icons', { delay: 200 })
sr.reveal('.featured-image', { delay: 300 })


/* -- PROJECT BOX -- */
sr.reveal('.portfolio-content', { interval: 200 })

/* -- HEADINGS -- */
sr.reveal('.top-header', {})

/* ----- ## -- SCROLL REVEAL LEFT_RIGHT ANIMATION -- ## ----- */

/* -- ABOUT INFO & CONTACT INFO -- */
const srLeft = ScrollReveal({
    origin: 'left',
    distance: '80px',
    duration: 2000,
    reset: true
})

srLeft.reveal('.about-info', { delay: 100 })
srLeft.reveal('.contact-info', { delay: 100 })

/* -- ABOUT SKILLS & FORM BOX -- */
const srRight = ScrollReveal({
    origin: 'right',
    distance: '80px',
    duration: 2000,
    reset: true
})

srRight.reveal('.skills-box', { delay: 100 })
srRight.reveal('.form-control', { delay: 100 })



/* ----- CHANGE ACTIVE LINK ----- */

const sections = document.querySelectorAll('section[id]')

function scrollActive() {
    const scrollY = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 50,
            sectionId = current.getAttribute('id')

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {

            document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.add('active-link')

        } else {

            document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.remove('active-link')

        }
    })
}

window.addEventListener('scroll', scrollActive)

/* ----- form LINK ----- */

document.getElementById
    ('contact-form').addEventListener
    ('submit', function (event) {
        event.preventDefault();
        var data = new FormData(event.
            target);
        fetch("https://formspree.io/f/xbjnabjr", {
            method: 'POST',
            body: data,
        }).then(response => {
            if (response.ok) {
                alert('Success');
            } else {
                alert('Error');
            }
        });
        document.getElementById
            ('contact-form').reset();
    });

/* ----- ADD TO CART FUNCTIONALITY ----- */
let cart = [];
let total = 0;
let currentCheckout = null;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
    alert(`${name} added to cart!`);
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';

    // Group items by name
    const itemMap = {};
    cart.forEach(item => {
        if (itemMap[item.name]) {
            itemMap[item.name].quantity += 1;
        } else {
            itemMap[item.name] = { price: item.price, quantity: 1 };
        }
    });

    for (const [name, details] of Object.entries(itemMap)) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `<span>${name} (x${details.quantity})</span><span>₹${details.price * details.quantity}</span>`;
        cartItems.appendChild(itemDiv);
    }
    document.getElementById('total-price').textContent = total;
}

function toggleCart() {
    const panel = document.getElementById('cart-panel');
    if (panel) {
        panel.classList.toggle('open');
    }
}

document.addEventListener('DOMContentLoaded', function () {
    // Cart event listeners
    document.getElementById('close-cart').addEventListener('click', toggleCart);
    document.getElementById('place-order').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
        } else {
            // Store cart data before showing checkout
            currentCheckout = {
                items: JSON.parse(JSON.stringify(cart)),
                total: total
            };
            showCheckout();
            toggleCart();
        }
    });
});

function showCheckout() {
    document.getElementById('checkout-modal').classList.add('open');
}

function closeCheckout() {
    document.getElementById('checkout-modal').classList.remove('open');
    currentCheckout = null;
}

function submitCheckout(event) {
    event.preventDefault();

    const formData = new FormData(document.getElementById('checkout-form'));
    const checkoutData = {
        customer_name: formData.get('customer_name'),
        email: formData.get('email'),
        contact: formData.get('contact'),
        address: formData.get('address'),
        city: formData.get('city'),
        state: formData.get('state'),
        pincode: formData.get('pincode'),
        cart: currentCheckout.items,
        total: currentCheckout.total
    };

    // Check if PHP backend is available (only when running on a proper PHP server)
    const isLocalOrNoPHP = window.location.protocol === 'file:' || window.location.hostname === 'localhost';

    if (isLocalOrNoPHP) {
        // Running locally or on basic server - generate bill without database
        const invoiceNumber = 'VK' + String(Math.floor(Math.random() * 100)).padStart(2, '0');
        const orderDate = new Date().toLocaleDateString('en-IN') + ' ' + new Date().toLocaleTimeString();
        const orderId = Date.now();

        generateBillWithInvoice(invoiceNumber, orderDate, checkoutData, orderId);
        closeCheckout();
        document.getElementById('checkout-form').reset();
        alert('Order placed successfully! (Running locally - data not saved to database)');
    } else {
        // Running on proper PHP server - use PHP backend
        fetch('process_order.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(checkoutData)
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    generateBillWithInvoice(data.invoice_number, data.order_date, checkoutData, data.order_id);
                    closeCheckout();
                    document.getElementById('checkout-form').reset();
                } else {
                    alert('Error processing order: ' + data.message);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error processing order. Please try again.');
            });
    }
}

function generateBillWithInvoice(invoiceNumber, orderDate, checkoutData, orderId) {
    // Group items by name to handle quantities
    const itemMap = {};
    checkoutData.cart.forEach(item => {
        if (itemMap[item.name]) {
            itemMap[item.name].quantity += 1;
        } else {
            itemMap[item.name] = { price: item.price, quantity: 1 };
        }
    });

    // Create bill HTML
    let billHTML = `
        <div id="bill-modal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 2000; display: flex; justify-content: center; align-items: center;">
            <div style="background: white; padding: 30px; border-radius: 10px; max-width: 700px; width: 90%; max-height: 90%; overflow-y: auto;">
                <h2 style="text-align: center; margin-top: 0;">Invoice</h2>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0; padding: 15px; background: #f5f5f5; border-radius: 5px;">
                    <div>
                        <p><strong>Invoice Number:</strong> ${invoiceNumber}</p>
                        <p><strong>Order ID:</strong> ${orderId}</p>
                        <p><strong>Date & Time:</strong> ${orderDate}</p>
                    </div>
                    <div>
                        <p><strong>Customer:</strong> ${checkoutData.customer_name}</p>
                        <p><strong>Email:</strong> ${checkoutData.email}</p>
                        <p><strong>Contact:</strong> ${checkoutData.contact}</p>
                    </div>
                </div>
                <div style="margin: 15px 0; padding: 15px; background: #f9f9f9; border-radius: 5px;">
                    <p><strong>Delivery Address:</strong><br>${checkoutData.address}<br>${checkoutData.city}, ${checkoutData.state} ${checkoutData.pincode}</p>
                </div>
                <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                    <thead>
                        <tr style="border-bottom: 2px solid #333;">
                            <th style="text-align: left; padding: 10px;">Product</th>
                            <th style="text-align: center; padding: 10px;">Qty</th>
                            <th style="text-align: right; padding: 10px;">Unit Price</th>
                            <th style="text-align: right; padding: 10px;">Total</th>
                        </tr>
                    </thead>
                    <tbody>`;

    for (const [name, details] of Object.entries(itemMap)) {
        billHTML += `
                        <tr style="border-bottom: 1px solid #ddd;">
                            <td style="padding: 10px;">${name}</td>
                            <td style="text-align: center; padding: 10px;">${details.quantity}</td>
                            <td style="text-align: right; padding: 10px;">₹${details.price}</td>
                            <td style="text-align: right; padding: 10px;">₹${details.price * details.quantity}</td>
                        </tr>`;
    }

    billHTML += `
                    </tbody>
                    <tfoot>
                        <tr style="border-top: 2px solid #333;">
                            <td colspan="3" style="text-align: right; padding: 15px; font-weight: bold; font-size: 16px;">Total Amount:</td>
                            <td style="text-align: right; padding: 15px; font-weight: bold; font-size: 16px;">₹${checkoutData.total}</td>
                        </tr>
                    </tfoot>
                </table>
                <div style="text-align: center; margin-top: 25px;">
                    <button onclick="downloadPDFWithInvoice('${invoiceNumber}', '${orderDate}', ${JSON.stringify(itemMap).replace(/"/g, '&quot;')}, ${checkoutData.total}, ${JSON.stringify(checkoutData).replace(/"/g, '&quot;')})" style="margin: 0 10px; padding: 12px 20px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: 500;">Download PDF</button>
                    <button onclick="window.print()" style="margin: 0 10px; padding: 12px 20px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: 500;">Print</button>
                    <button onclick="closeBillAndClear()" style="margin: 0 10px; padding: 12px 20px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: 500;">Close</button>
                </div>
            </div>
        </div>`;

    document.body.insertAdjacentHTML('beforeend', billHTML);
}

function closeBillAndClear() {
    const modal = document.getElementById('bill-modal');
    if (modal) {
        modal.remove();
    }
    cart = [];
    total = 0;
    updateCart();
}

function downloadPDFWithInvoice(invoiceNumber, orderDate, itemMap, total, checkoutData) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Header
    doc.setFontSize(20);
    doc.text('VK CHEKKU ENNAI', 105, 15, { align: 'center' });

    doc.setFontSize(12);
    doc.text('Invoice', 105, 25, { align: 'center' });

    // Invoice Details
    doc.setFontSize(10);
    doc.text(`Invoice Number: ${invoiceNumber}`, 20, 40);
    doc.text(`Date & Time: ${orderDate}`, 20, 48);

    // Customer Details
    doc.text('Customer Details:', 20, 60);
    doc.setFontSize(9);
    doc.text(`Name: ${checkoutData.customer_name}`, 20, 68);
    doc.text(`Email: ${checkoutData.email}`, 20, 76);
    doc.text(`Contact: ${checkoutData.contact}`, 20, 84);
    doc.text(`Address: ${checkoutData.address}`, 20, 92);
    doc.text(`City: ${checkoutData.city}, State: ${checkoutData.state}, Pincode: ${checkoutData.pincode}`, 20, 100);

    // Table Header
    let y = 115;
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.setFillColor(236, 205, 45);
    doc.rect(20, y - 5, 170, 10, 'F');
    doc.text('Product', 25, y);
    doc.text('Qty', 100, y);
    doc.text('Unit Price', 130, y);
    doc.text('Total', 170, y);

    // Table Content
    doc.setTextColor(0, 0, 0);
    y += 15;
    for (const [name, details] of Object.entries(itemMap)) {
        doc.text(name.substring(0, 35), 25, y);
        doc.text(details.quantity.toString(), 100, y);
        doc.text(`₹${details.price}`, 130, y);
        doc.text(`₹${details.price * details.quantity}`, 170, y);
        y += 10;
    }

    // Total
    y += 5;
    doc.line(20, y, 190, y);
    y += 10;
    doc.setFontSize(11);
    doc.setFont(undefined, 'bold');
    doc.text(`Total Amount: ₹${total}`, 130, y);

    doc.save(`invoice_${invoiceNumber}.pdf`);
}
