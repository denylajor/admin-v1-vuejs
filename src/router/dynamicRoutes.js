const pages = import.meta.glob("../modules/**/*.vue");

export function getComponent(url) {
  const page = url.replace("CRO/", "");

  const path = `../modules/${page}/${page}.vue`;

  return pages[path];
}
