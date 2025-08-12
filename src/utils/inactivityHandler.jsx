"use client";
import { useEffect, useContext, useRef } from "react";
import { userContext } from "@/Context/user.context";
import { logOut } from "./logout";

const ACTIVITY_EVENTS = ["mousemove", "keydown", "click", "scroll", "touchstart"];

export const useInactivityTimer = () => {
  const { userData } = useContext(userContext);
  const inactivityTimerRef = useRef(null);

  useEffect(() => {
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {


    if (!userData?.sessionTimeOut || typeof window === "undefined") return;

    ACTIVITY_EVENTS.forEach((event) => {
      window.addEventListener(event, resetTimer, { passive: true });
    });

    resetTimer();

    return () => {
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
      ACTIVITY_EVENTS.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [userData?.sessionTimeOut]);


  const clearSession = async () => {
    await logOut();
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  const resetTimer = () => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }

    if (userData?.sessionTimeOut) {

      const timeout = Number(userData?.sessionTimeOut || 30) * 60 * 1000;
      inactivityTimerRef.current = setTimeout(
        clearSession,
        timeout
      );
    }
  };

  useEffect(() => {
    if (!userData?.sessionTimeOut || typeof window === "undefined") return;

    ACTIVITY_EVENTS.forEach((event) => {
      window.addEventListener(event, resetTimer, { passive: true });
    });

    // Start the timer initially
    resetTimer();

    return () => {
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
      ACTIVITY_EVENTS.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [userData?.sessionTimeOut]);

  if (!userData) {
  return;
}
};
