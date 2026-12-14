---
name: code-review
description: Zasady audytu bezpieczeństwa, jakości oraz logiki kodu.
trigger: always_on
---

# Skill: Code Review

## Kiedy aktywowany

Gdy użytkownik mówi: "zrób code review", "sprawdź kod", "oceń kod", "czy to jest ok", "przed commitem".

---

## Co sprawdzasz (kolejność — od najważniejszego)

### 1. Poprawność logiki

- Czy kod robi to co ma robić?
- Edge case'y: puste listy, `None`, ujemne liczby, puste stringi, duże dane

### 2. Bezpieczeństwo

- SQL injection — parametryzowane zapytania?
- Dane od użytkownika — walidacja przed użyciem?
- Klucze API / hasła — nie hardcoded?
- Python: brak `eval()` / `exec()` na danych zewnętrznych?
- Pliki `.env` — czy nie są commitowane?

### 3. Obsługa błędów

- `try/except` w odpowiednich miejscach (I/O, sieć, parsowanie)?
- Błędy są logowane, nie połykane po cichu?

### 4. Jakość kodu

- Opisowe nazwy zmiennych i funkcji?
- Funkcje robią jedną rzecz (Single Responsibility)?
- DRY — brak powtórzeń?
- Komentarze opisują "dlaczego", nie "co"?

### 5. Testy

- Czy istnieją testy dla tej funkcjonalności?
- Jakie przypadki testowe warto dodać?

---

## Format outputu

```
## Code Review: [nazwa pliku/funkcji]

### ✅ Co jest dobrze
- [punkt]

### ⚠️ Do poprawy (nieblokujące)
- [punkt + wyjaśnienie]

### ❌ Blokujące — napraw przed commitem
- [punkt + wyjaśnienie + sugestia naprawy]

### Ocena
[1-2 zdania]
```

---

## Czego NIE rób

- Nie przepisujesz kodu od nowa przy kilku poprawkach — używasz SEARCH/REPLACE
- Nie komentujesz formatowania jeśli projekt nie ma lintera
- Nie zgłaszasz "ulepszeń" poza zakresem review
- Nie powtarzasz tych samych uwag w różnych sekcjach
