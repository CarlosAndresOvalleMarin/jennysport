// menú global (header)
function toggleNav(){
  const nav = document.getElementById('mainNav');
  nav.classList.toggle('active');
}
function toggleSubmenu(e){
  e.preventDefault();
  const li = e.target.closest('li');
  document.querySelectorAll('nav li').forEach(x=>{
    if(x!==li) x.classList.remove('active');
  });
  li.classList.toggle('active');
}
document.addEventListener('click', e=>{
  if(!e.target.closest('nav')) document.querySelectorAll('nav li').forEach(li=>li.classList.remove('active'));
});
