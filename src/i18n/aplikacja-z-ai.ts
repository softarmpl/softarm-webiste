// Treść podstrony /aplikacja-z-ai/ (na razie tylko po polsku).
// Intencja: ktoś buduje własny pomysł sam, z AI, i chce wiedzieć, czy może wpuścić ludzi.
export const aplikacjaZAi = {
  path: "/aplikacja-z-ai/",
  meta: {
    title: "Aplikacja zbudowana z AI: czy można ją wypuścić? · Kamil Wałdoch",
    description:
      "Budujesz sam w Lovable, Cursorze albo Claude Code i nie wiesz, czy możesz wpuścić ludzi? Cztery rzeczy do sprawdzenia w domu i pomoc kogoś, kto poprowadzi Cię do produkcji.",
    ogEyebrow: "Aplikacja zbudowana z AI",
    ogTitle: "U mnie działa. Czy mogę wpuścić ludzi?",
  },
  hero: {
    eyebrow: "Budujesz sam, z AI",
    title: "U mnie działa. Czy mogę wpuścić ludzi?",
    lead: "To zależy głównie od tego, kto widzi czyje dane, gdzie leżą klucze i czy odtworzysz bazę po awarii. Sprawdzę to i powiem: teraz, po poprawkach albo jeszcze nie. Budujesz dalej sam, ja prowadzę Cię do produkcji.",
    ctaPrimary: "Opisz swoją aplikację",
    ctaSecondary: "Najpierw sprawdzę sam",
  },
  check: {
    eyebrow: "Do zrobienia w domu",
    title: "Cztery rzeczy, które sprawdzisz sam",
    lead: "Rób to tylko na własnej aplikacji i na danych testowych.",
    badLabel: "Zatrzymaj się, jeśli",
    items: [
      {
        title: "Dwa konta",
        body: "Załóż dwa konta. Na pierwszym dodaj zamówienie, notatkę, cokolwiek. Skopiuj adres tej strony i otwórz go na drugim koncie.",
        bad: "drugie konto widzi dane pierwszego.",
      },
      {
        title: "Klucze",
        body: "Otwórz aplikację w przeglądarce, włącz narzędzia deweloperskie i przeszukaj pliki strony. Szukaj kluczy tajnych, np. sk_live_ (Stripe) albo sb_secret_ (Supabase). Klucze publiczne mogą tam być.",
        bad: "znajdziesz klucz tajny. Unieważnij go i wygeneruj nowy, samo usunięcie z kodu nie wystarczy.",
      },
      {
        title: "Kopia bazy",
        body: "Odtwórz wczorajszą bazę w osobnym, pustym projekcie i uruchom na niej aplikację.",
        bad: "nie wiesz, od czego zacząć. Kopia, której nikt nie odtworzył, może nie zadziałać.",
      },
      {
        title: "Rachunek",
        body: "Sprawdź, czy masz limit wydatków u dostawcy AI i na hostingu, i czy jeden użytkownik może wywołać płatną funkcję tysiąc razy z rzędu.",
        bad: "limitu nie ma. Za cudzy skrypt puszczony na noc zapłacisz Ty.",
      },
    ],
    note: "Jeśli wszystko wyszło dobrze, najprostsze błędy masz z głowy. Adres strony to jednak tylko jedna droga do danych, druga prowadzi przez API i tam trzeba zajrzeć osobno.",
    stat: {
      n: "91%",
      text: "z 200 zbadanych, publicznie działających aplikacji zbudowanych z AI miało co najmniej jedną lukę. Najpoważniejsze dotyczyły głównie dostępu do danych, wstrzykiwania kodu i logowania.",
      source: "Badanie na arXiv, 2026",
      href: "https://arxiv.org/abs/2606.23130",
    },
  },
  help: {
    eyebrow: "W czym pomagam",
    title: "Budujesz dalej sam",
    lead: "Kod zostaje u Ciebie. Jeśli wolisz oddać którąś poprawkę, wyceniam ją osobno.",
    items: [
      {
        title: "„Chcę wiedzieć, czy mogę wystartować.”",
        body: "Przeglądam kod, dostęp do danych, logowanie, klucze i wdrożenie. Dostajesz decyzję i listę blokerów: co się stanie, jeśli je zostawisz, i co poprawić najpierw.",
      },
      {
        title: "„Chcę pisać dalej, ale z kimś, kto pilnuje.”",
        body: "Rozmawiamy regularnie, a ja sprawdzam zmiany, na których najłatwiej się przejechać: logowanie, płatności, uprawnienia i dane użytkowników.",
      },
      {
        title: "„AI naprawia jedno, a psuje drugie.”",
        body: "Mówię, co zostawić, a co napisać od nowa. Ustawiamy testy i zasady dla AI, żeby kolejna zmiana nie rozwalała tego, co już działa.",
      },
      {
        title: "„Ile mnie to będzie kosztować co miesiąc?”",
        body: "Liczymy hosting, bazę, tokeny AI i Twój czas, zanim zobaczysz je na fakturze.",
      },
    ],
  },
  proof: {
    eyebrow: "Kto to sprawdza",
    title: "16 lat przy systemach, które musiały działać",
    body: "Nazywam się Kamil Wałdoch, jestem architektem i tech leadem.",
    items: [
      { title: "Cybersecurity", body: "Platforma na ok. 4000 użytkowników, która sama była celem ataków. Żadnego udanego włamania przez cały czas działania systemu." },
      { title: "Fintech", body: "Produkt oparty na LLM, od zera do produkcji. Potem audyt bezpieczeństwa SOC 2 Type II, od strony technicznej prowadzony bezpośrednio z audytorem." },
    ],
    more: "Zobacz projekty",
  },
  faq: {
    eyebrow: "Zanim napiszesz",
    title: "Częste pytania",
    items: [
      { q: "Nie jestem programistą. Zrozumiem, co dostanę?", a: "Tak. Piszę dla właściciela, nie dla programisty. Przy każdej poprawce możesz dostać opis, który wkleisz swojemu narzędziu AI." },
      { q: "Co muszę Ci dać?", a: "Dostęp do kodu w trybie odczytu, wersję testową i kilka zdań o tym, kto ma z tego korzystać. Haseł i kluczy z produkcji nie wysyłaj." },
      { q: "Ile to kosztuje?", a: "Zaczynamy od bezpłatnej rozmowy, 30 minut. Po niej dostajesz stałą cenę za przegląd i sam decydujesz, czy idziemy dalej." },
      { q: "Czy po przeglądzie aplikacja będzie bezpieczna?", a: "Będziesz znać zagrożenia, które znalazłem, i wiedzieć, które blokują start. To nie jest test penetracyjny, opinia prawna o RODO ani gwarancja, że nic się nie wydarzy." },
    ],
  },
  contact: {
    lead: "Napisz w dwóch zdaniach, co budujesz i w czym. Jeśli któreś z czterech sprawdzeń wyszło źle, napisz które.",
    subject: "Aplikacja z AI: nowa wiadomość ze strony softarm.pl",
  },
};
