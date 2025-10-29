module.exports.getDate = function getDate() {
	// Create a date object that represents the current time in India
	return new Date(
		new Date().toLocaleString("en-US", {
			timeZone: "Asia/Kolkata",
		})
	);
};
