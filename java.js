
const apiUrl =
  "https://iskarr.github.io/austindonovan.github.io/api/business.json";
fetch(apiUrl)
  .then((response) => response.json())
  .then((jsObject) => {
    console.log(jsObject);
  });