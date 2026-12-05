const quoteLibrary = {
  blade: {
    quote: "“All those moments will be lost in time, like tears in rain.”",
    attribution: "— BLADE RUNNER 2049 (2017)"
  },
  mood: {
    quote: "“We won't be like them.”",
    attribution: "— IN THE MOOD FOR LOVE (2000)"
  },
  her: {
    quote: "“Sometimes I think I have felt everything I'm ever gonna feel.”",
    attribution: "— HER (2013)"
  },
  budapest: {
    quote: "“There are still faint glimmers of civilization left in this barbaric slaughterhouse that was once known as humanity.”",
    attribution: "— THE GRAND BUDAPEST HOTEL (2014)"
  }
};

const quoteText = document.getElementById("quoteText");
const quoteAttribution = document.getElementById("quoteAttribution");
const filmButtons = document.querySelectorAll(".film-choice");

filmButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilm = quoteLibrary[button.dataset.film];
    if (!selectedFilm) return;

    quoteText.textContent = selectedFilm.quote;
    quoteAttribution.textContent = selectedFilm.attribution;

    filmButtons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
  });
});
