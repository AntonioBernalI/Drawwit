<script lang="ts">
    let { isTemplate, currentTemplateUrl, currentDrawing } = $props();
</script>

<div class="drawing-square">
    {#if isTemplate && currentTemplateUrl}
        <img
                src={currentTemplateUrl}
                alt="Template"
                draggable="false"
                style="width:100%;height:100%;object-fit:contain;image-rendering:pixelated;"
        />
    {:else if !isTemplate && currentDrawing?.drawingUrl}
        <img
                src={currentDrawing.drawingUrl}
                alt="Drawing by {currentDrawing.author}"
                draggable="false"
                style="width:100%;height:100%;object-fit:contain;image-rendering:pixelated;"
        />
    {/if}
</div>