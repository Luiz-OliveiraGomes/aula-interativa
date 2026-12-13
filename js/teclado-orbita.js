(function () {
  'use strict';

  window.AulaTecladoOrbita = function (canvas, camera, controles, restaurar) {
    canvas.tabIndex = 0;
    canvas.dataset.aulaKeyboardPlot = '3d';
    controles.enableKeys = false;
    canvas.addEventListener('keydown', function (event) {
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      const key = event.key;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', '0'].includes(key)) return;
      event.preventDefault();
      event.stopPropagation();
      if (key === '0') {
        restaurar();
        return;
      }

      const paraEixoY = new THREE.Quaternion().setFromUnitVectors(camera.up, new THREE.Vector3(0, 1, 0));
      const deslocamento = camera.position.clone().sub(controles.target).applyQuaternion(paraEixoY);
      const orbita = new THREE.Spherical().setFromVector3(deslocamento);
      if (key === 'ArrowLeft') orbita.theta -= 0.12;
      if (key === 'ArrowRight') orbita.theta += 0.12;
      if (key === 'ArrowUp') orbita.phi -= 0.12;
      if (key === 'ArrowDown') orbita.phi += 0.12;
      if (key === '+' || key === '=') orbita.radius *= 0.9;
      if (key === '-') orbita.radius *= 1.1;
      orbita.makeSafe();
      camera.position.copy(deslocamento.setFromSpherical(orbita).applyQuaternion(paraEixoY.inverse()).add(controles.target));
      controles.update();
    });
  };
})();
