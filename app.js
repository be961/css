
// Dark mode persistence
(function (){
  const key='darkMode';
  const saved = localStorage.getItem(key);
  if(saved==='1'){ document.body.classList.add('dark'); }
  const btn = document.getElementById('darkToggle');
  if(btn){ btn.addEventListener('click',()=>{
    document.body.classList.toggle('dark');
    localStorage.setItem(key, document.body.classList.contains('dark')?'1':'0');
  }); }
})();

// Simple cart using LocalStorage
const CART_KEY='cart-items';
function getCart(){ try{return JSON.parse(localStorage.getItem(CART_KEY)||'[]');}catch(e){return []} }
function setCart(items){ localStorage.setItem(CART_KEY, JSON.stringify(items)); updateCartCount(); toast('تم تحديث السلة'); }
function addToCart(item){ const items=getCart(); const exist=items.find(i=>i.id===item.id); if(exist){exist.qty+=1;} else {items.push({...item, qty:1});} setCart(items); }
function removeFromCart(id){ const items=getCart().filter(i=>i.id!==id); setCart(items); renderCart && renderCart(); }
function updateQty(id,qty){ const items=getCart().map(i=>i.id===id?{...i,qty:Math.max(1,qty)}:i); setCart(items); renderCart && renderCart(); }
function cartTotal(){ return getCart().reduce((s,i)=>s+i.price*i.qty,0); }

function updateCartCount(){ const el=document.querySelector('.cart-count'); if(el){ el.textContent=getCart().reduce((s,i)=>s+i.qty,0); } }
function toast(msg){ const t=document.querySelector('.toast'); if(!t) return; t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),1500); }

document.addEventListener('DOMContentLoaded',()=>{
  updateCartCount();
  // Bind add-to-cart buttons
  document.querySelectorAll('[data-add]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const data = JSON.parse(btn.dataset.add);
      addToCart(data);
    });
  });

  // Booking forms (simple UX)
  document.querySelectorAll('form[data-booking]').forEach(form=>{
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const fd = new FormData(form);
      const obj = Object.fromEntries(fd.entries());
      toast('تم استلام طلبك! سنراجع التفاصيل ونتواصل معك.');
      form.reset();
      console.log('Booking request:', obj);
    });
  });
});
