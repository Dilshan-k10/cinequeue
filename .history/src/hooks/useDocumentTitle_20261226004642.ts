import { useEffect } from "react";

export function useDocumentTitle(title: string): void {
    useEffect(() => { 
        document.title = title ? `${title} — CineQueue` : 'CineQueue — Editorial Movie Watchlist';
    })
}