<script lang="ts">
  import backgroundGif from '../assets/drawwitgif.gif';
  import leftArrow     from '../assets/leftarrow.png';
  import rightArrow    from '../assets/right-arrow.png';
  import commentGif    from '../assets/comment.gif';
  import drawmineGif   from '../assets/drawmine.gif';
  import positionsGif  from '../assets/positions.gif';
  import seedrawings   from '../assets/seedrawings.gif';
  import './drawwitGameStyle.css';
  import type { GameProps } from "../../../shared/types";

  import { createGameLogic } from './drawings/gameLogic.svelte';
  import CanvasView from './game/CanvasView.svelte';
  import VoteSection from './drawings/VoteSection.svelte';

  const props: GameProps = $props();
  const game = createGameLogic(props);

  function handleDrawMine() { /* TODO */ }
  function handlePositions() { /* TODO */ }
  function handleOpenComments() { /* TODO */ }
</script>

<div class="mac-window">
  <div class="title-bar">
    <div class="tb-gap tb-gap-left"></div>
    <div class="tb-title-wrap"><span class="tb-title">{props.title}</span></div>
    <div class="tb-gap tb-gap-right">
      <button class="tb-btn btn-zoom" aria-label="Zoom" disabled><span class="zoom-inner"></span></button>
      <button class="tb-btn btn-collapse" aria-label="Collapse" disabled><span class="collapse-bar"></span></button>
    </div>
  </div>

  <div class="body-frame">
    <div class="game-bg" style="--bg-gif: url({backgroundGif})">

      {#if game.isTransitioning}
        {#key game.transitionKey}
          <div class="mac-zoom-overlay" aria-hidden="true"></div>
        {/key}
      {/if}

      <div class="game-grid">
        <!-- SPEECH BUBBLE -->
        <div class="area-bubble">
          <div class="speech-bubble">
            <p class="bubble-text">{game.currentPrompt}</p>
          </div>
        </div>

        <!-- CANVAS -->
        <div class="area-canvas">
          <div class="canvas-wrapper">
            <CanvasView
                    isTemplate={game.isTemplate}
                    currentTemplateUrl={game.currentTemplateUrl}
                    currentDrawing={game.currentDrawing}
            />

            {#if game.isTemplate}
              {#if game.hasNext}
                <div class="right-nav-anchor">
                  <button class="arrow-btn-inner" class:is-pressed={game.pressingRight} aria-label="See drawings" onclick={game.handleNext}>
                    <img src={rightArrow} alt="next" draggable="false" />
                  </button>
                  <img class="seedrawings-label" src={seedrawings} alt="see drawings" draggable="false" />
                </div>
              {/if}
            {:else if game.currentDrawing}
              {#if game.currentDrawing.snooUrl}
                <img class="icon icon-avatar" src={game.currentDrawing.snooUrl} alt="avatar" draggable="false" />
              {:else}
                <div class="avatar-placeholder" title="Avatar placeholder"></div>
              {/if}

              {#if game.hasPrev}
                <button class="arrow-btn arrow-btn-left" class:is-pressed={game.pressingLeft} aria-label="Previous drawing" onclick={game.handlePrev}>
                  <img src={leftArrow} alt="previous" draggable="false" />
                </button>
              {/if}

              {#if game.hasNext}
                <button class="arrow-btn arrow-btn-right" class:is-pressed={game.pressingRight} aria-label="Next drawing" onclick={game.handleNext}>
                  <img src={rightArrow} alt="next" draggable="false" />
                </button>
              {/if}

              <VoteSection
                      currentDrawing={game.currentDrawing}
                      onUpvote={game.handleUpvote}
                      onDownvote={game.handleDownvote}
              />

              <div class="author-label">by: {game.currentDrawing.author}</div>

              <button type="button" class="action-btn comment-btn" onclick={handleOpenComments} aria-label="Comentarios">
                <img src={commentGif} alt="comments" draggable="false" />
              </button>
            {/if}
          </div>
        </div>

        <!-- DRAW MINE -->
        <div class="area-draw">
          <button type="button" class="action-btn btn-drawmine" aria-label="Draw mine" onclick={handleDrawMine}>
            <img src={drawmineGif} alt="Draw Mine!" draggable="false" />
          </button>
        </div>

        <!-- POSITIONS -->
        <div class="area-positions">
          <button type="button" class="action-btn btn-positions" aria-label="Positions" onclick={handlePositions}>
            <img src={positionsGif} alt="Positions" draggable="false" />
          </button>
        </div>
      </div>
    </div>
  </div>
</div>