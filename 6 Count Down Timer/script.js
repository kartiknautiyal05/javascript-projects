setInterval(() => {
  const result = document.querySelector(".result");
  const current_Time = Date.now();
  const olympic_Time = new Date(2028, 6, 14).getTime();

  let Timer = olympic_Time - current_Time;

  // Millisecond
  const day = Math.floor(Timer / (1000 * 60 * 60 * 24));
  Timer %= 1000 * 60 * 60 * 24;
  const hour = Math.floor(Timer / (1000 * 60 * 60));
  Timer %= 1000 * 60 * 60;
  const minute = Math.floor(Timer / (1000 * 60));
  Timer %= 1000 * 60;
  const second = Math.floor(Timer / 1000);
  Timer %= 1000;

  result.textContent = `${day} Day  ${hour} Hour  ${minute} Minute  ${second} Second`;
});
