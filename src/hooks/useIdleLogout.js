import { useEffect } from "react";

const LIMIT = 300000;

export default function useIdleLogout()
{
 useEffect(()=>{

   let timer;

   const reset = () => {

      clearTimeout(timer);

      timer = setTimeout(()=>{

         localStorage.clear();

         window.location.href =
            "/login";

      },LIMIT);
   };

   [
      "mousemove",
      "click",
      "keydown",
      "scroll"
   ].forEach(event=>{

      window.addEventListener(
         event,
         reset
      );
   });

   reset();

 },[]);
}