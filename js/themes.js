
var ylw = "#ffcc00";	
var dark = "#222222";
var blue = "#1e66ff";
var darkblue = "#111a2b";
var prpl = "#8a4dff";
var darkprpl = "#1a102b";
var dfltBg = "#121212";
var dfltCard = "#060010";
var dfltAccent = "#1DB954";
var dfltMuted = "#9aa4b2";
var dfltText = "#ecf0f6";
var dfltRadius = "10px";

function clryellow() {

document.documentElement.style.setProperty("--bg", dark);
document.documentElement.style.setProperty("--accent", ylw);

document.querySelectorAll(".btn").forEach(btn => {
  btn.style.color = "#ffffff";
  btn.addEventListener("mouseenter", () => btn.style.backgroundColor = ylw);
  btn.addEventListener("mouseleave", () => {
    btn.style.backgroundColor = "";
    btn.style.color = "#ffffff";
  });
});
document.querySelectorAll("a:not(.btn)").forEach(link => {
  link.style.color = ylw;
  link.addEventListener("mouseenter", () => link.style.color = ylw);
  link.addEventListener("mouseleave", () => link.style.color = "");
});

document.querySelectorAll(".playlist-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.04)";
    card.style.boxShadow = `0 0 20px ${ylw}`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.boxShadow = "";
  });
});
document.querySelectorAll(".playlist-cover").forEach(el => {
  el.style.background = "linear-gradient(135deg, rgba(255,204,0,0.2), rgba(255,204,0,0.07))";
});


if (document.querySelector("#github")) {
  document.querySelector("#github").addEventListener("mouseenter", () => {
    document.querySelector("#github").style.transform = "scale(1.04)";
    document.querySelector("#github").style.boxShadow = "0 0 20px rgba(255,204,0,0.22)"; // yellow glow
  });

  document.querySelector("#github").addEventListener("mouseleave", () => {
    document.querySelector("#github").style.transform = "";
    document.querySelector("#github").style.boxShadow = "";
  });
}
}

function clrblue() {


document.documentElement.style.setProperty("--bg", darkblue);
document.documentElement.style.setProperty("--accent", blue);

document.querySelectorAll(".btn").forEach(btn => {
  btn.style.color = "#ffffff";
  btn.addEventListener("mouseenter", () => btn.style.backgroundColor = blue);
  btn.addEventListener("mouseleave", () => {
    btn.style.backgroundColor = "";
    btn.style.color = "#ffffff";
  });
});
document.querySelectorAll("a:not(.btn)").forEach(link => {
  link.style.color = blue;
  link.addEventListener("mouseenter", () => link.style.color = blue);
  link.addEventListener("mouseleave", () => link.style.color = "");
});

document.querySelectorAll(".playlist-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.04)";
    card.style.boxShadow = `0 0 20px ${blue}`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.boxShadow = "";
  });
});
document.querySelectorAll(".playlist-cover").forEach(el => {
  el.style.background = "linear-gradient(135deg, rgba(30,102,255,0.2), rgba(30,102,255,0.07))";
});


if (document.querySelector("#github")) {
  document.querySelector("#github").addEventListener("mouseenter", () => {
    document.querySelector("#github").style.transform = "scale(1.04)";
    document.querySelector("#github").style.boxShadow = "0 0 20px rgba(30,102,255,0.22)";
  });

  document.querySelector("#github").addEventListener("mouseleave", () => {
    document.querySelector("#github").style.transform = "";
    document.querySelector("#github").style.boxShadow = "";
  });
}
}

function clrprpl() {

document.documentElement.style.setProperty("--bg", darkprpl);
document.documentElement.style.setProperty("--accent", prpl);

document.querySelectorAll(".btn").forEach(btn => {
  btn.style.color = "#ffffff";
  btn.addEventListener("mouseenter", () => btn.style.backgroundColor = prpl);
  btn.addEventListener("mouseleave", () => {
    btn.style.backgroundColor = "";
    btn.style.color = "#ffffff";
  });
});
document.querySelectorAll("a:not(.btn)").forEach(link => {
  link.style.color = prpl;
  link.addEventListener("mouseenter", () => link.style.color = prpl);
  link.addEventListener("mouseleave", () => link.style.color = "");
});

document.querySelectorAll(".playlist-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.04)";
    card.style.boxShadow = `0 0 20px ${prpl}`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.boxShadow = "";
  });
});
document.querySelectorAll(".playlist-cover").forEach(el => {
  el.style.background = "linear-gradient(135deg, rgba(138,77,255,0.2), rgba(138,77,255,0.07))";
});


if (document.querySelector("#github")) {
  document.querySelector("#github").addEventListener("mouseenter", () => {
    document.querySelector("#github").style.transform = "scale(1.04)";
    document.querySelector("#github").style.boxShadow = "0 0 20px rgba(138,77,255,0.22)";
  });

  document.querySelector("#github").addEventListener("mouseleave", () => {
    document.querySelector("#github").style.transform = "";
    document.querySelector("#github").style.boxShadow = "";
  });
}
}
function reset() {

document.documentElement.style.setProperty("--bg", dfltBg);
document.documentElement.style.setProperty("--accent", dfltAccent);

document.querySelectorAll(".btn").forEach(btn => {
  btn.style.color = "#ffffff";
  btn.addEventListener("mouseenter", () => btn.style.backgroundColor = dfltAccent);
  btn.addEventListener("mouseleave", () => {
    btn.style.backgroundColor = "";
    btn.style.color = "#ffffff";
  });
});
document.querySelectorAll("a:not(.btn)").forEach(link => {
  link.style.color = dfltAccent;
  link.addEventListener("mouseenter", () => link.style.color = dfltAccent);
  link.addEventListener("mouseleave", () => link.style.color = "");
});

document.querySelectorAll(".playlist-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.04)";
    card.style.boxShadow = "0 0 20px rgba(29,185,84,0.22)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.boxShadow = "";
  });
});
document.querySelectorAll(".playlist-cover").forEach(el => {
  el.style.background = "linear-gradient(135deg, #1DB95433, #1DB95411)";
});

if (document.querySelector("#github")) {
  document.querySelector("#github").addEventListener("mouseenter", () => {
    document.querySelector("#github").style.transform = "scale(1.04)";
    document.querySelector("#github").style.boxShadow = "0 0 20px rgba(29,185,84,0.22)";
  });

  document.querySelector("#github").addEventListener("mouseleave", () => {
    document.querySelector("#github").style.transform = "";
    document.querySelector("#github").style.boxShadow = "";
  });
}
}












