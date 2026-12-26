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
      <div id = "box">
      <iframe src="${embed}" width="740" height="460" id="video${index}" class="vid" loading="lazy" style="aspect-ratio: 16 / 9; max-width: 640px; width: 100%; height: auto;"></iframe>
      <h1>${index}.  ${level.level.name} (#${level.level.position})</h1>
      <h1>first victor: ${level.victor}</h1>
      </div>
    `;
      }
    index++;
  }
  index = 1;
}
main();

