// Phone menu
{
  const menu = document.getElementById('menu');
  document.querySelectorAll('[data-menu-open]').forEach((b) => b.addEventListener('click', () => menu.showModal()));
  menu.querySelector('[data-menu-close]').addEventListener('click', () => menu.close());
  matchMedia('(min-width:821px)').addEventListener('change', () => menu.open && menu.close());
}

// Contact page: build the email from the topic and the message. Nothing is sent from the site.
{
  const form = document.getElementById('hello');
  if (form) {
    const text = form.message, send = document.getElementById('send'), status = document.getElementById('status');
    const topic = () => form.querySelector('[name=topic]:checked');
    const update = () => {
      text.placeholder = topic().dataset.hint;
      send.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(topic().value)}&body=${encodeURIComponent(text.value)}`;
    };
    form.addEventListener('input', update);
    form.addEventListener('submit', (e) => e.preventDefault());
    document.getElementById('copy').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(`To: ${form.dataset.to}\nSubject: ${topic().value}\n\n${text.value}`);
        status.textContent = 'Copied. Paste it into any email.';
      } catch {
        status.textContent = `Your browser blocked copying. The address is ${form.dataset.to}.`;
      }
    });
    update();
  }
}
