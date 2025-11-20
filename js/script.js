document.addEventListener('DOMContentLoaded', function(){
  const menuBtn = document.getElementById('menuBtn');
  const mainNav = document.getElementById('mainNav');
  const cartBtn = document.getElementById('cartBtn');
  const cartCount = document.getElementById('cartCount');

  menuBtn.addEventListener('click', ()=>{
    if (mainNav.style.display === 'flex' || mainNav.style.display === 'block'){
      mainNav.style.display = '';
    } else {
      mainNav.style.display = 'block';
      mainNav.style.flexDirection = 'column';
    }
  });

  let count = 0;
  document.querySelectorAll('.add-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      count += 1;
      cartCount.textContent = count;
      cartBtn.animate([
        {transform: 'scale(1)'},
        {transform: 'scale(1.08)'},
        {transform: 'scale(1)'}
      ],{duration:220});
    });
  });
});