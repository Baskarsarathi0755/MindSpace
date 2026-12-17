
import { useState, useEffect, useRef } from "react";

function FocusTimer() {
  const modes = {
    Focus: 25 * 60,
    "Short Break": 5 * 60,
    "Long Break": 15 * 60
  };

  const [mode, setMode] = useState("Focus");
  const [timeLeft, setTimeLeft] = useState(modes.Focus);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [message, setMessage] = useState("");

  const endTimeRef = useRef(null);

  // Countdown timer
  useEffect(() => {
    if (!isRunning) return;

    const updateTimer = () => {
      const remaining = Math.max(
        0,
        Math.ceil((endTimeRef.current - Date.now()) / 1000)
      );

      setTimeLeft(remaining);

      if (remaining === 0) {
        setIsRunning(false);

        if (mode === "Focus") {
          setSessions((previous) => previous + 1);
          setMessage("Beautiful work! You completed a focus session.");
        } else {
          setMessage("Your break is complete. Ready to focus again?");
        }

        // Completion sound
        try {
          const audioContext = new window.AudioContext();
          const oscillator = audioContext.createOscillator();
          const gain = audioContext.createGain();

          oscillator.connect(gain);
          gain.connect(audioContext.destination);

          oscillator.frequency.value = 700;
          gain.gain.value = 0.15;

          oscillator.start();
          oscillator.stop(audioContext.currentTime + 0.4);
          oscillator.onended = () => audioContext.close();
        } catch (error) {
          console.log("Audio notification unavailable.");
        }
      }
    };

    updateTimer();

    const interval = setInterval(updateTimer, 250);

    return () => clearInterval(interval);
  }, [isRunning, mode]);

  // Start or pause timer
  const toggleTimer = () => {
    setMessage("");

    if (isRunning) {
      setIsRunning(false);
      return;
    }

    endTimeRef.current = Date.now() + timeLeft * 1000;
    setIsRunning(true);
  };

  // Switch timer mode
  const changeMode = (selectedMode) => {
    setIsRunning(false);
    setMode(selectedMode);
    setTimeLeft(modes[selectedMode]);
    setMessage("");
  };

  // Reset current timer
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(modes[mode]);
    setMessage("");
  };

  // Format time
  const minutes = String(
    Math.floor(timeLeft / 60)
  ).padStart(2, "0");

  const seconds = String(
    timeLeft % 60
  ).padStart(2, "0");

  // Calculate progress
  const progress =
    ((modes[mode] - timeLeft) / modes[mode]) * 100;

  return (
    <div className="immersive-focus-page">

      {/* Focus Introduction */}
      <section className="focus-introduction">
        <span className="focus-eyebrow">
          THE ART OF BEING PRESENT
        </span>

        <h1>
          Find your <span>flow.</span>
        </h1>

        <p>
          Slow down. Clear your mind. Give your attention
          to one thing at a time.
        </p>
      </section>

      {/* Focus Workspace */}
      <section className="focus-room">

        <div className="focus-room-content">

          <span className="focus-room-label">
            YOUR QUIET SPACE
          </span>

          {/* Timer Modes */}
          <div className="immersive-timer-modes">

            {Object.keys(modes).map((timerMode) => (
              <button
                type="button"
                key={timerMode}
                className={
                  mode === timerMode ? "active" : ""
                }
                onClick={() => changeMode(timerMode)}
              >
                {timerMode}
              </button>
            ))}

          </div>

          {/* Timer */}
          <div className="immersive-timer-wrapper">

            <div
              className="immersive-timer-circle"
              style={{
                background: `conic-gradient(
                  var(--sunrise) ${progress}%,
                  rgba(255,255,255,0.12) ${progress}%
                )`
              }}
            >

              <div className="immersive-timer-inner">

                <span>{mode.toUpperCase()}</span>

                <h2>
                  {minutes}:{seconds}
                </h2>

                <p>
                  {isRunning
                    ? "Breathe. Focus. Continue."
                    : "Your next moment starts here."}
                </p>

              </div>

            </div>

          </div>

          {/* Timer Controls */}
          <div className="immersive-timer-controls">

            <button
              type="button"
              className="immersive-start-button"
              onClick={toggleTimer}
              disabled={timeLeft === 0}
            >
              {isRunning ? "Pause Session" : "Begin Focus"}
            </button>

            <button
              type="button"
              className="immersive-reset-button"
              onClick={resetTimer}
            >
              ↻ Reset
            </button>

          </div>

          {/* Completion Message */}
          {message && (
            <div className="immersive-timer-message">
              <span>✦</span>
              {message}
            </div>
          )}

        </div>

        {/* Focus Side Information */}
        <aside className="focus-reflection">

          <div className="focus-reflection-symbol">
            ✦
          </div>

          <span className="focus-eyebrow">
            A LITTLE PROGRESS EVERY DAY
          </span>

          <h2>
            Consistency creates extraordinary things.
          </h2>

          <p>
            You don't need to do everything today.
            Just give your best to the moment in front of you.
          </p>

          <div className="focus-session-summary">

            <span>COMPLETED SESSIONS</span>

            <strong>{sessions}</strong>

            <small>
              {sessions === 1
                ? "One step forward."
                : "Every session counts."}
            </small>

          </div>

          <div className="focus-reflection-tip">

            <span>✧ TODAY'S REMINDER</span>

            <p>
              Take a breath. Put distractions aside.
              Progress begins with your attention.
            </p>

          </div>

        </aside>

      </section>

      {/* Bottom Quote */}
      <section className="focus-bottom-quote">
        <span>✳</span>
        <p>
          "Almost everything will work again if you unplug
          it for a few minutes, including you."
        </p>
        <small>TAKE YOUR TIME</small>
      </section>

    </div>
  );
}

export default FocusTimer;
