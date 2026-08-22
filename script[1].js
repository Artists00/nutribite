const recipes=[
 {id:1,name:"Avocado Toast",cat:"Breakfast",time:"10 min",cal:320,emoji:"🥑",desc:"Creamy avocado on crispy whole-grain toast."},
 {id:2,name:"Berry Yogurt Bowl",cat:"Breakfast",time:"5 min",cal:280,emoji:"🫐",desc:"Greek yogurt, berries, oats and crunchy seeds."},
 {id:3,name:"Rainbow Buddha Bowl",cat:"Lunch",time:"25 min",cal:460,emoji:"🥗",desc:"A colorful bowl packed with vegetables and grains."},
 {id:4,name:"Paneer Power Wrap",cat:"Lunch",time:"20 min",cal:430,emoji:"🌯",desc:"Protein-rich paneer, fresh veggies and mint."},
 {id:5,name:"Veggie Pasta",cat:"Dinner",time:"30 min",cal:510,emoji:"🍝",desc:"Comforting pasta with tomato and seasonal vegetables."},
 {id:6,name:"Salmon Rice Bowl",cat:"Dinner",time:"28 min",cal:540,emoji:"🍣",desc:"Rice, salmon and crisp vegetables with sesame."},
 {id:7,name:"Fruit Smoothie",cat:"Snack",time:"7 min",cal:210,emoji:"🥤",desc:"A refreshing blend of banana, berries and milk."},
 {id:8,name:"Nut Energy Bites",cat:"Snack",time:"15 min",cal:190,emoji:"🥜",desc:"No-bake bites with oats, dates and nuts."}
];

let favorites=JSON.parse(localStorage.getItem("nutribite-favorites")||"[]");
const grid=document.getElementById("recipeGrid"), search=document.getElementById("searchInput"), filter=document.getElementById("categoryFilter");

function render(){
 const q=search.value.toLowerCase(), cat=filter.value;
 const list=recipes.filter(r=>(r.name+" "+r.desc).toLowerCase().includes(q)&&(cat==="all"||r.cat===cat));
 grid.innerHTML=list.map(r=>`<article class="recipe-card"><div class="recipe-image">${r.emoji}<button class="heart" onclick="toggleFav(${r.id})">${favorites.includes(r.id)?"❤️":"♡"}</button></div><div class="recipe-info"><span class="eyebrow">${r.cat}</span><h3>${r.name}</h3><p>${r.desc}</p><div class="meta"><span>⏱ ${r.time}</span><span>🔥 ${r.cal} kcal</span></div></div></article>`).join("");
 document.getElementById("emptyState").classList.toggle("hidden",list.length>0);
 document.getElementById("favCount").textContent=favorites.length;
}
function toggleFav(id){
 favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];
 localStorage.setItem("nutribite-favorites",JSON.stringify(favorites)); render();
 toast(favorites.includes(id)?"Added to favorites ❤️":"Removed from favorites");
}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
search.addEventListener("input",render); filter.addEventListener("change",render);
document.getElementById("clearFavs").onclick=()=>{favorites=[];localStorage.removeItem("nutribite-favorites");render();toast("Favorites cleared");};

document.getElementById("themeBtn").onclick=()=>{
 document.body.classList.toggle("dark");
 const dark=document.body.classList.contains("dark");
 localStorage.setItem("nutribite-theme",dark?"dark":"light");
 document.getElementById("themeBtn").textContent=dark?"☀️":"🌙";
};
if(localStorage.getItem("nutribite-theme")==="dark"){document.body.classList.add("dark");document.getElementById("themeBtn").textContent="☀️";}

document.getElementById("calcBtn").onclick=()=>{
 const age=Number(document.getElementById("age").value)||18;
 const activity=Number(document.getElementById("activity").value);
 const goal=Number(document.getElementById("goal").value);
 const base=1600+(age<18?50:age>50?-100:0);
 const calories=Math.round(base*activity+goal);
 document.getElementById("calorieResult").textContent=`≈ ${calories.toLocaleString()} kcal/day`;
};
document.getElementById("randomBtn").onclick=()=>{
 const r=recipes[Math.floor(Math.random()*recipes.length)];
 search.value=r.name;filter.value="all";render();document.getElementById("recipes").scrollIntoView({behavior:"smooth"});toast(`Try ${r.name} ✨`);
};

const modal=document.getElementById("loginModal");
document.getElementById("loginBtn").onclick=()=>modal.classList.remove("hidden");
document.getElementById("closeModal").onclick=()=>modal.classList.add("hidden");
document.getElementById("demoLogin").onclick=()=>{modal.classList.add("hidden");toast("Demo login successful 👋");};
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.add("hidden")});
render();
