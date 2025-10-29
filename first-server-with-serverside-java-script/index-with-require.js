const server = require("http");
const today = require("./today");

const greeting = () => {
	const dateValue = today.getDate();

	const hours = dateValue.getHours();

	if (hours < 12) {
		return "Good Morning";
	} else if (hours < 18) {
		return "Good Afternoon";
	} else if (hours < 21) {
		return "Good Evening";
	} else {
		return "Good Night";
	}
};

const requestListener = function (req, res) {
	res.writeHead(200);
	res.end(
		`Hello, World! The date today is: ${today.getDate()} and the greeting is: ${greeting()}`
	);
};
const port = 8080;

const appServer = server.createServer(requestListener);

appServer.listen(port);
console.log("Server listening on port: " + port);
