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
      price: "Cena: 6 € / osoba",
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
      price: "Cena: 15 €/osoba",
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
      price: "Cena: 5 € / osoba",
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
      dayButton.setAttribute("aria-pressed", String(Boolean(selectedEvent && eventItem.id === selectedEvent.id)));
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
      card.setAttribute("aria-pressed", String(Boolean(selectedEvent && eventItem.id === selectedEvent.id)));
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
  if (compactCalendarMedia.addEventListener) {
    compactCalendarMedia.addEventListener("change", renderCalendar);
  } else if (compactCalendarMedia.addListener) {
    compactCalendarMedia.addListener(renderCalendar);
  }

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

const menuList = document.querySelector("#menu-list");

if (menuList) {
  const shared = {
    espresso: { name: "Espresso", size: "30 ml", price: "2,00 €", vegan: true },
    espressoDoppio: { name: "Espresso doppio", size: "60 ml", price: "3,00 €", vegan: true },
    espressoLungo: { name: "Espresso lungo", size: "90 ml", price: "2,20 €", vegan: true },
    americano: { name: "Americano", size: "150 ml", price: "2,30 €", vegan: true },
    lunino: { name: "Lunino čokoládové pokušenie", size: "250 ml", price: "4,20 €", cat: true, vegan: true, description: "Intenzívna horká čokoláda s ovseným mliekom." },
    bert: { name: "Bertov Earl Grey", size: "400 ml", price: "3,20 €", cat: true, vegan: true, description: "Britský čierny čaj s jemnou vôňou bergamotu." },
    looseTea: { name: "Sypaný čaj", size: "400 ml", price: "2,90 €", vegan: true },
    mintTea: { name: "Čerstvý mätový čaj", size: "400 ml", price: "3,20 €", vegan: true },
    gingerTea: { name: "Čerstvý zázvorový čaj", size: "400 ml", price: "3,20 €", vegan: true },
    raspberryLemonade: { name: "Malinová limonáda", size: "500 ml", price: "3,90 €", vegan: true, description: "Maliny, citrón a mäta." },
    elderflowerLemonade: { name: "Bazová limonáda", size: "500 ml", price: "3,70 €", vegan: true, description: "Bazový sirup, citrón a mäta." },
    citrusMintLemonade: { name: "Citrónovo-mätová limonáda", size: "500 ml", price: "3,70 €", vegan: true, description: "Čerstvý citrón, limetka a mäta." },
    miinaLemonade: { name: "Miina trojfarebná limonáda", size: "500 ml", price: "4,50 €", cat: true, vegan: true, description: "Hravá kombinácia jahôd, pomaranča a čučoriedok. Pestrá a osviežujúca, presne ako naša Mia." },
    icedTea: { name: "Domáci ľadový čaj", size: "500 ml", price: "3,50 €", vegan: true },
    orangeJuice: { name: "Čerstvá pomarančová šťava", size: "250 ml", price: "3,90 €", vegan: true },
    toffeeBrownie: { name: "Toffee Brownie", size: "110 g", price: "4,60 €", cat: true, vegan: true, description: "Lahodné vegánske čokoládové brownie so slaným karamelom a pekanovými orechmi." },
    bananaBread: { name: "Banánový chlebík", size: "100 g", price: "3,40 €", vegan: true },
    hummusToast: { name: "Hummus toast", size: "160 g", price: "4,90 €", vegan: true },
    avocadoToast: { name: "Avokádový toast", size: "160 g", price: "5,40 €", vegan: true },
    nuts: { name: "Mix orechov", size: "80 g", price: "2,90 €", vegan: true },
    saltySticks: { name: "Slané tyčinky", size: "80 g", price: "2,00 €", vegan: true },
    hotApple: { name: "Horúce jablko", size: "300 ml", price: "3,80 €", vegan: true },
    winterPunch: { name: "Vianočný nealkoholický punč", size: "300 ml", price: "3,90 €", vegan: true },
    crumble: { name: "Jablkovo-škoricový crumble", size: "150 g", price: "4,40 €", vegan: true },
    warmWine: { name: "Varené červené víno", size: "200 ml", price: "4,20 €", description: "Červené víno, pomaranč, škorica a klinčeky." },
    alcoholicWinterPunch: { name: "Vianočný punč", size: "300 ml", price: "4,90 €", description: "Červené víno, rum, ovocie a vianočné korenie." },
    irishCoffee: { name: "Írska káva", size: "200 ml", price: "5,50 €", description: "Káva, írska whiskey, trstinový cukor a šľahačka." },
    bananaSmoothie: { name: "Banánovo-kakaové smoothie", size: "300 ml", price: "4,50 €", vegan: true, description: "Banán, kakao a ovsené mlieko." },
    forestSmoothie: { name: "Lesné smoothie", size: "300 ml", price: "4,70 €", vegan: true, description: "Čučoriedky, maliny, banán a rastlinné mlieko." },
    veganCheesecake: { name: "Vegánsky malinový cheesecake", size: "130 g", price: "4,90 €", vegan: true, description: "Jemný kešu krém, orechový základ a malinový preliv." },
    coconutBalls: { name: "Kokosovo-čokoládové guľôčky", size: "60 g", price: "2,90 €", vegan: true, description: "Datle, kokos a horká čokoláda." },
    veganPanini: { name: "Vegánske panini", size: "180 g", price: "5,50 €", vegan: true, description: "Grilovaná zelenina, hummus a bazalkové pesto bez syra." }
  };

  const menuCategories = {
    seasonal: {
      title: "Sezónna ponuka",
      photo: "img/ponuka/sezonna.webp",
      alt: "Perníkové latte, vianočný punč, škoricové pečivo a sušienky na drevenom stole.",
      intro: "December – február",
      sections: [{
        title: "Zimné mačacie pokušenia",
        intro: "Keď vonku mrzne, u nás hreje káva a mačacie pradenie.",
        items: [
          { name: "Perníkové latte", size: "300 ml", price: "4,20 €", description: "Espresso, jemná mliečna pena, perníkový sirup a voňavá škorica." },
          { name: "Vianočné cappuccino", size: "200 ml", price: "3,90 €", description: "Cappuccino s vanilkou, škoricou a štipkou kakaa." },
          { name: "Karamelová horúca čokoláda", size: "250 ml", price: "4,50 €", description: "Mliečna čokoláda so slaným karamelom a šľahačkou." },
          { name: "Horúce jablko", size: "300 ml", price: "3,80 €", vegan: true, description: "Teplý jablkový nápoj so škoricou, klinčekmi a pomarančom." },
          { name: "Vianočný nealkoholický punč", size: "300 ml", price: "3,90 €", vegan: true, description: "Ovocná šťava, pomaranč, jablko a voňavé vianočné korenie." },
          { name: "Perníkový cheesecake", size: "130 g", price: "4,90 €", description: "Krémový cheesecake s perníkovým základom a škoricou." },
          { name: "Škoricové hniezdo", size: "110 g", price: "3,80 €", description: "Nadýchané kysnuté pečivo so škoricovou náplňou a vanilkovou polevou." },
          { name: "Vianočné mačacie labky", size: "80 g", price: "3,20 €", description: "Maslové sušienky v tvare mačacích labiek, zdobené čokoládou." },
          { name: "Jablkovo-škoricový crumble", size: "150 g", price: "4,40 €", vegan: true, description: "Teplé pečené jablká s chrumkavou ovsenou posýpkou." }
        ]
      }, {
        title: "Zimné alkoholické špeciality",
        items: [
          shared.warmWine, shared.alcoholicWinterPunch, shared.irishCoffee
        ]
      }],
    },
    coffee: {
      title: "Káva a teplé nápoje",
      photo: "img/ponuka/kava.webp",
      alt: "Šálky kávy, horúca čokoláda a čaj v útulnej kaviarni.",
      intro: "Šálka pohody v spoločnosti mačacích labiek.",
      sections: [
        { title: "Kávová klasika", items: [
          shared.espresso, shared.espressoDoppio, shared.espressoLungo, shared.americano,
          { name: "Cappuccino", size: "180 ml", price: "2,80 €" },
          { name: "Caffè latte", size: "250 ml", price: "3,20 €" },
          { name: "Latte macchiato", size: "300 ml", price: "3,40 €" },
          { name: "Espresso macchiato", size: "50 ml", price: "2,40 €" }
        ]},
        { title: "Naše mačacie špeciality", items: [
          { name: "Oliverov Flat White", size: "180 ml", price: "3,60 €", cat: true, description: "Dvojité espresso s jemnou mliečnou mikropenou." },
          { name: "Cleo Cappuccino", size: "200 ml", price: "3,40 €", cat: true, description: "Elegantné cappuccino s nadýchanou penou a štipkou kakaa." },
          { name: "Škoricové latte", size: "300 ml", price: "3,90 €", cat: true, description: "Jemné latte so škoricovým sirupom a voňavou škoricou." },
          shared.lunino, { name: "Kasperova snehová čokoláda", size: "250 ml", price: "4,20 €", cat: true, description: "Biela horúca čokoláda so šľahačkou a marshmallow." }, shared.bert
        ]},
        { title: "Ostatné teplé nápoje", items: [
          { name: "Horúca mliečna čokoláda", size: "250 ml", price: "3,60 €" },
          { name: "Matcha latte", size: "250 ml", price: "4,10 €" },
          { name: "Chai latte", size: "250 ml", price: "3,80 €" },
          shared.looseTea, shared.mintTea, shared.gingerTea
        ]},
        { title: "Doplnky", items: [
          { name: "Rastlinné mlieko – ovsené alebo sójové", price: "0,40 €" },
          { name: "Šľahačka", price: "0,50 €" },
          { name: "Med", price: "0,30 €" }
        ]}
      ]
    },
    soft: {
      title: "Nealkoholické nápoje",
      photo: "img/ponuka/nealko.webp",
      alt: "Farebné ovocné limonády a ľadové matcha latte.",
      intro: "Malé osvieženie pre veľké chvíle pohody.",
      sections: [
        { title: "Domáce limonády", items: [
          shared.raspberryLemonade, shared.elderflowerLemonade, shared.citrusMintLemonade, shared.miinaLemonade
        ]},
        { title: "Ľadové nápoje", items: [
          { name: "Ľadová káva", size: "300 ml", price: "3,80 €" },
          { name: "Ľadové matcha latte", size: "300 ml", price: "4,30 €" },
          shared.icedTea,
          { name: "Čokoládový milkshake", size: "300 ml", price: "4,20 €" },
          { name: "Vanilkový milkshake", size: "300 ml", price: "4,20 €" }
        ]},
        { title: "Ostatné nealkoholické nápoje", items: [
          { name: "Minerálna voda – perlivá/neperlivá", size: "330 ml", price: "1,70 €" },
          { name: "Džús – pomaranč, jablko, multivitamín", size: "200 ml", price: "2,30 €" },
          shared.orangeJuice,
          { name: "Coca-Cola / Coca-Cola Zero", size: "330 ml", price: "2,50 €" },
          { name: "Tonic", size: "250 ml", price: "2,50 €" },
          { name: "Džbán vody s citrónom a mätou", size: "1 000 ml", price: "2,00 €" },
          shared.bananaSmoothie, shared.forestSmoothie
        ]}
      ]
    },
    alcohol: {
      title: "Alkoholické nápoje",
      photo: "img/ponuka/alkohol.webp",
      alt: "Poháre s miešanými nápojmi, červeným vínom a proseccom.",
      intro: "Na príjemné stretnutia a výnimočné chvíle.",
      sections: [
        { title: "Víno a prosecco", items: [
          { name: "Biele víno – Pinot Grigio", size: "150 ml", price: "3,50 €" },
          { name: "Červené víno – Merlot", size: "150 ml", price: "3,50 €" },
          { name: "Ružové víno – Rosé", size: "150 ml", price: "3,50 €" },
          { name: "Prosecco", size: "150 ml", price: "4,20 €" }
        ]},
        { title: "Miešané nápoje", items: [
          { name: "Aperol Spritz", size: "250 ml", price: "6,50 €", description: "Aperol, prosecco, sóda a pomaranč." },
          { name: "Hugo Spritz", size: "250 ml", price: "6,20 €", description: "Prosecco, bazový sirup, sóda, limetka a mäta." },
          { name: "Gin & Tonic", size: "250 ml", price: "5,90 €", description: "Gin, tonic a limetka." }
        ]},
        { title: "Pivo a cider", items: [
          { name: "Svetlý ležiak – fľaškový", size: "330 ml", price: "2,80 €" },
          { name: "Jablkový cider", size: "330 ml", price: "3,40 €" }
        ]},
        { title: "Zimné špeciality", items: [
          shared.warmWine, shared.alcoholicWinterPunch, shared.irishCoffee
        ]}
      ],
    },
    desserts: {
      title: "Dezerty a snacky",
      photo: "img/ponuka/dezerty.webp",
      alt: "Cheesecake, Pavlova, čokoládové brownie a zapekané panini.",
      intro: "Malé pokušenia, ktorým sa nedá odolať.",
      sections: [
        { title: "Naše mačacie špeciality", items: [
          { name: "Oreov cheesecake", size: "130 g", price: "4,90 €", cat: true, description: "Jemný krémový cheesecake s chrumkavým základom z kakaových sušienok." },
          { name: "Bellin obláčik", size: "100 g", price: "4,80 €", cat: true, description: "Nadýchaná mini Pavlova so šľahačkou, čučoriedkami a jemným ovocným prelivom." },
          shared.toffeeBrownie
        ]},
        { title: "Sladká klasika", items: [
          { name: "Tiramisu", size: "130 g", price: "4,50 €" },
          { name: "Malinový cheesecake", size: "130 g", price: "4,50 €" },
          { name: "Mrkvová torta", size: "120 g", price: "4,20 €" },
          { name: "Čokoládová torta", size: "120 g", price: "4,40 €" },
          { name: "Jablková štrúdľa", size: "120 g", price: "3,50 €" },
          shared.bananaBread,
          { name: "Čokoládové cookies", size: "60 g", price: "2,30 €" },
          shared.veganCheesecake, shared.coconutBalls
        ]},
        { title: "Slané dobroty", items: [
          { name: "Zapekaný toast so šunkou a syrom", size: "150 g", price: "4,50 €" },
          { name: "Caprese panini", size: "180 g", price: "5,20 €", description: "Mozzarella, paradajky a bazalkové pesto." },
          shared.hummusToast, shared.avocadoToast,
          shared.veganPanini,
          shared.nuts, shared.saltySticks
        ]}
      ]
    },
    vegan: {
      title: "Vegánska ponuka",
      subtitle: "Rastlinné pokušenia",
      photo: "img/ponuka/vegan.webp",
      alt: "Avokádový a hummusový toast, malinový cheesecake a rastlinné latte.",
      intro: "S láskou k prírode, zvieratám a dobrému jedlu.",
      sections: [
        { title: "Káva a teplé nápoje", items: [
          shared.espresso, shared.espressoDoppio, shared.espressoLungo, shared.americano,
          { name: "Cappuccino s rastlinným mliekom", size: "180 ml", price: "3,20 €" },
          { name: "Caffè latte s rastlinným mliekom", size: "250 ml", price: "3,60 €" },
          { name: "Matcha latte s rastlinným mliekom", size: "250 ml", price: "4,50 €" },
          { name: "Lunino čokoládové pokušenie", size: "250 ml", price: "4,20 €", cat: true, description: "Intenzívna horká čokoláda s ovseným mliekom." },
          { name: "Bertov Earl Grey", size: "400 ml", price: "3,20 €", cat: true, description: "Britský čierny čaj s jemnou vôňou bergamotu." },
          shared.looseTea, shared.mintTea, shared.gingerTea
        ]},
        { title: "Osviežujúce nápoje", items: [
          shared.raspberryLemonade, shared.elderflowerLemonade, shared.citrusMintLemonade,
          { name: "Miina trojfarebná limonáda", size: "500 ml", price: "4,50 €", cat: true, description: "Hravá kombinácia jahôd, pomaranča a čučoriedok. Pestrá a osviežujúca, presne ako naša Mia." },
          shared.icedTea, shared.orangeJuice,
          shared.bananaSmoothie, shared.forestSmoothie
        ]},
        { title: "Sladké dobroty", items: [
          shared.toffeeBrownie, shared.bananaBread,
          shared.veganCheesecake, shared.coconutBalls
        ]},
        { title: "Slané dobroty", items: [
          shared.hummusToast, shared.avocadoToast,
          shared.veganPanini,
          shared.nuts, shared.saltySticks
        ]},
        { title: "Zimná ponuka", items: [shared.hotApple, shared.winterPunch, shared.crumble] }
      ],
      plantNote: "Na výber máte ovsené alebo sójové mlieko. Príplatok 0,40 € je v uvedených cenách rastlinných káv už zahrnutý.",
      note: "Všetky položky v tejto kategórii pripravujeme bez živočíšnych surovín."
    }
  };

  const photo = document.querySelector("#menu-photo");
  const categoryButtons = Array.from(document.querySelectorAll(".menu-category"));
  const panel = document.querySelector("#menu-panel");
  const preloadedMenuPhotos = new Map();

  const preloadMenuPhoto = (source) => {
    if (preloadedMenuPhotos.has(source)) return preloadedMenuPhotos.get(source);

    const preload = new Image();
    preload.decoding = "async";
    preload.src = source;
    let ready;
    if (preload.decode) {
      ready = preload.decode().catch(() => new Promise((resolve) => {
        if (preload.complete) {
          resolve();
        } else {
          preload.onload = resolve;
          preload.onerror = resolve;
        }
      }));
    } else {
      ready = new Promise((resolve) => {
        preload.onload = resolve;
        preload.onerror = resolve;
      });
    }
    preloadedMenuPhotos.set(source, ready);
    return ready;
  };

  const renderMenu = (categoryId) => {
    const category = menuCategories[categoryId];
    if (!category) return;

    categoryButtons.forEach((button) => {
      const active = button.dataset.category === categoryId;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });

    const activeButton = categoryButtons.find((button) => button.dataset.category === categoryId);
    panel.setAttribute("aria-labelledby", activeButton.id);
    photo.alt = category.alt;
    if (preloadedMenuPhotos.has(category.photo) || photo.currentSrc.endsWith(category.photo)) {
      photo.src = category.photo;
    } else {
      preloadMenuPhoto(category.photo).then(() => {
        if (panel.getAttribute("aria-labelledby") === activeButton.id) {
          photo.src = category.photo;
        }
      }).catch(() => {
        if (panel.getAttribute("aria-labelledby") === activeButton.id) {
          photo.src = category.photo;
        }
      });
    }

    menuList.replaceChildren();
    const title = document.createElement("h2");
    title.className = "menu-category-title";
    title.textContent = category.title;
    menuList.append(title);

    if (category.subtitle) {
      const subtitle = document.createElement("h3");
      subtitle.textContent = category.subtitle;
      menuList.append(subtitle);
    }
    if (category.intro) {
      const categoryIntro = document.createElement("p");
      categoryIntro.className = "menu-category-intro";
      categoryIntro.textContent = category.intro;
      menuList.append(categoryIntro);
    }
    if (category.categoryNote) {
      const categoryIntro = document.createElement("p");
      categoryIntro.className = "menu-category-intro";
      categoryIntro.textContent = category.categoryNote;
      menuList.append(categoryIntro);
    }

    category.sections.forEach((section) => {
      const sectionElement = document.createElement("section");
      sectionElement.className = "menu-section";
      const sectionTitle = document.createElement("h3");
      sectionTitle.textContent = section.title;
      sectionElement.append(sectionTitle);

      if (section.intro) {
        const sectionIntro = document.createElement("p");
        sectionIntro.className = "menu-section-intro";
        sectionIntro.textContent = section.intro;
        sectionElement.append(sectionIntro);
      }

      const items = document.createElement("ul");
      items.className = "menu-items";
      section.items.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.className = "menu-item";
        const row = document.createElement("div");
        row.className = "menu-item-row";

        const name = document.createElement("div");
        name.className = "menu-item-name";
        const strong = document.createElement("strong");
        if (item.cat) {
          const pawIcon = document.createElement("span");
          pawIcon.setAttribute("aria-hidden", "true");
          pawIcon.textContent = "🐾 ";
          strong.append(pawIcon);
          const pawText = document.createElement("span");
          pawText.className = "visually-hidden";
          pawText.textContent = " Mačacia špecialita";
          strong.append(pawText);
        }
        strong.append(document.createTextNode(item.name));
        name.append(strong);

        if (item.size) {
          const size = document.createElement("span");
          size.className = "menu-item-size";
          size.textContent = ` (${item.size})`;
          name.append(size);
        }
        if (item.vegan && categoryId !== "vegan") {
          const leafIcon = document.createElement("span");
          leafIcon.className = "menu-item-mark";
          leafIcon.setAttribute("aria-hidden", "true");
          leafIcon.textContent = " 🌿";
          name.append(leafIcon);
          const leafText = document.createElement("span");
          leafText.className = "visually-hidden";
          leafText.textContent = " Vegánska položka";
          name.append(leafText);
        }

        const price = document.createElement("span");
        price.className = "menu-item-price";
        price.textContent = item.price;
        row.append(name, price);
        listItem.append(row);

        if (item.description) {
          const description = document.createElement("p");
          description.className = "menu-item-description";
          description.textContent = item.description;
          listItem.append(description);
        }
        items.append(listItem);
      });
      sectionElement.append(items);
      menuList.append(sectionElement);
    });

    if (categoryId === "seasonal") {
      if (category.alcoholNote) {
        const alcoholNote = document.createElement("p");
        alcoholNote.className = "menu-alcohol-note";
        alcoholNote.textContent = category.alcoholNote;
        menuList.append(alcoholNote);
      }
    }
    if (category.plantNote) {
      const plantNote = document.createElement("p");
      plantNote.className = "menu-category-note";
      plantNote.textContent = category.plantNote;
      menuList.append(plantNote);
    }
    if (category.note) {
      const note = document.createElement("p");
      categoryId === "alcohol"
        ? note.classList.add("menu-alcohol-note")
        : note.classList.add("menu-category-note");
      note.textContent = category.note;
      menuList.append(note);
    }
  };

  categoryButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      renderMenu(button.dataset.category);
    });
    button.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % categoryButtons.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + categoryButtons.length) % categoryButtons.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = categoryButtons.length - 1;
      categoryButtons[nextIndex].focus();
      renderMenu(categoryButtons[nextIndex].dataset.category);
    });
  });

  renderMenu("seasonal");
  preloadMenuPhoto("img/ponuka/sezonna.webp");

  const preloadRemainingMenuPhotos = () => {
    Object.entries(menuCategories).forEach(([categoryId, category]) => {
      if (categoryId !== "seasonal") preloadMenuPhoto(category.photo);
    });
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(preloadRemainingMenuPhotos, { timeout: 1500 });
  } else {
    window.setTimeout(preloadRemainingMenuPhotos, 300);
  }
}
