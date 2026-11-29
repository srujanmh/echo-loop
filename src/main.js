window.addEventListener('load', () => {
  const game = new Phaser.Game({
    type: Phaser.AUTO, parent: 'game', width: EL.W, height: EL.H, backgroundColor: '#05060f',
    physics: { default: 'arcade', arcade: { gravity: { y: EL.GRAVITY }, debug: false } },
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [BootScene, MenuScene, HowScene, SelectScene, GameScene]
  });
  if (/debug=1/.test(location.search)) window.ELGame = game;
});
