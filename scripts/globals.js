const toggleVisibility = () => {
  let state = this.style.visibility === "visible" ? "hidden" : "visible";
  this.style.visibility = state;
};

const search_bar = document.querySelector(".search");

search_bar.toggleVisibility();
