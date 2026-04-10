const API = "/api";

async function login(){
  const res = await fetch(API+'/auth/login',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
      username:document.getElementById('login-user').value,
      password:document.getElementById('login-pass').value
    })
  });
  const data = await res.json();
  if(data.token){ alert("موفق"); loadAssets(); }
  else alert("خطا");
}

async function addAsset(){
  await fetch(API+'/assets',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
      name:document.getElementById('name').value,
      type:document.getElementById('type').value,
      price:document.getElementById('price').value
    })
  });
  loadAssets();
}

async function loadAssets(){
  const res = await fetch(API+'/assets');
  const data = await res.json();
  const table = document.getElementById('assets');
  table.innerHTML="";
  data.forEach(a=>{
    table.innerHTML += `<tr><td>${a.name}</td><td>${a.price}</td></tr>`;
  });
}

loadAssets();
