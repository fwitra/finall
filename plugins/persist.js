export default ({ store }) => {
  // Load state from localStorage
  if (localStorage.getItem("yourState")) {
    const storedState = JSON.parse(localStorage.getItem("yourState"));
    store.replaceState(storedState);
  }

  // Save state to localStorage on mutation
  store.subscribe((mutation, state) => {
    localStorage.setItem("yourState", JSON.stringify(state));
  });
};
