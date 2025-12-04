// ================== SIDEBAR ==================
const sidebar=document.querySelector('.sidebar');
const sidebarToggle=document.getElementById('sidebar-toggle');
sidebarToggle.addEventListener('click',()=>{sidebar.classList.toggle('show');});

// Toggle submenu kategori
const kategoriToggle=document.getElementById('kategori-toggle');
const kategoriSubmenu=document.getElementById('kategori-submenu');
kategoriToggle.addEventListener('click',(e)=>{
    e.preventDefault();
    kategoriSubmenu.style.display=(kategoriSubmenu.style.display==='block')?'none':'block';
});

// Filter produk
document.querySelectorAll('#kategori-submenu a').forEach(link=>{
    link.addEventListener('click',(e)=>{
        e.preventDefault();
        const filter=link.dataset.filter;
        document.querySelectorAll('.product-card').forEach(card=>{
            card.style.display=(card.dataset.category===filter)?'block':'none';
        });
        sidebar.classList.remove('show');
    });
});

// ================== SLIDER ==================
let slides=document.querySelectorAll('.slide');
let currentSlide=0;
setInterval(()=>{
    slides[currentSlide].classList.remove('active');
    currentSlide=(currentSlide+1)%slides.length;
    slides[currentSlide].classList.add('active');
},4000);

// ================== KERANJANG ==================
let cartCount=0;
let cartProducts=[];

const cartIcon=document.createElement('div');
cartIcon.id='cart-icon';
cartIcon.innerHTML='🛒 <span id="cart-count">0</span>';
cartIcon.style.position='fixed';
cartIcon.style.top='20px';
cartIcon.style.right='20px';
cartIcon.style.fontSize='24px';
cartIcon.style.cursor='pointer';
cartIcon.style.zIndex='3000';
document.body.appendChild(cartIcon);
const cartCountEl=document.getElementById('cart-count');

const cartModal=document.getElementById('cart-modal');
const cartItemsEl=document.getElementById('cart-items');
const checkoutFromCart=document.getElementById('checkout-from-cart');

// Tambah ke keranjang
document.querySelectorAll('.add-cart-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
        const card=btn.closest('.product-card');
        const product={
            name:card.querySelector('h3').textContent,
            price:parseInt(card.dataset.price),
            size:'M',
            qty:1
        };
        cartProducts.push(product);
        cartCount++;
        cartCountEl.textContent=cartCount;
        showNotification(`${product.name} masuk ke keranjang`);
    });
});

// Klik ikon keranjang
cartIcon.addEventListener('click',()=>{
    if(cartProducts.length===0){
        cartItemsEl.innerHTML='<p>Keranjang kosong</p>';
    }else{
        cartItemsEl.innerHTML='';
        cartProducts.forEach((p,i)=>{
            const div=document.createElement('div');
            div.className='cart-item';
            div.innerHTML=`
                <p>${p.name} | ${p.size} | x${p.qty}</p>
                <p>Rp${p.price}</p>
            `;
            cartItemsEl.appendChild(div);
        });
    }
    cartModal.style.display='block';
});

// Checkout dari modal keranjang
checkoutFromCart.addEventListener('click',()=>{
    if(cartProducts.length===0){alert('Keranjang kosong');return;}
    selectedProduct={name:cartProducts[0].name, price:cartProducts[0].price};
    sizeSelect.value=cartProducts[0].size;
    qtySelect.value=cartProducts[0].qty;
    cartModal.style.display='none';
    sizeModal.style.display='block';
});

// ================== MODAL BELI ==================
const sizeModal=document.getElementById('size-modal');
const sizeProductName=document.getElementById('size-product-name');
const sizeSelect=document.getElementById('size-select');
const qtySelect=document.getElementById('qty-select');
const buyNowAdd=document.getElementById('buy-now-add');
let selectedProduct={};

document.querySelectorAll('.buy-now-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
        const card=btn.closest('.product-card');
        selectedProduct.name=card.querySelector('h3').textContent;
        selectedProduct.price=parseInt(card.dataset.price);
        sizeProductName.textContent=selectedProduct.name;
        sizeSelect.value='M';
        qtySelect.value=1;
        sizeModal.style.display='block';
    });
});

buyNowAdd.addEventListener('click',()=>{
    checkoutModal.style.display='block';
    document.getElementById('modal-products').innerHTML=`<p>${selectedProduct.name} | ${sizeSelect.value} | x${qtySelect.value} - Rp${selectedProduct.price}</p>`;
    sizeModal.style.display='none';
});

// ================== MODAL CHECKOUT ==================
const checkoutModal=document.getElementById('checkout-modal');
const paymentMethod=document.getElementById('payment-method');
const paymentDetail=document.getElementById('payment-detail');
const confirmCheckout=document.getElementById('confirm-checkout');

confirmCheckout.addEventListener('click',()=>{
    const method=paymentMethod.value;
    let detail='';
    if(method==='cod'){detail=`<p>Bayar di tempat, alamat: Jalan Pucangro Gudo Jombang</p>`;}
    else if(method==='bri'){detail=`<p>Transfer ke BRI: <strong>1122-3344-5566</strong></p>`;}
    else if(method==='bni'){detail=`<p>Transfer ke BNI: <strong>2233-4455-6677</strong></p>`;}
    else if(method==='bca'){detail=`<p>Transfer ke BCA: <strong>3344-5566-7788</strong></p>`;}
    else if(method==='mandiri'){detail=`<p>Transfer ke Mandiri: <strong>6677-8899-0011</strong></p>`;}
    else{detail=`<p>Pembayaran via ${method}</p>`;}
    paymentDetail.innerHTML=detail;
    checkoutModal.style.display='none';
    showNotification('Produk berhasil dibeli!');
});

// ================== KONSULTASI WA ==================
document.getElementById('consult-form').addEventListener('submit',(e)=>{
    e.preventDefault();
    const name=document.getElementById('name').value;
    const msg=document.getElementById('message').value;
    const waUrl=`https://wa.me/081230997976?text=Nama:%20${encodeURIComponent(name)}%0APesan:%20${encodeURIComponent(msg)}`;
    window.open(waUrl,'_blank');
});

// ================== NOTIFIKASI ==================
function showNotification(message){
    const notif = document.querySelector('.notification');
    notif.textContent = message;

    notif.classList.remove('hide');
    notif.classList.add('show');

    // Hilang smooth setelah 2.5 detik
    setTimeout(() => {
        notif.classList.remove('show');
        notif.classList.add('hide');
    }, 2500);
}


// ================== TUTUP MODAL KLIK LUAR ==================
window.onclick=function(e){
    if(e.target==sizeModal) sizeModal.style.display='none';
    if(e.target==checkoutModal) checkoutModal.style.display='none';
    if(e.target==cartModal) cartModal.style.display='none';
}
