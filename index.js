
console.log('game initiating. . . ');
//window.onReady(function onReady() {game.onload();});

me.device.onReady(
    function onReady() {
        console.log('me.device.onReady() ');
        game.onload();
    }
);
