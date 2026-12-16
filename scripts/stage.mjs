import {cpSync,rmSync,readdirSync} from 'node:fs';
// GitHub Pages publishes the root of main. These paths belong to Astro.
for(const entry of ['assets','search-index','about','people','publications','research','tools','search']){
  rmSync(entry,{recursive:true,force:true});
}
for(const entry of readdirSync('dist'))cpSync('dist/'+entry,entry,{recursive:true});
