"use-client";
import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";


export default function ThemesProvider({ childern, ...props}){
    return <NextThemesProvider {...props}>{childern}</NextThemesProvider>
}

