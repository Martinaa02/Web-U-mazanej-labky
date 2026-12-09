const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const setMenuState = (isOpen) => {
  mainNav.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Zavrieť menu" : "Otvoriť menu");
};

menuToggle.addEventListener("click", () => {
  setMenuState(!mainNav.classList.contains("is-open"));
});

menuToggle.addEventListener("keydown", (event) => {
  if (event.key === " ") {
    event.preventDefault();
    setMenuState(!mainNav.classList.contains("is-open"));
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
    setMenuState(false);
    menuToggle.focus();
  }
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuState(false);
  }
});

const reservationForm = document.querySelector("#reservation-form");

if (reservationForm) {
  const dateInput = reservationForm.querySelector("#reservation-date");
  const timeInput = reservationForm.querySelector("#reservation-time");
  const guestsInput = reservationForm.querySelector("#reservation-guests");
  const nameInput = reservationForm.querySelector("#reservation-name");
  const emailInput = reservationForm.querySelector("#reservation-email");
  const phoneInput = reservationForm.querySelector("#reservation-phone");
  const consentInput = reservationForm.querySelector("#reservation-consent");
  const errorMessage = reservationForm.querySelector("#reservation-error");
  const successMessage = reservationForm.querySelector("#reservation-success");

  const setFieldError = (field, message) => {
    const errorElement = document.querySelector(`#${field.id}-error`);
    field.classList.toggle("is-invalid", Boolean(message));
    field.setAttribute("aria-invalid", String(Boolean(message)));
    if (errorElement) errorElement.textContent = message;
  };

  const clearFieldErrors = () => {
    reservationForm.querySelectorAll(".is-invalid").forEach((field) => {
      field.classList.remove("is-invalid");
      field.setAttribute("aria-invalid", "false");
    });
    reservationForm.querySelectorAll(".field-error").forEach((fieldError) => {
      fieldError.textContent = "";
    });
  };

  const validateField = (field) => {
    if (field === nameInput) {
      setFieldError(field, field.value.trim() ? "" : "Zadajte meno a priezvisko.");
    } else if (field === guestsInput) {
      const guests = Number(field.value);
      if (!field.value) {
        setFieldError(field, "Zadajte počet osôb.");
      } else if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
        setFieldError(field, "Počet osôb musí byť od 1 do 20.");
      } else {
        setFieldError(field, "");
      }
    } else if (field === emailInput) {
      setFieldError(field, field.validity.valid && field.value ? "" : "Zadajte platnú e-mailovú adresu.");
    } else if (field === phoneInput) {
      const phone = field.value.trim();
      const digits = phone.replace(/\D/g, "");
      const phoneAllowed = /^\+?[0-9][0-9\s]*$/.test(phone);
      if (!phone) {
        setFieldError(field, "Zadajte telefónne číslo.");
      } else if (!phoneAllowed || digits.length < 7 || digits.length > 15) {
        setFieldError(field, "Zadajte platné telefónne číslo.");
      } else {
        setFieldError(field, "");
      }
    } else if (field === dateInput) {
      if (!field.value) {
        setFieldError(field, "Vyberte dátum návštevy.");
      } else {
        const date = new Date(`${field.value}T12:00:00`);
        if (date < new Date(`${toLocalDateValue(new Date())}T00:00:00`)) {
          setFieldError(field, "Rezervácia nesmie byť v minulosti.");
        } else if (date.getDay() === 1) {
          setFieldError(field, "V pondelok je kaviareň zatvorená.");
        } else {
          setFieldError(field, "");
        }
      }
    } else if (field === timeInput) {
      setFieldError(field, field.value ? "" : "Vyberte čas návštevy.");
    } else if (field === consentInput) {
      setFieldError(field, field.checked ? "" : "Musíte súhlasiť s pravidlami kaviarne.");
    }
  };

  const toLocalDateValue = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  dateInput.min = toLocalDateValue(today);

  const getOpeningHours = (dateValue) => {
    if (!dateValue) return null;

    const date = new Date(`${dateValue}T12:00:00`);
    const day = date.getDay();
    if (day === 1) return null;

    return day === 5 || day === 6
      ? { open: 10 * 60, close: 20 * 60 }
      : { open: 10 * 60, close: 19 * 60 };
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
  };

  const updateTimeOptions = () => {
    timeInput.innerHTML = '<option value="">Vyberte čas</option>';
    errorMessage.textContent = "";
    successMessage.textContent = "";

    const hours = getOpeningHours(dateInput.value);
    if (!hours) {
      timeInput.setAttribute("disabled", "");
      return;
    }

    timeInput.removeAttribute("disabled");
    errorMessage.textContent = "";

    const now = new Date();
    for (let minutes = hours.open; minutes <= hours.close - 90; minutes += 30) {
      const optionDate = new Date(`${dateInput.value}T${formatTime(minutes)}:00`);
      if (dateInput.value === toLocalDateValue(now) && optionDate <= now) continue;

      const option = document.createElement("option");
      option.value = formatTime(minutes);
      option.textContent = formatTime(minutes);
      timeInput.append(option);
    }

  };

  dateInput.addEventListener("change", () => {
    updateTimeOptions();
    validateField(dateInput);
  });

  let hasSubmitted = false;

  reservationForm.addEventListener("input", (event) => {
    if (hasSubmitted && event.target.matches("input, select")) {
      validateField(event.target);
    }
    if (event.target === consentInput && consentInput.checked) {
      setFieldError(consentInput, "");
    }
    errorMessage.textContent = "";
    successMessage.textContent = "";
  });

  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hasSubmitted = true;
    errorMessage.textContent = "";
    successMessage.textContent = "";

    clearFieldErrors();
    [nameInput, guestsInput, emailInput, dateInput, phoneInput, timeInput, consentInput].forEach(validateField);

    const invalidField = reservationForm.querySelector(".is-invalid");
    if (invalidField) {
      errorMessage.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      invalidField.focus();
      return;
    }

    const guests = Number(guestsInput.value);
    if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
      setFieldError(guestsInput, "Počet osôb musí byť od 1 do 20.");
      errorMessage.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      guestsInput.focus();
      return;
    }

    const hours = getOpeningHours(dateInput.value);
    if (!hours) {
      setFieldError(dateInput, "V pondelok je kaviareň zatvorená.");
      errorMessage.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      dateInput.focus();
      return;
    }

    const [hoursPart, minutesPart] = timeInput.value.split(":").map(Number);
    const selectedMinutes = hoursPart * 60 + minutesPart;
    const reservationDate = new Date(`${dateInput.value}T${timeInput.value}:00`);
    const now = new Date();

    if (reservationDate <= now) {
      setFieldError(timeInput, "Vyberte budúci čas návštevy.");
      errorMessage.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      timeInput.focus();
      return;
    }

    if (selectedMinutes < hours.open || selectedMinutes > hours.close - 90) {
      setFieldError(timeInput, "Vyberte čas v rámci otváracích hodín.");
      errorMessage.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      timeInput.focus();
      return;
    }

    errorMessage.textContent = "";
    successMessage.textContent = "✓ Ďakujeme! Vaša testovacia rezervácia bola úspešne vytvorená.";
  });

  updateTimeOptions();
}

