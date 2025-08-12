"use client"
import { useInactivityTimer } from "@/utils/inactivityHandler";

const SessionOutWrapper = ({children}) => {

    useInactivityTimer();
    return (
        <>
            {children}
        </>
    )
}

export default SessionOutWrapper