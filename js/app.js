document.querySelectorAll(".preview").forEach(preview=>{
  const header=preview.querySelector("header");
  const links=preview.querySelectorAll("nav a");
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id=entry.target.id;
        links.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+id));
      }
    });
  },{root:preview,threshold:.45});
  preview.querySelectorAll(".preview-content [id]").forEach(section=>observer.observe(section));
  links.forEach(link=>{
    link.addEventListener("click",()=>{
      const target=preview.querySelector(link.getAttribute("href"));
      if(target)target.scrollIntoView({behavior:"smooth",block:"start"});
    });
  });
  if(header){
    preview.addEventListener("scroll",()=>{
      header.classList.toggle("is-scrolled",preview.scrollTop>20);
    },{passive:true});
  }
});