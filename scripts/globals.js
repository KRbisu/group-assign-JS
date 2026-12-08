const toggleVisibility = (element) => {
  console.log(element.classList.contains("hidden"));
  element.classList.contains("hidden")
    ? element.classList.remove("hidden")
    : element.classList.add("hidden");
};