const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const galleryLightbox = document.querySelector("#gallery-lightbox");

if (galleryItems.length && galleryLightbox) {
  const lightboxImage = galleryLightbox.querySelector(".gallery-lightbox-image");
  const closeButton = galleryLightbox.querySelector(".gallery-lightbox-close");
  const previousButton = galleryLightbox.querySelector(".gallery-lightbox-previous");
  const nextButton = galleryLightbox.querySelector(".gallery-lightbox-next");
  let currentGalleryIndex = 0;
  let lastGalleryTrigger = null;
  let previousBodyOverflow = "";

  const showGalleryImage = (index) => {
    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const image = galleryItems[currentGalleryIndex].querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
  };

  const closeGalleryLightbox = () => {
    galleryLightbox.hidden = true;
    galleryLightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousBodyOverflow;
    lastGalleryTrigger?.focus();
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      lastGalleryTrigger = item;
      previousBodyOverflow = document.body.style.overflow;
      showGalleryImage(index);
      galleryLightbox.hidden = false;
      galleryLightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", closeGalleryLightbox);
  previousButton.addEventListener("click", () => showGalleryImage(currentGalleryIndex - 1));
  nextButton.addEventListener("click", () => showGalleryImage(currentGalleryIndex + 1));

  galleryLightbox.addEventListener("click", (event) => {
    if (event.target === galleryLightbox) closeGalleryLightbox();
  });

  galleryLightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeGalleryLightbox();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showGalleryImage(currentGalleryIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showGalleryImage(currentGalleryIndex + 1);
    } else if (event.key === "Tab") {
      const buttons = [closeButton, previousButton, nextButton];
      const currentButtonIndex = buttons.indexOf(document.activeElement);
      if (event.shiftKey && currentButtonIndex === 0) {
        event.preventDefault();
        nextButton.focus();
      } else if (!event.shiftKey && currentButtonIndex === buttons.length - 1) {
        event.preventDefault();
        closeButton.focus();
      }
    }
  });
}

