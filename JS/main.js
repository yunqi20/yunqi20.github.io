function wait(time) {
	var defer = $.Deferred();
	setTimeout(function() {
		defer.resolve();
	}, time);
	return defer.promise();
}

function playAirportScene() {
	var scene = $('.airport_scene');
	var boy = $('#boy');

	scene.addClass('airport_active');

	return wait(1200).then(function() {
		scene.addClass('girl_arrives');
		boy.addClass('slowWalk').transition({
			left: $('#content').width() * 0.43,
			top: $('#content').height() * 0.52
		}, 1900, 'linear');
		return wait(2100);
	}).then(function() {
		boy.removeClass('slowWalk hasFlower').addClass('boyOriginal');
		scene.addClass('gift_done');
		return wait(1200);
	}).then(function() {
		boy.fadeOut(250);
		scene.addClass('hugging');
		return wait(500);
	}).then(function() {
		snowflake();
		return wait(1200);
	}).then(function() {
		scene.addClass('letter_ready');
	});
}

function runBoyIntoAirport(time) {
	var defer = $.Deferred();
	var boy = $('#boy');
	var content = $('#content');
	var offset = boy.offset();

	boy.stop(true, true).removeClass('pauseWalk boy-rotate boyOriginal slowFlowerWalk').addClass('slowWalk airport-runner').css({
		left: offset.left,
		top: offset.top,
		transform: 'scale(0.74)',
		opacity: 1,
		display: 'block'
	});

	boy.transition({
		left: content.width() * 0.22,
		top: content.height() * 0.55
	}, time, 'linear', function() {
		defer.resolve();
	});

	return defer.promise();
}

function startWalk() {
	var container = $('#content');
	var visualWidth = container.width();
	var swipe = Swipe(container);

	var setTime = {
		walkToShopFront: 4200,
		walkToShop: 1500,
		walkOutShop: 1500,
		openDorTime: 800,
		shutDoorTime: 500,
		waitFlower: 900,
		waitRotate: 900,
		scrollToAirport: 2200
	};

	var boy = BoyWalk();

	bird.fly();

	boy.walkTo(setTime.walkToShopFront, 0.45).then(function() {
		boy.stopWalk();
		return openDoor(setTime.openDorTime);
	}).then(function() {
		lamp.bright();
		return boy.toShop(setTime.walkToShop);
	}).then(function() {
		return boy.talkFlower(setTime.waitFlower);
	}).then(function() {
		$('#boy').addClass('hasFlower').removeClass('slowFlowerWalk').addClass('boyOriginal');
		return boy.outShop(setTime.walkOutShop);
	}).then(function() {
		return shutDoor(setTime.shutDoorTime);
	}).then(function() {
		lamp.dark();
		boy.rotate();
		return wait(setTime.waitRotate);
	}).then(function() {
		swipe.scrollTo(visualWidth, setTime.scrollToAirport);
		return runBoyIntoAirport(setTime.scrollToAirport + 450);
	}).then(function() {
		return playAirportScene();
	});
}

function init() {
	$(function() {
		startWalk();

		if(audioConfig.enable) {
			var audio1 = Html5Audio(audioConfig.playURL);
			audio1.end(function() {
				Html5Audio(audioConfig.cycleURL, true);
			});
		}
	});
}

window.addEventListener('load', init, false);
