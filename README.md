# GastroHub

GastroHub je preprosta React spletna aplikacija za odkrivanje restavracij in pregled njihovih digitalnih menijev.

## Ciljni uporabniki
Uporabniki, ki želijo poiskati restavracije, pregledati njihove podatke in ponudbo jedi.

## Načrtovane funkcionalnosti
- Pregled domače strani in predstavitev aplikacije
- Seznam restavracij
- Iskanje po imenu in opisu ter filtriranje po kategoriji
- Podrobnosti posamezne restavracije prek dinamične poti
- Obrazec za dodajanje restavracije
- Prijava in registracija (prikazni obrazci brez shranjevanja)
- Odzivna navigacija in stran 404

## Strani
- `/` – domača stran
- `/restavracije` – seznam restavracij
- `/restavracije/:id` – podrobnosti restavracije
- `/dodaj-restavracijo` – obrazec za dodajanje
- `/prijava` – prijava
- `/registracija` – registracija
- `*` – stran 404

## Namestitev in zagon
Potrebujete nameščen Node.js in npm.

```bash
npm install
npm run dev
```

## Preverjanje projekta
```bash
npm run lint
npm run build
```
## Struktura projekta

- components – ponovno uporabne komponente
- pages – posamezne strani aplikacije
- layouts – skupna postavitev strani
- data – testni podatki restavracij
- assets – slike in ikone

## Uporabljene tehnologije

- React
- JavaScript
- Vite
- React Router
- CSS
- Git in GitHub

## Komponente

- Navbar
- Footer
- RestaurantCard
- Button
- InputField
- SectionTitle
- SearchBar
- Layout
Podatki so testni in se trenutno ne shranjujejo v podatkovno bazo.
