"use client";
import { createContext, useState } from "react";

export const dashboardContext = createContext("");

const DashboardContextProvider = ({ children }) => {
  const [currentComponent, setCurrentComponent] = useState("home");

  const [latestComments, setLatestComments] = useState([]);

  const getLatestComments = async(organizationAccounts)=>{

    try {
        const response = await fetch('/api/linkedin/all-latest-comment',{
            method:"POST",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify(organizationAccounts)
        });

        if(response.status === 200){
            const result = await response.json();
            console.log("State Data:",result.data);
            setLatestComments(result.data);

        }
    } catch (error) {
        console.log("Unable to get comments : ",error);

    }

  }

  return (
    <>
      <dashboardContext.Provider
        value={{
          currentComponent,
          setCurrentComponent,
          latestComments,
          setLatestComments,
          getLatestComments
        }}
      >
        {children}
      </dashboardContext.Provider>
    </>
  );
};

export default DashboardContextProvider;
