function swapFrame(item){

  const mainFrame = document.getElementById("mainFrame");
  const mainTitle = document.getElementById("videoTitle");

  // data dari sidebar
  const sidebarUrl = item.dataset.url;
  const sidebarTitle = item.dataset.title;

  // data main sekarang
  const currentMainUrl = mainFrame.src;
  const currentMainTitle = mainTitle.textContent;

  // ======================
  // sidebar naik ke main
  mainFrame.src = sidebarUrl;
  mainFrame.title = sidebarTitle;
  mainTitle.textContent = sidebarTitle;

  // ======================
  // main turun ke sidebar
  item.dataset.url = currentMainUrl;
  item.dataset.title = currentMainTitle;

  item.querySelector(".title").textContent = currentMainTitle;

  // ubah iframe sidebar
  const sidebarFrame = item.querySelector("iframe");
  sidebarFrame.src = currentMainUrl;
}