import { setRemoteDefinitions as setRemoteDefinitionsAngular } from '@nx/angular/mf';
import { setRemoteDefinitions as setRemoteDefinitionsReact } from '@nx/react/mf';
import "@angular/localize/init";

fetch('/module-federation.manifest-v2.json')
  .then((res) => res.json())
  .then(({ angular, react }) => {
    setRemoteDefinitionsAngular(angular)
    setRemoteDefinitionsReact(react)
  })
  .then(() => import('./bootstrap').catch((err) => console.error(err)));
