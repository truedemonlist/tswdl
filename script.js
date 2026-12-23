const demons = document.getElementById("demons");
const files = ["./players/1.json", "./players/2.json", "./players/4.json", "./players/5.json", "./players/6.json", "./players/7.json", "./players/8.json"];

let index = 1;
const seen = new Set();
const allLevels = [];
const victors = [];

async function loadLevels(user) {
  const res = await fetch(`https://api.aredl.net/v2/api/classic/profile/user/${user}`);
  const profile = await res.json();
  const victor = profile.username;
  allLevels.push(
    ...profile.records.map(record => ({
      ...record,
      victor: profile.username,
      victoryDate: record.achieved_at
    }))
  );
}

  let buttonSpawned = false;

  let cards = [];
  function openCard() {
  demons.innerHTML =`
  <button onclick="openCard()">open pack</button>
  <button onclick="showCards()">show all collected cards</button>
  `
  for (let i = 1; i <= 5; i++)
  {
    const random = allLevels[Math.floor(Math.random() * allLevels.length)].level;
    demons.innerHTML += `
    <h1>you pulled ${random.name}</h1>
    `
    cards.push(random.name);
    localStorage.setItem("cards", JSON.stringify(cards));
    console.log(cards);
  }
}

function showCards() {
  const cards = JSON.parse(localStorage.getItem("cards"));
  demons.innerHTML += `<h3>${cards}<h3>`
}

async function main() {
  await loadLevels("t045t1");
  await loadLevels("thetwinsgd");
  await loadLevels("possiblypix");
  await loadLevels("that_onemikufan");
  await loadLevels("napyordishreal");
  await loadLevels("crownedbored");

  console.log(allLevels);

  allLevels.sort((a, b) => new Date(a.victoryDate) - new Date(b.victoryDate));
  demons.innerHTML = "";
  const oldestLevels = [];
  for (const level of allLevels) {
    const key = level.level.name;
    if (seen.has(key)) continue;
    seen.add(key);
    if (level.level.position == null) {
      level.level.position = "pending";
    }
    oldestLevels.push(level);
  }
  oldestLevels.sort((a, b) => a.level.position - b.level.position);
  demons.innerHTML += `<iframe width="560" height="315" src="https://www.youtube.com/embed/pDJ59qlRxEw?si=MDCw94WHYV2aguuW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
  for (const level of oldestLevels) {
    const embed = level.video_url
      .replace("watch?v=", "embed/")
      .replace("youtu.be/", "youtube.com/embed/")
      if (location.pathname.endsWith("/demongacha.html")) {
        if (!buttonSpawned) {
          demons.innerHTML +=`
          <button onclick="openCard()">open pack</button>
          `
          buttonSpawned = true;
        }
      }
      else {
    demons.innerHTML += `
      <iframe src="${embed}" width="640" height="360" id="video${index}" loading="lazy" style="aspect-ratio: 16 / 9; max-width: 640px; width: 100%; height: auto;"></iframe>
      <h2>${index + 1}.  ${level.level.name} (#${level.level.position})</h2>
      <h3>achieved at: ${level.achieved_at}</h6>
      <p>verifier: ${level.victor}</p>
    `;
      }
    index++;
  }
  index = 1;
}
main();

