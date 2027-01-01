"use strict";
const filters = document.querySelectorAll("[data-filter]");
const projects = [...document.querySelectorAll("#projects .project")];
let category = "All";
function filterProjects() {
 const query = document.querySelector("#search").value.trim().toLowerCase();
 let count=0;
 for(const project of projects) {
  const matches = (category==="All" || project.dataset.category===category || (category==="Browser" && project.dataset.browser==="true")) && project.textContent.toLowerCase().includes(query);
  project.hidden=!matches;
  if(matches) count++;
 }
 document.querySelector("#result-count").textContent = count ? count + (count===1?" project":" projects") : "No matches. Clear the search or choose a different filter.";
}
filters.forEach(button=>button.addEventListener("click",()=>{
 category=button.dataset.filter;
 filters.forEach(other=>other.setAttribute("aria-pressed",String(other===button)));
 filterProjects();
}));
document.querySelector("#search")?.addEventListener("input",filterProjects);
