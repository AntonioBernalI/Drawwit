<script lang="ts">
    import upvoteGif   from '../../assets/upvote.gif';
    import downvoteGif from '../../assets/downvote.gif';
    import greyUpvote  from '../../assets/greyupvote.gif';
    import greyDownvote from '../../assets/greydownvote.gif';

    let { currentDrawing, onUpvote, onDownvote } = $props();

    const activeUserVote = $derived(currentDrawing?.userVote ?? null);
    const upvoteSrc      = $derived(activeUserVote === 'up'   ? greyUpvote   : upvoteGif);
    const downvoteSrc    = $derived(activeUserVote === 'down' ? greyDownvote : downvoteGif);
</script>

<div class="vote-group">
    <button class="vote-btn" aria-label="Upvote" aria-pressed={activeUserVote === 'up'} onclick={onUpvote}>
        <img class="icon-vote" src={upvoteSrc} alt="upvote" draggable="false" />
    </button>
    <span class="vote-count">{currentDrawing.votes}</span>
    <button class="vote-btn" aria-label="Downvote" aria-pressed={activeUserVote === 'down'} onclick={onDownvote}>
        <img class="icon-vote" src={downvoteSrc} alt="downvote" draggable="false" />
    </button>
</div>