// src/components/game/gameLogic.svelte.ts
import type { DrawingItem, GameProps } from "../../../../shared/types";

export function createGameLogic(props: GameProps) {
    let currentPrompt      = $state(props.prompt);
    let currentTemplateUrl = $state(props.templateUrl);
    let drawings           = $state<DrawingItem[]>([]);
    let isLoading          = $state(true);

    // Sincronizar props
    $effect(() => { currentPrompt      = props.prompt; });
    $effect(() => { currentTemplateUrl = props.templateUrl; });

    let initialized = false;
    $effect(() => {
        if (initialized) return;
        initialized = true;
        loadInitialData();
    });

    async function loadInitialData() {
        isLoading = true;
        try {
            // TODO: Reemplazar con fetch real a Devvit
            drawings = [
                { id: 1, drawingUrl: '', author: 'u/ibaniez',   snooUrl: '', votes: 99, userVote: null },
                { id: 2, drawingUrl: '', author: 'u/pixel_fan', snooUrl: '', votes: 42, userVote: null },
                { id: 3, drawingUrl: '', author: 'u/retro_dev', snooUrl: '', votes: 15, userVote: null },
            ];
        } catch (err) {
            console.error('Error fetching initial stack:', err);
        } finally {
            isLoading = false;
        }
    }

    let currentIndex = $state(0);
    const isTemplate     = $derived(currentIndex === 0);
    const currentDrawing = $derived(!isTemplate ? drawings[currentIndex - 1] : null);
    const hasPrev        = $derived(currentIndex > 0);
    const hasNext        = $derived(!isLoading && currentIndex < drawings.length);

    // Transiciones Mac OS ZoomRect
    let transitionKey   = $state(0);
    let isTransitioning = $state(false);
    let swapTimer: ReturnType<typeof setTimeout> | null = null;
    let endTimer:  ReturnType<typeof setTimeout> | null = null;

    function triggerSlideTransition(newIndex: number) {
        if (swapTimer) clearTimeout(swapTimer);
        if (endTimer)  clearTimeout(endTimer);

        isTransitioning = true;
        transitionKey++;

        swapTimer = setTimeout(() => { currentIndex = newIndex; }, 525);
        endTimer  = setTimeout(() => { isTransitioning = false; }, 700);
    }

    let pressingLeft  = $state(false);
    let pressingRight = $state(false);

    function handlePrev() {
        if (!hasPrev) return;
        pressingLeft = true;
        setTimeout(() => { pressingLeft = false; }, 120);
        triggerSlideTransition(currentIndex - 1);
    }

    function handleNext() {
        if (!hasNext) return;
        pressingRight = true;
        setTimeout(() => { pressingRight = false; }, 120);
        triggerSlideTransition(currentIndex + 1);
    }

    // Votos
    function handleUpvote() {
        if (!currentDrawing) return;
        const idx = currentIndex - 1;
        if (drawings[idx].userVote === 'up') {
            drawings[idx].votes--;
            drawings[idx].userVote = null;
        } else {
            if (drawings[idx].userVote === 'down') drawings[idx].votes++;
            drawings[idx].votes++;
            drawings[idx].userVote = 'up';
        }
    }

    function handleDownvote() {
        if (!currentDrawing) return;
        const idx = currentIndex - 1;
        if (drawings[idx].userVote === 'down') {
            drawings[idx].votes++;
            drawings[idx].userVote = null;
        } else {
            if (drawings[idx].userVote === 'up') drawings[idx].votes--;
            drawings[idx].votes--;
            drawings[idx].userVote = 'down';
        }
    }

    return {
        get currentPrompt() { return "complete the drawing without making a heart"; }, //{ return currentPrompt; }
        get currentTemplateUrl() { return currentTemplateUrl; },
        get drawings() { return drawings; },
        get isLoading() { return isLoading; },
        get currentIndex() { return currentIndex; },
        get isTemplate() { return isTemplate; },
        get currentDrawing() { return currentDrawing; },
        get hasPrev() { return hasPrev; },
        get hasNext() { return hasNext; },
        get isTransitioning() { return isTransitioning; },
        get transitionKey() { return transitionKey; },
        get pressingLeft() { return pressingLeft; },
        get pressingRight() { return pressingRight; },
        handlePrev,
        handleNext,
        handleUpvote,
        handleDownvote
    };
}