// Olio Tehtävä
const opiskelija = {
  nimi: "Anthon",
  ika: 21,
  kurssi: "ohjelmointi",
};

console.log("Opiskelija:", opiskelija.nimi, opiskelija.ika, opiskelija.kurssi);

class auto {
  constructor(merkki, malli, vuosi) {
    this.merkki = merkki;
    this.malli = malli;
    this.vuosi = vuosi;
  }
  tulostaTiedot() {
    console.log(`Auto: ${this.merkki} ${this.malli}, ${this.vuosi}`);
  }
}

const auto1 = new auto("BMW", "Y8", 2025);
const auto2 = new auto("Audi", "R6", 2023);

auto1.tulostaTiedot();
auto2.tulostaTiedot();

const kirjat = [
  { nimi: "Clean Code", kirjailija: "Robert C. Martin", vuosi: 2008 },
  { nimi: "The Pragmatic Programmer", kirjailija: "Andrew Hunt", vuosi: 1999 },
  { nimi: "Refactoring", kirjailija: "Martin Fowler", vuosi: 1999 },
];

kirjat.forEach((kirja) => {
  console.log(`Kirja: ${kirja.nimi} - ${kirja.kirjailija}, ${kirja.vuosi}`);
});
