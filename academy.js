(() => {
  const material = {
    bookings: {
      template: `Subject — Your stay at [property], [arrival date] to [departure date]

Hello [guest name],

Thanks for getting in touch. We have [room type] available for [number of guests] for [number of nights] nights, arriving [date] and leaving [date].

The total is [currency and full amount, including all required charges].
This includes [meals, facilities and other inclusions].
Optional extras are [item and price, or delete this line].

[Explain whether the room is on hold and until what date and local time.]
To confirm, please [booking step, deposit terms if applicable and deadline]. We will send [confirmation details] by [when and how].

If your plans change, [cancellation deadline, time zone and applicable charges].

[Personal answer to any other question the guest asked.]

Warm regards,
[name and role]
[property, town]
[phone and email]`,
      lessons: [
        ['Check the details first', 'Read the enquiry once for dates, guest numbers and special requests. Check your calendar before quoting. If something is missing, ask one focused question.',
         '“Thanks for asking about our Mirissa guesthouse, Tara. For 12–14 July, will you need one double room or two separate rooms?”',
         'Find a recent enquiry. Underline the details you would need to check before promising a room.'],
        ['Quote the whole stay', 'Lead with one total in a named currency. Show the number of nights, who the price covers, what is included and any optional extras. Check the arithmetic before you send.',
         '“Our garden double is available. For two adults staying two nights at LKR 18,000 per night, the total is LKR 36,000 including breakfast and all charges. Airport pickup is optional and quoted separately.”',
         'Write a two-night quote for one of your rooms or a group quote for a tour. Name one thing guests often assume is included.'],
        ['Make the next step clear', 'Explain how to secure the booking and when the guest will receive confirmation. Share your actual cancellation terms before asking for a commitment. Mention a hold only if you have set one up.',
         '“We can hold this room until 5 pm Sri Lanka time on 8 July. Reply before then to confirm. We’ll send your booking reference by email. You can cancel without charge until 5 pm on 10 July. After that, the first night is payable.”',
         'Read your message as a guest. Can you tell when the hold expires and how to confirm?']
      ],
      question: 'A couple asks about two nights. Which reply makes the cost clear?',
      answers: ['Our doubles start at LKR 18,000. Breakfast is available.', 'The total for two adults for both nights is LKR 36,000, including breakfast and all charges.'],
      correct: 1,
      hint: 'A starting price leaves the guest to work out the total. Try again.',
      reason: 'The guest can see the full price, who it covers and what is included.'
    },
    welcome: {
      template: `Hello [guest name],

We look forward to welcoming you to [property] in [town] on [day and date].

Check-in is from [time]. What time do you expect to arrive?
If you are arriving after [time], please [late arrival arrangements].

Find us here — [map link]
From [landmark], [directions to the entrance and where to park or meet].
If you need help finding us, call [name] on [number].

[One helpful detail about the stay, such as breakfast time or where to leave luggage.]

Is there anything we can prepare before your visit?

Safe travels,
[host name]
[property and contact details]`,
      lessons: [
        ['Walk the last few metres', 'Look at your entrance from a first-time visitor’s point of view. Pair a map pin with a landmark, the entrance to use and a number guests can call if they miss the turn.',
         '“When you reach the bakery opposite Ella station, follow the lane beside it. Our blue gate is the second on the left. Ring the bell and I’ll meet you there.”',
         'Stand at the nearest junction. Write directions that someone could follow without opening a map.'],
        ['Start with what guests need', 'After the journey, offer a seat and ask how the trip went. Explain the essentials first. Leave optional activities for later, when your guest has had time to settle in.',
         '“Welcome, Shani. Would you like some tea or would you prefer to go straight to your room? Breakfast is on the terrace from 7 to 10. Let us know if you need to leave earlier.”',
         'Write a two-sentence welcome for someone who arrives much later than planned.'],
        ['Follow up on a request', 'When a guest raises an issue, acknowledge it, name who will help and give a realistic time for an update. Check back even if you are still working on it.',
         '“I’m sorry the room is noisy. I’ll check whether our courtyard room is available and come back to you in ten minutes.”',
         'Choose a common guest request. Write down the team member who owns it and when they will check back.']
      ],
      question: 'A guest’s room is still being prepared. What would help them plan?',
      answers: ['I’m sorry for the wait. You’re welcome to sit on the terrace. I’ll come back with an update at 2.15 pm.', 'The team is doing its best. Please come back later.'],
      correct: 0,
      hint: '“Later” gives the guest no time to plan around. Try again.',
      reason: 'The guest knows where to wait and when to expect an update.'
    },
    agents: {
      template: `[EXPERIENCE NAME] | [TOWN] | [BUSINESS]
Travel agent fact sheet • Updated [date]

Best suited to [audience].
Guests will [activity, highlight and takeaway].

SCHEDULE
Available on [days and any seasonal restrictions].
Meet at [time, location and map link].
Finish at [time and location].
[Time] — [first activity]
[Time] — [next activity]
Transport and pickup — [arrangements]

GUEST DETAILS
Group size — [minimum and maximum]
Languages — [options and advance notice]
Access — [terrain, steps, seating and facilities]
Guests should bring — [items]
Other requirements — [details]

RATES AND TERMS
[Currency and amount] per [person or group, specifying size]
Rate type — [net or commissionable and applicable commission]
Valid for [dates, exclusions and any seasonal rates]
Included — [services, meals, charges]
Excluded — [extras, transport and costs]
Payment — [terms and deadlines]
Changes and cancellations — [cutoffs, time zone and charges]

HOW TO BOOK
Send [date, group size, language and any other details needed] to [name and email].
Allow [response time]. The booking is confirmed when [confirmation step].
Day-of contact — [name and phone]`,
      lessons: [
        ['Lead with the experience', 'Choose a specific guest and describe what they will do, where it happens and how long it takes. A travel agent needs to picture how your offer fits into a day.',
         '“For families staying in Sigiriya, our two-hour village cooking class starts with picking herbs and ends with a shared rice and curry lunch.”',
         'Describe one experience in a sentence. Replace words like “unique” with an activity a visitor could picture.'],
        ['Put the logistics in one place', 'Give start and finish times, meeting point, group size, languages, access details and transport arrangements. Include the rate basis, validity dates and cancellation terms in the agent’s copy.',
         '“Meet at the garden gate at 10 am and finish there at noon. Groups of 2–6. English or Sinhala. There are three steps to the kitchen. Lunch is included. Guests arrange their own transport.”',
         'Use the fact sheet to list the details of your offer. Check which details change with group size or season.'],
        ['Agree on a booking process', 'Tell the agent where to check availability, what to include and how long you need to reply. Make sure both parties know what counts as a confirmed booking.',
         '“Email the date, group size and preferred language. We reply within one working day. Please wait for our written confirmation and booking reference before issuing a voucher.”',
         'Draft a short introduction for an agent who already arranges visits in your area. Include one reason the experience fits their guests.']
      ],
      question: 'An agent needs to fit a cooking class before a transfer. Which detail helps most?',
      answers: ['The class includes a seasonal menu and a recipe card.', 'The class starts at 10 am and ends at noon at the same garden gate.'],
      correct: 1,
      hint: 'Think about what the driver needs to know for pickup. Try again.',
      reason: 'The end time and location let the agent plan the pickup.'
    }
  };

  const reader = $('#reader');
  const body = $('.reader-body');
  const cards = all('.course');
  const steps = {};
  const storageKey = id => 'asmet.academy.v1.' + id;
  let filter = 'all';
  let id, page;

  function storageWarning() {
    $('#save-note').textContent = 'Browser storage is unavailable. Progress lasts until you leave this page.';
  }

  function updateLibrary() {
    for (const card of cards) {
      const key = card.dataset.id;
      const step = steps[key];
      const state = step === material[key].lessons.length + 1 ? 'done' : step >= 0 ? 'started' : 'new';
      card.hidden = filter !== 'all' && state !== filter;
      const action = {new:'Start course', started:'Resume course', done:'Review course'}[state];
      card.querySelector('button span').textContent = action;
      card.querySelector('button').setAttribute('aria-label', action + ' – ' + card.querySelector('h3').textContent);
      card.querySelector('small').textContent = state === 'done' ? '✓ Completed' :
        state === 'new' ? '3 lessons' : step === 3 ? 'Quick check' : 'Lesson ' + (step + 1) + ' of 3';
    }
    $('.empty-courses').textContent = cards.some(card => !card.hidden) ? '' : filter === 'done'
      ? 'Finish a course and its quick check to see it here.'
      : 'No courses in progress. Choose All courses to start one.';
  }

  for (const card of cards) {
    const key = card.dataset.id;
    const file = $('#file-' + key);
    file.download = key + '.txt';
    file.href = URL.createObjectURL(new Blob([material[key].template], {type:'text/plain;charset=utf-8'}));
    steps[key] = -1;
    try {
      const saved = Number(localStorage.getItem(storageKey(key)) ?? -1);
      if (Number.isInteger(saved) && saved >= 0 && saved <= material[key].lessons.length + 1) steps[key] = saved;
    } catch { storageWarning(); }
    card.querySelector('button').onclick = () => {
      id = key;
      reader.querySelector('strong').textContent = card.querySelector('h3').textContent;
      reader.showModal();
      render(steps[id] > material[id].lessons.length ? 0 : Math.max(0, steps[id]));
    };
  }

  const filters = all('[data-filter]');
  for (const button of filters) button.onclick = () => {
    filter = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', item === button));
    updateLibrary();
  };

  function render(index) {
    const course = material[id];
    const count = course.lessons.length;
    page = index;
    // Keep completed courses marked as complete while they are being reviewed.
    if (steps[id] <= count) {
      steps[id] = page;
      try { localStorage.setItem(storageKey(id), page); } catch { storageWarning(); }
    }
    const back = page ? '<button data-back>Back</button>' : '';
    const heading = (label, title) => `<p class="kicker">${label}</p><h2 tabindex="-1" id="lesson-title">${title}</h2>`;
    if (page < count) {
      const [title, text, example, task] = course.lessons[page];
      body.innerHTML = `${heading('Lesson ' + (page + 1) + ' of ' + count, title)}
        <p>${text}</p><blockquote>${example}</blockquote>
        <p><strong>Try it yourself</strong><br>${task}</p>
        <div class="reader-actions">${back}<button class="pill forest" data-next>${page + 1 === count ? 'Quick check' : 'Next lesson'} →</button></div>`;
    } else if (page === count) {
      body.innerHTML = `${heading('Quick check', course.question)}
        ${course.answers.map((answer,i) => `<button class="answer" aria-pressed="false" data-option="${i}">${answer}</button>`).join('')}
        <p role="status"></p><div class="reader-actions">${back}</div>`;
    } else {
      const file = $('#file-' + id);
      body.innerHTML = `${heading('Course complete', 'Put it into practice')}
        <p>Download the ${file.firstChild.textContent.toLowerCase()} and adapt it for your business.</p>
        <div class="reader-actions"><button data-exit>Back to courses</button>
        <a class="pill orange" href="${file.href}" download="${file.download}">Get template ↓</a></div>`;
    }
    reader.scrollTop = 0;
    $('#lesson-title').focus({preventScroll:true});
  }

  body.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-next')) render(page + 1);
    else if (button.hasAttribute('data-back')) render(page - 1);
    else if (button.hasAttribute('data-exit')) reader.close();
    else if (button.hasAttribute('data-option')) {
      const course = material[id];
      const correct = Number(button.dataset.option) === course.correct;
      all('#reader .answer').forEach(item => item.setAttribute('aria-pressed', item === button));
      body.querySelector('[role=status]').textContent = correct ? 'Correct. ' + course.reason : course.hint;
      body.querySelector('[data-next]')?.remove();
      if (correct) body.querySelector('.reader-actions').insertAdjacentHTML('beforeend','<button class="pill forest" data-next>Finish course</button>');
    }
  };
  $('.reader-head button').onclick = () => reader.close();
  reader.onclose = () => {
    updateLibrary();
    if (document.activeElement.closest('.course[hidden]')) $('.filters [aria-pressed=true]').focus();
  };
  updateLibrary();
})();
