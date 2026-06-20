var container = $('#content');
var visualWidth = container.width();
var visualHeight = container.height();

var animationEnd = (function() {
	var explorer = navigator.userAgent;
	if(~explorer.indexOf('Webkit')) {
		return 'webkitAnimationEnd';
	}
	return 'animationend';
})();

function scrollTo(time, proportionX) {
	var swipe = Swipe(container);
	var distX = container.width() * proportionX;
	swipe.scrollTo(distX, time);
}

function doorAction(left, right, time) {
	var doorLeft = $('.door_left');
	var doorRight = $('.door_right');
	var defer = $.Deferred();
	var count = 2;

	var complete = function() {
		count--;
		if(count === 0) {
			defer.resolve();
		}
	};

	doorLeft.transition({
		left: left
	}, time, complete);

	doorRight.transition({
		left: right
	}, time, complete);

	return defer.promise();
}

function openDoor(openDoorTime) {
	return doorAction('-50%', '100%', openDoorTime);
}

function shutDoor(shutDoorTime) {
	return doorAction('0%', '50%', shutDoorTime);
}

var lamp = {
	elem: $('.b_background'),
	bright: function() {
		this.elem.addClass('lamp-bright');
	},
	dark: function() {
		this.elem.removeClass('lamp-bright');
	}
};

var bird = {
	elem: $('.bird'),
	fly: function() {
		this.elem.addClass('birdFly');
		this.elem.transition({
			right: container.width()
		}, 15000, 'linear');
	}
};

var snowflakeURL = [
	'./images/snowflake/snowflake1.png',
	'./images/snowflake/snowflake2.png',
	'./images/snowflake/snowflake3.png',
	'./images/snowflake/snowflake4.png',
	'./images/snowflake/snowflake5.png',
	'./images/snowflake/snowflake6.png'
];

function snowflake() {
	var flakeContainer = $('#snowflake');

	function getImagesName() {
		return snowflakeURL[Math.floor(Math.random() * snowflakeURL.length)];
	}

	function createSnowBox() {
		var url = getImagesName();
		return $('<div class="snowbox" />').css({
			width: 41,
			height: 41,
			position: 'absolute',
			backgroundSize: 'cover',
			zIndex: 100000,
			top: '-41px',
			backgroundImage: 'url(' + url + ')'
		}).addClass('snowRoll');
	}

	setInterval(function() {
		var startPositionLeft = Math.random() * visualWidth - 100;
		var endPositionTop = visualHeight - 40;
		var endPositionLeft = startPositionLeft - 100 + Math.random() * 500;
		var duration = visualHeight * 10 + Math.random() * 5000;
		var randomStart = Math.max(Math.random(), 0.5);
		var flake = createSnowBox();

		flake.css({
			left: startPositionLeft,
			opacity: randomStart
		});

		flakeContainer.append(flake);

		flake.transition({
			top: endPositionTop,
			left: endPositionLeft,
			opacity: 0.7
		}, duration, 'ease-out', function() {
			$(this).remove();
		});
	}, 200);
}

var audioConfig = {
	enable: true,
	playURL: './music/happy.wav',
	cycleURL: './music/circulation.wav'
};

function Html5Audio(url, isloop) {
	var audio = new Audio(url);
	audio.autoplay = true;
	audio.loop = isloop || false;
	var playTask = audio.play();
	if(playTask && playTask.catch) {
		playTask.catch(function() {});
	}
	return {
		end: function(callback) {
			audio.addEventListener('ended', function() {
				callback();
			}, false);
		}
	};
}
