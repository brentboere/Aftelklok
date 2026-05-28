import React, { useEffect, useState } from 'react';

export default function CountdownWebsite() {
  const targetDate = new Date('2026-10-07T00:00:00').getTime();

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const countdownItems = [
    { label: 'Dagen', value: timeLeft.days },
    { label: 'Uren', value: timeLeft.hours },
    { label: 'Minuten', value: timeLeft.minutes },
    { label: 'Seconden', value: timeLeft.seconds },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f0f, #1c1c1c)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1000px',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: '64px',
            marginBottom: '10px',
            fontWeight: 'bold',
          }}
        >
          7 Oktober 2026
        </h1>

        <p
          style={{
            color: '#b3b3b3',
            marginBottom: '50px',
            fontSize: '20px',
          }}
        >
          Nog even wachten ⏳
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '20px',
          }}
        >
          {countdownItems.map((item) => (
            <div
              key={item.label}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '24px',
                padding: '40px 20px',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div
                style={{
                  fontSize: '56px',
                  fontWeight: 'bold',
                  marginBottom: '10px',
                }}
              >
                {String(item.value).padStart(2, '0')}
              </div>

              <div
                style={{
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  color: '#9d9d9d',
                  fontSize: '14px',
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
