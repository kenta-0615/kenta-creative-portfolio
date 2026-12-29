"use client";
import { useEffect } from "react";

import { trackEvent } from "@/lib/analytics";

export function Analytics(){useEffect(()=>{const onClick=(e:MouseEvent)=>{const link=(e.target as Element).closest("a");if(!link)return;const href=link.getAttribute("href")||"";if(href.includes("#contact"))trackEvent("cta_click");else if(href.startsWith("/works/"))trackEvent("view_work");else if(href.startsWith("/services/"))trackEvent("view_service");else if(["/booking-demo","/vtuber-shop","/izakaya","/react-native-app"].some(x=>href.startsWith(x)))trackEvent("demo_open");};document.addEventListener("click",onClick);return()=>document.removeEventListener("click",onClick);},[]);return null;}
