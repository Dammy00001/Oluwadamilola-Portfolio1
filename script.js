document.addEventListener("DOMContentLoaded", function () {

  /* HERO SLIDES */
  const slides = document.querySelectorAll(".hero-slides .slide");
  const dotsContainer = document.querySelector(".dots-container");
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((s,i)=>s.classList.remove("active"));
    slides[index].classList.add("active");
    // Update dots
    const dots = dotsContainer.querySelectorAll(".dot");
    dots.forEach(d=>d.classList.remove("active"));
    if(dots[index]) dots[index].classList.add("active");
  }

  // Create dots
  slides.forEach((_,i)=>{
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.addEventListener("click", ()=>{currentSlide=i; showSlide(i)});
    dotsContainer.appendChild(dot);
  });

  showSlide(0);
  let slideInterval = setInterval(()=>{currentSlide=(currentSlide+1)%slides.length; showSlide(currentSlide);},5000);

  // Arrows
  document.querySelector(".prev").addEventListener("click", ()=>{
    currentSlide = (currentSlide-1+slides.length)%slides.length; showSlide(currentSlide);
  });
  document.querySelector(".next").addEventListener("click", ()=>{
    currentSlide = (currentSlide+1)%slides.length; showSlide(currentSlide);
  });

  /* RECIPE CARDS */
  const searchInput = document.getElementById("search");
  const recipeCards = document.querySelectorAll(".recipe-card");
  const noResults = document.getElementById("no-results");
  const themeToggle = document.getElementById("theme-toggle");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const particleContainer = document.querySelector(".footer-particles");
  let activeFilter = "all";

  // Dark mode from localStorage
  if(localStorage.getItem("theme")==="dark"){document.body.classList.add("dark-mode");themeToggle.textContent="☀️ Light Mode";updateBadgeShadows();}

  // Create panels & badges
  recipeCards.forEach((card,index)=>{
    card.style.animationDelay=`${index*0.15}s`;

    const ingredients=card.dataset.ingredients;
    if(ingredients){
      const panel=document.createElement("div");
      panel.className="info-panel";
      panel.innerHTML=`<strong>Ingredients:</strong><br>${ingredients.split(",").map(i=>i.trim()).join("<br>")}`;
      card.appendChild(panel);
    }

    const category=card.dataset.category;
    if(category){
      const badge=document.createElement("div");
      badge.classList.add("category-badge",`category-${category.toLowerCase()}`);
      badge.textContent=category;
      card.appendChild(badge);
    }

    const link=card.querySelector(".link");
    if(link){link.addEventListener("click",e=>{e.stopPropagation();card.classList.toggle("active");});}
    card.addEventListener("click",e=>e.stopPropagation());
  });

  function filterRecipes(){
    const searchValue=searchInput.value.toLowerCase().trim();
    let visibleCount=0;
    recipeCards.forEach(card=>{
      const title=card.querySelector("h2").textContent.toLowerCase();
      const desc=card.querySelector("p:not(.link)").textContent.toLowerCase();
      const category=card.dataset.category.toLowerCase();
      const ingredients=card.dataset.ingredients.toLowerCase();
      const matchesSearch=title.includes(searchValue)||desc.includes(searchValue)||ingredients.includes(searchValue);
      const matchesFilter=activeFilter==="all"||category===activeFilter;
      if(matchesSearch&&matchesFilter){
        card.classList.remove("hide"); card.classList.add("show"); visibleCount++;
        setTimeout(()=>{card.style.display="block";},50);
      }else{
        card.classList.remove("show"); card.classList.add("hide"); card.classList.remove("active");
        setTimeout(()=>{card.style.display="none";},300);
      }
    });
    noResults.style.display = visibleCount===0 ? "block":"none";
  }

  searchInput.addEventListener("input",filterRecipes);
  filterButtons.forEach(button=>{
    button.addEventListener("click",function(){
      filterButtons.forEach(b=>b.classList.remove("active"));
      this.classList.add("active");
      activeFilter=this.dataset.filter.toLowerCase();
      filterRecipes();
    });
  });

  themeToggle.addEventListener("click",function(){
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
      themeToggle.textContent="☀️ Light Mode";
      localStorage.setItem("theme","dark");
    }else{
      themeToggle.textContent="🌙 Dark Mode";
      localStorage.setItem("theme","light");
    }
    updateBadgeShadows();
  });

  function updateBadgeShadows(){
    document.querySelectorAll(".category-badge").forEach(b=>{
      if(document.body.classList.contains("dark-mode")){
        b.style.boxShadow="0 2px 6px rgba(255,255,255,0.2)";
      }else{
        b.style.boxShadow="0 2px 6px rgba(0,0,0,0.2)";
      }
    });
  }

  // Footer particles
  if(particleContainer){
    for(let i=0;i<30;i++){
      const span=document.createElement("span");
      span.style.left=Math.random()*100+"%";
      span.style.top=Math.random()*100+"%";
      span.style.width=span.style.height=(2+Math.random()*3)+"px";
      span.style.animationDuration=(5+Math.random()*10)+"s";
      span.style.opacity=0.3+Math.random()*0.5;
      particleContainer.appendChild(span);
    }
  }

  recipeCards.forEach((card,i)=>{setTimeout(()=>card.classList.add("show"),i*100);});
  filterRecipes();
  document.addEventListener("click",()=>recipeCards.forEach(card=>card.classList.remove("active")));

});
