

interface DrawingItem {
    id: string | number;
    drawingUrl: string;        // URL de la imagen del dibujo
    author: string;            // ej. 'u/ibaniez'
    snooUrl: string;           // URL del avatar Snoo; '' = mostrar placeholder
    votes: number;             // Cantidad de votos
    userVote?: 'up' | 'down' | null;
}

interface GameProps {
    title?: string;
    prompt?: string;
    templateUrl?: string;
}

export type { DrawingItem, GameProps};