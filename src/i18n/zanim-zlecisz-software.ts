// Treść podstrony /zanim-zlecisz-software/ (na razie tylko po polsku).
// Intencja: ktoś finansuje własny pomysł, zleca budowę i boi się, że przepali pieniądze.
export const zanimZlecisz = {
  path: "/zanim-zlecisz-software/",
  meta: {
    title: "Zanim zlecisz aplikację: jak nie przepalić pieniędzy · Kamil Wałdoch",
    description:
      "Masz pomysł na aplikację i chcesz zlecić budowę? Trzy rzeczy do sprawdzenia przed podpisaniem umowy i ktoś, kto oceni wycenę i sprawdzi pracę wykonawcy po każdym etapie.",
    serviceName: "Ocena wyceny i kontrola budowy aplikacji",
    ogEyebrow: "Zanim zlecisz aplikację",
    ogTitle: "Czy nie przepalę na to pieniędzy?",
  },
  hero: {
    eyebrow: "Masz pomysł i płacisz za budowę",
    title: "Czy nie przepalę na to pieniędzy?",
    lead: "Dużo zależy od tego, co ustalisz przed podpisaniem umowy: co budować, co odpuścić i po czym poznasz, że etap jest gotowy. Pomagam to ustalić, a potem sprawdzam, za co płacisz.",
    ctaPrimary: "Opisz swój pomysł",
    ctaSecondary: "Najpierw sprawdzę sam",
  },
  check: {
    eyebrow: "Przed podpisaniem umowy",
    title: "Trzy rzeczy, które sprawdzisz sam",
    lead: "Wystarczą wycena, projekt umowy i jeden mail do wykonawcy.",
    badLabel: "Zatrzymaj się, jeśli",
    items: [
      {
        title: "Etapy",
        body: "Poproś o podział wyceny na etapy. Po każdym powinna być wersja, którą sam otworzysz i przeklikasz.",
        bad: "dostajesz jedną kwotę i jeden termin, bez listy rzeczy, których wycena nie obejmuje.",
      },
      {
        title: "Własność",
        body: "Sprawdź, na kogo będą założone repozytorium z kodem, hosting i domena oraz kiedy przechodzą na Ciebie prawa do kodu.",
        bad: "wszystko jest na koncie wykonawcy, a w umowie nie ma słowa o przekazaniu.",
      },
      {
        title: "Koszt po starcie",
        body: "Zapytaj, ile aplikacja będzie kosztować co miesiąc i kto zareaguje, gdy przestanie działać w sobotę.",
        bad: "słyszysz, że to się ustali później. Później płacisz tyle, ile Ci powiedzą.",
      },
    ],
    note: "Dobre odpowiedzi mówią, że wykonawca ma porządek w papierach. Nie mówią jeszcze, czy potrzebujesz wszystkiego, co jest w wycenie.",
  },
  help: {
    eyebrow: "W czym pomagam",
    title: "Masz kogoś po swojej stronie",
    lead: "Możesz przyjść z samym pomysłem, z gotową wyceną albo w środku budowy.",
    items: [
      {
        title: "„Budować samemu z AI czy zlecić?”",
        body: "Mówię, co zrobisz sam w Lovable albo Cursorze, a za co warto zapłacić. Czasem prototyp wystarczy, żeby sprawdzić, czy ktoś tego chce.",
      },
      {
        title: "„Mam wycenę i nie wiem, czy ma sens.”",
        body: "Sprawdzam zakres, założenia i to, czego w niej brakuje. Dostajesz pytania do wykonawcy i listę rzeczy, które można wyciąć z pierwszej wersji.",
      },
      {
        title: "„Płacę, a nie wiem, czy to idzie w dobrą stronę.”",
        body: "Po każdym etapie sprawdzam kod i działającą wersję. Dostajesz krótką odpowiedź: co jest gotowe, czego brakuje i co wyjaśnić, zanim zapłacisz fakturę.",
      },
      {
        title: "„Wykonawca mówi, że gotowe.”",
        body: "Sprawdzam, czy aplikacja nadaje się na produkcję, jakie są zagrożenia i ile będzie kosztować utrzymanie. Potem decydujesz o odbiorze.",
      },
    ],
  },
  proof: {
    eyebrow: "Kto to sprawdza",
    title: "Znam wyceny od środka",
    body: "Nazywam się Kamil Wałdoch, jestem architektem i tech leadem, 16 lat w branży. Do projektów wchodzę, zanim powstanie kod: rozmowy z klientem, warsztat albo wycena.",
    items: [
      { title: "Od wyceny do produkcji", body: "Ponad 20 produktów, które działają na produkcji. Klienci z Europy, USA i Bliskiego Wschodu." },
      { title: "Audyt dla zarządu", body: "Firma logistyczna, 18 osób w IT. Większe projekty się opóźniały i zarząd chciał wiedzieć dlaczego. Po miesiącu dostał odpowiedź i rekomendacje." },
    ],
    more: "Zobacz projekty",
  },
  faq: {
    eyebrow: "Zanim napiszesz",
    title: "Częste pytania",
    items: [
      { q: "Nie znam się na technologii. Zrozumiem, co dostanę?", a: "Tak. Piszę dla osoby, która płaci, nie dla programisty." },
      { q: "Co muszę Ci dać?", a: "Na początek opis pomysłu, a jeśli masz, to wycenę i umowę. Umowę czytam od strony technicznej, prawną zostaw prawnikowi. W trakcie budowy potrzebuję dostępu do kodu w trybie odczytu i do wersji testowej." },
      { q: "Ile to kosztuje?", a: "Zaczynamy od bezpłatnej rozmowy, 30 minut. Po niej dostajesz stałą cenę i sam decydujesz, czy idziemy dalej." },
      { q: "Czy wtedy projekt na pewno się uda?", a: "Tego nikt Ci nie obieca. Będziesz wiedzieć, za co płacisz, i zobaczysz problem po etapie, a nie po ostatniej fakturze. Tego, czy ludzie kupią Twój produkt, za Ciebie nie sprawdzę." },
    ],
  },
  contact: {
    lead: "Napisz w dwóch zdaniach, co chcesz zbudować i na czym stoisz: pomysł, wycena czy trwająca budowa.",
    subject: "Zanim zlecisz software: nowa wiadomość ze strony softarm.pl",
  },
};