const eventCalendarGrid = document.querySelector("#event-calendar-grid");

if (eventCalendarGrid) {
  const eventData = [
    {
      id: "mikulas",
      title: "Mikuláš s mačičkami",
      date: "2026-12-06",
      startTime: "16:00",
      dateLabel: "6.12. 2026, 16:00",
      price: "Cena: 6€ / osoba",
      capacity: 20,
      capacityLabel: "Kapacita: 20 osôb",
      minGuests: 1,
      description: "Zažite Mikuláša trochu netradične – v spoločnosti našich chlpatých hostiteľov! Čaká vás čarovná vianočná atmosféra, voňavý punč, chutné mačacie sušienky a malé mikulášske prekvapenie. Príďte si oddýchnuť od predvianočného zhonu a užite si popoludnie plné pohody, radosti a mačacieho pradenia. Vianočné občerstvenie a mikulášsky balíček sú zahrnuté v cene.",
      image: "img/akcie/mikulas.webp",
      imageAlt: "Vianočná výzdoba, punč a mačka v kaviarni"
    },
    {
      id: "tvorive-dielne",
      title: "Vianočné tvorivé dielne",
      date: "2026-12-11",
      startTime: "16:00",
      endTime: "18:00",
      dateLabel: "11.12. 2026, 16:00 – 18:00",
      price: "Cena: 15€/osoba",
      capacity: 12,
      capacityLabel: "Kapacita: 12 osôb",
      minGuests: 1,
      description: "Popustite uzdu svojej fantázii a vdýchnite Vianociam trochu mačacieho kúzla! Spoločne si vyrobíme originálne vianočné ozdoby a dekorácie s mačacími motívmi, ktoré si odnesiete domov. Čaká vás príjemné tvorivé popoludnie pri voňavom teplom nápoji a v spoločnosti našich chlpatých kamarátov. Všetok potrebný materiál, pomôcky a jeden teplý nápoj sú zahrnuté v cene.",
      image: "img/akcie/tvorive-dielne.webp",
      imageAlt: "Mačka vianočne vyzdobenej kaviarne pri tvorivom stole s ozdobami"
    },
    {
      id: "vianocny-kviz",
      title: "Vianočný kvíz",
      date: "2026-12-15",
      startTime: "17:00",
      endTime: "18:30",
      dateLabel: "15.12. 2026, 17:00 – 18:30",
      price: "Cena: 5€ / osoba",
      capacity: 20,
      capacityLabel: "Kapacita: 20 osôb",
      minGuests: 2,
      maxGuests: 4,
      teamSizeLabel: "Veľkosť tímu: 2 – 4 osoby",
      description: "Ako dobre poznáte vianočné rozprávky, sviatočné tradície a tajomstvá mačacieho sveta? Zostavte tím priateľov a príďte si preveriť svoje vedomosti na náš Vianočný kvíz! Čaká vás večer plný zábavných otázok, smiechu, príjemnej atmosféry a mačacieho pradenia. Pre najúspešnejšie tímy máme pripravené malé odmeny a na každého účastníka čaká šálka voňavého vianočného punču, ktorá je zahrnutá v cene.",
      image: "img/akcie/vianocny-kviz.webp",
      imageAlt: "Mačka, punč a vianočné občerstvenie pripravené na kvíz"
    }
  ];

  const monthNames = [
    "Január", "Február", "Marec", "Apríl", "Máj", "Jún",
    "Júl", "August", "September", "Október", "November", "December"
  ];
  const eventEmptyPrompt = document.querySelector("#event-empty-prompt");
  const eventDetail = document.querySelector("#event-detail");
  const eventRegistration = document.querySelector("#event-registration");
  const eventList = document.querySelector("#event-list");
  const monthTitle = document.querySelector("#event-calendar-title");
  const previousMonthButton = document.querySelector("#event-previous-month");
  const nextMonthButton = document.querySelector("#event-next-month");
  const eventImage = document.querySelector("#event-image");
  const eventTitle = document.querySelector("#event-title");
  const eventDate = document.querySelector("#event-date");
  const eventPrice = document.querySelector("#event-price");
  const eventCapacity = document.querySelector("#event-capacity");
  const eventTeam = document.querySelector("#event-team");
  const eventDescription = document.querySelector("#event-description");
  const eventDetailPanel = document.querySelector(".event-detail-panel");
  const registrationForm = document.querySelector("#event-registration-form");
  const registrationFields = document.querySelector("#event-registration-fields");
  const registrationClosed = document.querySelector("#event-registration-closed");
  const formError = document.querySelector("#event-form-error");
  const formSuccess = document.querySelector("#event-form-success");
  const nameInput = document.querySelector("#event-name");
  const phoneInput = document.querySelector("#event-phone");
  const emailInput = document.querySelector("#event-email");
  const guestsInput = document.querySelector("#event-guests");
  const consentInput = document.querySelector("#event-consent");
  let selectedEvent = null;
  let calendarYear = 2026;
  let calendarMonth = 11;
  let hasAttemptedSubmit = false;

  const hasEventStarted = (eventItem) => new Date(`${eventItem.date}T${eventItem.startTime}:00`) <= new Date();

  const renderCalendar = () => {
    monthTitle.textContent = `${monthNames[calendarMonth]} ${calendarYear}`;
    eventCalendarGrid.setAttribute("aria-label", `Dátumy v kalendári ${monthNames[calendarMonth]} ${calendarYear}`);
    eventCalendarGrid.replaceChildren();

    const firstWeekday = (new Date(calendarYear, calendarMonth, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    const eventByDate = new Map(eventData.map((item) => [item.date, item]));
    const isCompactCalendar = window.matchMedia("(max-width: 980px)").matches;
    const calendarCellCount = isCompactCalendar
      ? Math.ceil((firstWeekday + daysInMonth) / 7) * 7
      : 42;

    for (let index = 0; index < calendarCellCount; index += 1) {
      const dayNumber = index - firstWeekday + 1;
      if (dayNumber < 1 || dayNumber > daysInMonth) {
        const emptyDay = document.createElement("span");
        emptyDay.className = "event-calendar-empty";
        emptyDay.setAttribute("aria-hidden", "true");
        eventCalendarGrid.append(emptyDay);
        continue;
      }

      const dateValue = `${calendarYear}-${String(calendarMonth + 1).padStart(2, "0")}-${String(dayNumber).padStart(2, "0")}`;
      const eventItem = eventByDate.get(dateValue);
      if (!eventItem) {
        const day = document.createElement("span");
        day.className = "event-calendar-day";
        day.textContent = String(dayNumber);
        eventCalendarGrid.append(day);
        continue;
      }

      const dayButton = document.createElement("button");
      dayButton.type = "button";
      dayButton.className = "event-calendar-day";
      dayButton.textContent = String(dayNumber);
      dayButton.setAttribute("aria-label", `${dayNumber} ${monthNames[calendarMonth]} ${calendarYear} – ${eventItem.title}`);
      dayButton.setAttribute("aria-pressed", String(selectedEvent && eventItem.id === selectedEvent.id));
      if (selectedEvent && eventItem.id === selectedEvent.id) dayButton.classList.add("is-selected");
      if (hasEventStarted(eventItem)) dayButton.classList.add("is-past");
      dayButton.addEventListener("click", () => selectEvent(eventItem.id, "calendar"));
      eventCalendarGrid.append(dayButton);
    }
  };

  const renderEventList = () => {
    eventList.replaceChildren();

    eventData.forEach((eventItem) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "event-list-card";
      card.setAttribute("aria-label", `Viac info: ${eventItem.title}`);
      card.setAttribute("aria-pressed", String(selectedEvent && eventItem.id === selectedEvent.id));
      if (selectedEvent && eventItem.id === selectedEvent.id) card.classList.add("is-selected");

      const eventDateValue = new Date(`${eventItem.date}T12:00:00`);
      const dateBadge = document.createElement("span");
      dateBadge.className = "event-list-date";
      const dayNumber = document.createElement("strong");
      dayNumber.textContent = `${String(eventDateValue.getDate()).padStart(2, "0")}.`;
      const monthName = document.createElement("span");
      monthName.textContent = monthNames[eventDateValue.getMonth()];
      dateBadge.append(dayNumber, monthName);

      const copy = document.createElement("span");
      copy.className = "event-list-copy";
      const title = document.createElement("span");
      title.className = "event-list-title";
      title.textContent = eventItem.title;
      copy.append(title);
      if (hasEventStarted(eventItem)) {
        const status = document.createElement("span");
        status.className = "event-list-status";
        status.textContent = "Prihlasovanie ukončené";
        copy.append(status);
      }

      const image = document.createElement("img");
      image.className = "event-list-image";
      image.src = eventItem.image;
      image.alt = "";
      image.loading = "lazy";
      const moreInfo = document.createElement("span");
      moreInfo.className = "event-list-more";
      moreInfo.textContent = "Viac info";
      const media = document.createElement("span");
      media.className = "event-list-media";
      media.append(image, moreInfo);

      card.append(dateBadge, copy, media);
      card.addEventListener("click", () => selectEvent(eventItem.id, "list"));
      eventList.append(card);
    });
  };

  const clearFormErrors = () => {
    registrationForm.querySelectorAll(".is-invalid").forEach((field) => {
      field.classList.remove("is-invalid");
      field.setAttribute("aria-invalid", "false");
    });
    registrationForm.querySelectorAll(".field-error").forEach((message) => {
      message.textContent = "";
    });
  };

  const setFieldError = (field, message) => {
    const errorMessage = document.querySelector(`#${field.id}-error`);
    field.classList.toggle("is-invalid", Boolean(message));
    field.setAttribute("aria-invalid", String(Boolean(message)));
    if (errorMessage) errorMessage.textContent = message;
  };

  const validateEventField = (field) => {
    if (field === nameInput) {
      setFieldError(field, field.value.trim() ? "" : "Zadajte meno a priezvisko.");
    } else if (field === phoneInput) {
      const phone = field.value.trim();
      const digits = phone.replace(/\D/g, "");
      const phoneAllowed = /^\+?[0-9][0-9\s]*$/.test(phone);
      setFieldError(
        field,
        phone && phoneAllowed && digits.length >= 7 && digits.length <= 15
          ? ""
          : "Zadajte platné telefónne číslo."
      );
    } else if (field === emailInput) {
      setFieldError(field, field.value.trim() && field.validity.valid ? "" : "Zadajte platnú e-mailovú adresu.");
    } else if (field === guestsInput) {
      const guests = Number(field.value);
      const minGuests = selectedEvent.minGuests;
      const maxGuests = selectedEvent.maxGuests || selectedEvent.capacity;
      const valid = Number.isInteger(guests) && guests >= minGuests && guests <= maxGuests;
      setFieldError(
        field,
        valid ? "" : `Zadajte počet osôb od ${minGuests} do ${maxGuests}.`
      );
    } else if (field === consentInput) {
      setFieldError(field, field.checked ? "" : "Musíte súhlasiť s pravidlami kaviarne.");
    }
  };

  const renderEventDetail = () => {
    if (!selectedEvent) {
      eventEmptyPrompt.hidden = false;
      eventDetail.hidden = true;
      eventRegistration.hidden = true;
      return;
    }

    eventEmptyPrompt.hidden = true;
    eventDetail.hidden = false;

    eventImage.src = selectedEvent.image;
    eventImage.alt = selectedEvent.imageAlt;
    eventTitle.textContent = selectedEvent.title;
    eventDate.textContent = selectedEvent.dateLabel;
    eventPrice.textContent = selectedEvent.price;
    eventCapacity.textContent = selectedEvent.capacityLabel;
    eventTeam.hidden = !selectedEvent.teamSizeLabel;
    eventTeam.textContent = selectedEvent.teamSizeLabel || "";
    eventDescription.textContent = selectedEvent.description;

    const ended = hasEventStarted(selectedEvent);
    eventRegistration.hidden = ended;
    registrationFields.disabled = ended;
    registrationClosed.hidden = !ended;
    guestsInput.min = String(selectedEvent.minGuests);
    guestsInput.max = String(selectedEvent.maxGuests || selectedEvent.capacity);
    registrationForm.reset();
    clearFormErrors();
    formError.textContent = "";
    formSuccess.textContent = "";
    hasAttemptedSubmit = false;
  };

  const closeRegistration = () => {
    registrationFields.disabled = true;
    registrationClosed.hidden = false;
  };

  function selectEvent(eventId, selectionSource) {
    const eventItem = eventData.find((item) => item.id === eventId);
    if (!eventItem) return;

    selectedEvent = eventItem;
    const eventDateValue = new Date(`${eventItem.date}T12:00:00`);
    calendarYear = eventDateValue.getFullYear();
    calendarMonth = eventDateValue.getMonth();
    renderCalendar();
    renderEventList();
    renderEventDetail();
    const activeSelection = selectionSource === "calendar"
      ? eventCalendarGrid.querySelector(".is-selected")
      : eventList.querySelector(".is-selected");
    if (window.matchMedia("(max-width: 980px)").matches) {
      activeSelection?.focus({ preventScroll: true });
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const titleElement = eventDetailPanel?.querySelector("#event-title");
          if (!titleElement) return;

          const titleRect = titleElement.getBoundingClientRect();
          const headerHeight = 82;
          const titleOffset = 24;
          const targetTop = window.scrollY + titleRect.top - headerHeight - titleOffset;
          window.scrollTo({
            top: Math.max(0, targetTop),
            behavior: "smooth"
          });
        });
      });
    } else {
      activeSelection?.focus();
    }
  }

  const changeMonth = (amount) => {
    const monthDate = new Date(calendarYear, calendarMonth + amount, 1);
    calendarYear = monthDate.getFullYear();
    calendarMonth = monthDate.getMonth();
    renderCalendar();
  };

  const compactCalendarMedia = window.matchMedia("(max-width: 980px)");
  compactCalendarMedia.addEventListener("change", renderCalendar);

  previousMonthButton.addEventListener("click", () => changeMonth(-1));
  nextMonthButton.addEventListener("click", () => changeMonth(1));

  const handleFormChange = (event) => {
    if (event.target.matches("input") && hasAttemptedSubmit) {
      validateEventField(event.target);
    }
    formError.textContent = "";
    formSuccess.textContent = "";
  };

  registrationForm.addEventListener("input", handleFormChange);
  registrationForm.addEventListener("change", handleFormChange);
  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!selectedEvent) return;
    if (hasEventStarted(selectedEvent)) {
      closeRegistration();
      return;
    }

    hasAttemptedSubmit = true;
    formError.textContent = "";
    formSuccess.textContent = "";
    clearFormErrors();
    [nameInput, phoneInput, emailInput, guestsInput, consentInput].forEach(validateEventField);

    const firstInvalidField = registrationForm.querySelector(".is-invalid");
    if (firstInvalidField) {
      formError.textContent = "! Prosím, vyplňte správne všetky povinné údaje.";
      firstInvalidField.focus();
      return;
    }

    formSuccess.textContent = "✓ Ďakujeme! Vaša testovacia prihláška bola úspešne odoslaná.";
  });

  renderCalendar();
  renderEventList();
  renderEventDetail();
}
