class Router {
  constructor(routes) {
    this.routes = routes;
    this.init();
  }

  init() {
    window.addEventListener("hashchange", () => this.handleRouteChange());
    this.handleRouteChange();
  }

  handleRouteChange() {
    const currentPath = window.location.hash.slice(1);
    const route = this.routes[currentPath];
    if (route) {
      route();
    } else {
      this.routes["/404"]();
    }
  }
}

// Usage
const router = new Router({
  "../index.html": () => (document.getElementById("root").innerHTML = "Home Page"),
  "../Pages/work.html": () => (document.getElementById("root").innerHTML = "Work Page"),
  "../Pages/about.html": () => (document.getElementById("root").innerHTML = "About Page"),
  "../Pages/contact.html": () => (document.getElementById("root").innerHTML = "Contact Page"),
  "/404": () => (document.getElementById("root").innerHTML = "404 Page"),
});
