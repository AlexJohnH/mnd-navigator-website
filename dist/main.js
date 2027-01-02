document.getElementById('copy').addEventListener('click', async () => {
  const message = document.getElementById('message');
  const feedback = document.getElementById('feedback');

  try {
    await navigator.clipboard.writeText(message.value);
    feedback.textContent = 'Message copied. Nothing has been sent.';
  } catch {
    message.focus();
    message.select();
    feedback.textContent = 'Message selected. Use your device’s copy command.';
  }
});
