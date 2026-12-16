<script lang="ts">
  import {onMount} from 'svelte';
  let daily=$state(false);
  let chart:HTMLDivElement;
  const totals=[{type:'Posts',n:2615098},{type:'Comments',n:1213007}];
  let values=$derived(totals.map(d=>({...d,n:Math.round(d.n/(daily?78:1))})));
  let plot=$state.raw<typeof import('@observablehq/plot')>();
  onMount(()=>{import('@observablehq/plot').then(p=>plot=p)});
  $effect(()=>{
    if(!plot) return;
    chart.replaceChildren(plot.plot({height:125,marginLeft:80,marginRight:20,
      style:{background:'transparent',fontSize:'13px'},x:{label:null,ticks:4,tickFormat:'~s',grid:true},
      y:{domain:['Posts','Comments']},color:{domain:['Posts','Comments'],range:['#163954','#ed632e']},
      marks:[plot.barX(values,{x:'n',y:'type',fill:'type',inset:5})]}));
  });
</script>
<figure class="my-6 rounded-xl bg-slate-50 p-5 font-sans text-base">
  <label><input type="checkbox" bind:checked={daily} /> Show daily averages</label>
  <div bind:this={chart} aria-hidden="true" style="min-height:100px"></div>
  <figcaption aria-live="polite">{daily?'Daily average':'78-day total'} — {values[0].n.toLocaleString('en-US')} posts and {values[1].n.toLocaleString('en-US')} comments.</figcaption>
</figure>
