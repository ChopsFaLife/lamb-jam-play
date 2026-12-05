// Online N5a (2026-12-03, Proposed; docs/specs/online.md, "Rooms"): the host's game sound for the
// friend. Loaded by index.html before the engine (tools/build_web.sh adds the <script> line), because
// Godot connects its sound to the speakers once, at start, from inside the engine where a page script
// can't reach it. From then on, everything that plays to the speakers also plays into
// window.lambAudio.tap (a MediaStreamAudioDestinationNode), whose audio track ScreenShare sends to the
// friend next to the picture. Sound at the host is unchanged.
(function () {
	if (window.lambAudio || !window.AudioNode) { return; }
	var connect = AudioNode.prototype.connect;
	var lamb = window.lambAudio = { ctx: null, tap: null, wired: 0 };
	AudioNode.prototype.connect = function (dest, output) {
		var made = connect.apply(this, arguments);
		if (window.AudioDestinationNode && dest instanceof AudioDestinationNode) {
			if (lamb.ctx !== this.context) {
				lamb.ctx = this.context;
				lamb.tap = this.context.createMediaStreamDestination();
			}
			connect.call(this, lamb.tap, output || 0);
			lamb.wired++;
		}
		return made;
	};
})();
