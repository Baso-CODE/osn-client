/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from "react";

export const useCountingAnimation = (
  targetValue,
  duration = 2000,
  startValue = 0,
  isDecimal = false,
  elementRef
) => {
  // Menerima elementRef
  const [count, setCount] = useState(startValue);
  const requestRef = useRef();
  const startTimeRef = useRef();
  // observerRef tidak lagi dibutuhkan di sini karena kita menerima elementRef
  const [isVisible, setIsVisible] = useState(false); // State untuk melacak visibilitas

  // Effect untuk Intersection Observer
  useEffect(() => {
    if (!elementRef || !elementRef.current) {
      // Pastikan elementRef dan current-nya ada
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target); // Hentikan observasi setelah terlihat
          }
        });
      },
      {
        threshold: 0.5, // Animasi akan berjalan ketika 50% dari komponen terlihat
      }
    );

    observer.observe(elementRef.current); // Amati elementRef yang diterima

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [elementRef]); // Dependensi pada elementRef

  // Effect untuk animasi
  useEffect(() => {
    if (!isVisible) {
      setCount(startValue); // Reset count jika tidak terlihat
      cancelAnimationFrame(requestRef.current);
      return;
    }

    startTimeRef.current = null; // Reset waktu mulai setiap kali targetValue atau isVisible berubah

    const animate = (currentTime) => {
      if (!startTimeRef.current) {
        startTimeRef.current = currentTime;
      }

      const elapsed = currentTime - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const animatedValue = startValue + (targetValue - startValue) * progress;

      setCount(animatedValue);

      if (progress < 1) {
        requestRef.current = requestAnimationFrame(animate);
      } else {
        setCount(targetValue); // Pastikan nilai akhir tepat targetValue
      }
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(requestRef.current);
  }, [targetValue, duration, startValue, isDecimal, isVisible]);

  // Format nilai yang dihitung
  if (isDecimal) {
    return count.toFixed(1);
  }
  // Untuk angka seperti "4,740+" atau "5,761+"
  if (
    targetValue >= 1000 &&
    (targetValue % 1000 !== 0 || targetValue === 1000)
  ) {
    const formattedCount = Math.floor(count).toLocaleString("id-ID"); // Format dengan koma sebagai pemisah ribuan
    return `${formattedCount}+`;
  }
  // Untuk "10+"
  if (targetValue === 10) {
    return `${Math.floor(count)}+`;
  }
  // Untuk "120+" (jika ada)
  if (targetValue === 6000) {
    return `${Math.floor(count)}+`;
  }
  return `${Math.floor(count).toString()}+`;
};
