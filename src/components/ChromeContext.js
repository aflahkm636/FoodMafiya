import { createContext, useContext } from "react";

/* Shared by the layout and the pages:
   - openOrder(trigger): opens the "order now" drawer
   - scrim: the one dark backdrop behind every panel */
export const ChromeContext = createContext(null);
export const useChrome = () => useContext(ChromeContext);
